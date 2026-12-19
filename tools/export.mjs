#!/usr/bin/env node
// Exports the app's English texts (apps/desktop/src/lib/i18n/en*.ts) to source/en/*.json.
// Usage: node tools/export.mjs <path to the app repository> [output dir]
// The .ts files are only read as text and parsed; no code in them is run.
// en.ts -> core.json; en-<area>.ts -> <area>.json. Test files and index.ts are skipped.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const appDir = process.argv[2];
if (!appDir) {
  console.error('Usage: node tools/export.mjs <app repository> [output dir]');
  process.exit(2);
}
const srcDir = join(appDir, 'apps/desktop/src/lib/i18n');
const outDir = resolve(process.argv[3] ?? join(root, 'source/en'));

const ESC = { n: '\n', t: '\t', r: '\r', b: '\b', f: '\f', v: '\v', 0: '\0' };

/** Parses the first `{ ... }` object literal of string values after `export const`. */
function parseObject(text, file) {
  let i = text.search(/export\s+const\s+\w+[^=]*=\s*\{/);
  if (i < 0) throw new Error(`${file}: no exported object literal`);
  i = text.indexOf('{', text.indexOf('=', i)) + 1;
  const out = {};
  const fail = (m) => { throw new Error(`${file}: ${m} at offset ${i}`); };
  const skip = () => {
    for (;;) {
      if (/\s/.test(text[i] ?? '')) i++;
      else if (text.startsWith('//', i)) i = text.indexOf('\n', i) < 0 ? text.length : text.indexOf('\n', i);
      else if (text.startsWith('/*', i)) i = text.indexOf('*/', i) + 2;
      else return;
    }
  };
  const str = () => {
    const q = text[i++];
    let s = '';
    while (i < text.length && text[i] !== q) {
      let c = text[i++];
      if (c === '\\') {
        c = text[i++];
        if (c === 'u') {
          if (text[i] === '{') { const e = text.indexOf('}', i); s += String.fromCodePoint(parseInt(text.slice(i + 1, e), 16)); i = e + 1; }
          else { s += String.fromCharCode(parseInt(text.slice(i, i + 4), 16)); i += 4; }
        } else if (c === 'x') { s += String.fromCharCode(parseInt(text.slice(i, i + 2), 16)); i += 2; }
        else if (c === '\n') { /* line continuation */ }
        else s += ESC[c] ?? c;
      } else {
        if (q === '`' && c === '$' && text[i] === '{') fail('template substitution');
        s += c;
      }
    }
    if (text[i] !== q) fail('unterminated string');
    i++;
    return s;
  };
  for (;;) {
    skip();
    if (text[i] === '}') break;
    if (text.startsWith('...', i)) { // spread of another file's object: exported from its own file
      i += 3;
      while (/[\w.]/.test(text[i])) i++;
      skip(); if (text[i] === ',') i++;
      continue;
    }
    let key;
    if (/['"`]/.test(text[i])) key = str();
    else { const m = /^[A-Za-z_$][\w$]*/.exec(text.slice(i)); if (!m) fail('key expected'); key = m[0]; i += key.length; }
    skip();
    if (text[i] !== ':') fail(`':' expected after ${key}`);
    i++;
    let value = '';
    for (;;) {
      skip();
      if (!/['"`]/.test(text[i])) fail(`string value expected for ${key}`);
      value += str();
      skip();
      if (text[i] === '+') { i++; continue; }
      break;
    }
    if (key in out) fail(`duplicate key ${key}`);
    out[key] = value;
    skip();
    if (text[i] === ',') i++;
    else if (text[i] !== '}') fail(`',' or '}' expected after ${key}`);
  }
  return out;
}

mkdirSync(outDir, { recursive: true });
const seen = new Map();
let total = 0;
for (const f of readdirSync(srcDir).sort()) {
  if (!/^en(-[\w-]+)?\.ts$/.test(f) || /\.test\.ts$/.test(f)) continue;
  const area = f === 'en.ts' ? 'core' : f.slice(3, -3);
  const obj = parseObject(readFileSync(join(srcDir, f), 'utf8'), f);
  for (const k of Object.keys(obj)) {
    if (seen.has(k)) throw new Error(`key ${k} is in both ${seen.get(k)} and ${f}`);
    seen.set(k, f);
  }
  writeFileSync(join(outDir, `${area}.json`), JSON.stringify(obj, null, 2) + '\n');
  total += Object.keys(obj).length;
  console.log(`${area}.json: ${Object.keys(obj).length} keys`);
}
console.log(`total: ${total} keys`);
