#!/usr/bin/env node
// Checks translations: node tools/check.mjs <code> [<code>...]
// For every locales/<code>/*.json: broken JSON, keys not in source/en, placeholders that differ.
// A missing key is not an error (the app shows English). Prints coverage per language.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const codes = process.argv.slice(2);
if (!codes.length) { console.error('Usage: node tools/check.mjs <code> [<code>...]'); process.exit(2); }

const readJson = (p) => JSON.parse(readFileSync(p, 'utf8'));
const placeholders = (s) => (s.match(/\{[A-Za-z_][\w]*\}/g) ?? []).sort().join(' ');

const srcDir = join(root, 'source/en');
const source = {};
for (const f of readdirSync(srcDir).filter((f) => f.endsWith('.json'))) source[f] = readJson(join(srcDir, f));
const total = Object.values(source).reduce((n, o) => n + Object.keys(o).length, 0);

let errors = 0;
for (const code of codes) {
  const dir = join(root, 'locales', code);
  if (!existsSync(dir)) { console.error(`${code}: locales/${code} does not exist`); errors++; continue; }
  let translated = 0;
  const err = (m) => { console.error(`${code}: ${m}`); errors++; };
  for (const f of readdirSync(dir).filter((f) => f.endsWith('.json')).sort()) {
    let obj;
    try { obj = readJson(join(dir, f)); } catch (e) { err(`${f}: broken JSON (${e.message})`); continue; }
    if (obj === null || typeof obj !== 'object' || Array.isArray(obj)) { err(`${f}: not a flat object`); continue; }
    const src = source[f];
    if (!src) { err(`${f}: no such file in source/en`); continue; }
    for (const [k, v] of Object.entries(obj)) {
      if (!(k in src)) { err(`${f}: key not in source: ${k}`); continue; }
      if (typeof v !== 'string') { err(`${f}: ${k}: text is not a string`); continue; }
      translated++;
      if (placeholders(v) !== placeholders(src[k])) {
        err(`${f}: ${k}: placeholders differ (source: ${placeholders(src[k]) || 'none'}; here: ${placeholders(v) || 'none'})`);
      }
    }
  }
  console.log(`${code}: ${translated} of ${total} keys translated (${((100 * translated) / total).toFixed(1)} %)`);
}
if (errors) { console.error(`${errors} problem(s)`); process.exit(1); }
