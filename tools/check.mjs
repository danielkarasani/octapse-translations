#!/usr/bin/env node
// Checks translations: node tools/check.mjs [--complete] <code> [<code>...]
// For every locales/<code>/*.json: broken JSON, keys not in source/en, placeholders that differ.
// Plural keys: a language may add the CLDR forms its rules have (.zero .two .few .many) to any
// text that has a plural form in source/en; they must keep the placeholders of the plain key.
// A .one text keeps its own placeholders or the plain key's.
// The texts of a module (modules/<id>.json, in source/en and in each language) may add any form the
// language has to a text with {count}, and a .one text may leave the number out.
// A missing key is not an error (the app shows English). Prints coverage per language.
// --complete: also report every missing file and key, and every plural form the language needs
// for whole numbers (CLDR, via Intl.PluralRules) that a plural text lacks.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const complete = args.includes('--complete');
const codes = args.filter((a) => a !== '--complete');
if (!codes.length) { console.error('Usage: node tools/check.mjs [--complete] <code> [<code>...]'); process.exit(2); }

const readJson = (p) => JSON.parse(readFileSync(p, 'utf8'));
const placeholders = (s) => (s.match(/\{[A-Za-z_][\w]*\}/g) ?? []).sort().join(' ');

const inModule = (f) => f.startsWith('modules/');
/** The text files of a folder, those of modules too. */
const filesOf = (dir) => {
  const json = (d) => (existsSync(d) ? readdirSync(d).filter((f) => f.endsWith('.json')).sort() : []);
  return [...json(dir), ...json(join(dir, 'modules')).map((f) => `modules/${f}`)];
};

const srcDir = join(root, 'source/en');
const source = {};
for (const f of filesOf(srcDir)) source[f] = readJson(join(srcDir, f));
const total = Object.values(source).reduce((n, o) => n + Object.keys(o).length, 0);
// Plural groups per file: base key -> text whose placeholders extra forms must keep.
const plurals = {};
for (const [f, o] of Object.entries(source)) {
  plurals[f] = {};
  if (inModule(f)) {
    for (const [k, v] of Object.entries(o)) if (v.includes('{count}')) plurals[f][k] = v;
    continue;
  }
  for (const k of Object.keys(o)) {
    const m = k.match(/^(.+)\.(one|other)$/);
    // A plural text has at least two of: plain key, .one, .other (so "replace.one" alone is not one).
    if (m && [m[1], `${m[1]}.one`, `${m[1]}.other`].filter((x) => x in o).length >= 2) {
      plurals[f][m[1]] = o[m[1]] ?? o[`${m[1]}.other`];
    }
  }
}

let errors = 0;
for (const code of codes) {
  const dir = join(root, 'locales', code);
  if (!existsSync(dir)) { console.error(`${code}: locales/${code} does not exist`); errors++; continue; }
  let translated = 0;
  const err = (m) => { console.error(`${code}: ${m}`); errors++; };
  const rules = new Intl.PluralRules(code);
  const allowed = new Set(rules.resolvedOptions().pluralCategories);
  const needed = new Set();
  for (let n = 0; n <= 1000; n++) needed.add(rules.select(n));
  const seen = new Set();
  for (const f of filesOf(dir)) {
    let obj;
    try { obj = readJson(join(dir, f)); } catch (e) { err(`${f}: broken JSON (${e.message})`); continue; }
    if (obj === null || typeof obj !== 'object' || Array.isArray(obj)) { err(`${f}: not a flat object`); continue; }
    const src = source[f];
    if (!src) { err(`${f}: no such file in source/en`); continue; }
    seen.add(f);
    for (const [k, v] of Object.entries(obj)) {
      let ref = src[k];
      if (!(k in src)) {
        const m = k.match(inModule(f) ? /^(.+)\.(zero|one|two|few|many)$/ : /^(.+)\.(zero|two|few|many)$/);
        if (!m || !(m[1] in plurals[f])) { err(`${f}: key not in source: ${k}`); continue; }
        if (!allowed.has(m[2])) { err(`${f}: ${k}: ${code} has no plural form "${m[2]}"`); continue; }
        ref = plurals[f][m[1]];
      } else translated++;
      if (typeof v !== 'string') { err(`${f}: ${k}: text is not a string`); continue; }
      // A `.one` text may name the plain key's placeholders: where CLDR `one` covers more than 1
      // (21 in ru, 0 in fr), "1 note" must become "{count} …".
      const one = k.match(/^(.+)\.one$/);
      const plain = one && one[1] in plurals[f] ? placeholders(plurals[f][one[1]]) : null;
      const uncounted = plain !== null && inModule(f) ? placeholders(plurals[f][one[1]].replace('{count}', '')) : null;
      if (![placeholders(ref), plain, uncounted].includes(placeholders(v))) {
        err(`${f}: ${k}: placeholders differ (source: ${placeholders(ref) || 'none'}; here: ${placeholders(v) || 'none'})`);
      }
    }
    if (complete) {
      for (const k of Object.keys(src)) if (!(k in obj)) err(`${f}: missing key: ${k}`);
      for (const base of inModule(f) ? [] : Object.keys(plurals[f])) {
        for (const form of ['zero', 'two', 'few', 'many']) {
          if (needed.has(form) && !(`${base}.${form}` in obj)) err(`${f}: ${base}: missing plural form .${form}`);
        }
      }
    }
  }
  if (complete) for (const f of Object.keys(source)) if (!seen.has(f) && existsSync(dir)) err(`${f}: missing file`);
  console.log(`${code}: ${translated} of ${total} keys translated (${((100 * translated) / total).toFixed(1)} %)`);
}
if (errors) { console.error(`${errors} problem(s)`); process.exit(1); }
