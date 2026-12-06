#!/usr/bin/env node
// @ts-check
/**
 * Minifies the CSS inside Lit `css` tagged templates in dist/ after `tsc`.
 * Lit ships template text as written, so without this pass the indentation
 * and comments reach every consumer's bundle (bundlers never touch template
 * contents). The pass is deliberately conservative:
 *
 * - comments become whitespace, and every whitespace run becomes one space,
 *   or nothing next to `{`, `}`, `;` and `,` and after a declaration's `:`,
 *   and a block's last `;` goes;
 * - line breaks are moved to the end of each literal chunk (one per original
 *   line), so the lines after a template, and the source maps written by tsc
 *   for them, still line up, while the rules themselves sit on one line
 *   (a long run of line breaks gzips to almost nothing);
 * - quoted strings and `${}` interpolations are copied verbatim.
 *
 *   node scripts/minify-css.mjs   # rewrites dist/ in place (runs in `build`)
 */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const BACKSLASH = String.fromCharCode(92);
const TIGHT = new Set(['{', '}', ';', ',']);
const isSpace = (/** @type {string | undefined} */ ch) =>
  ch === ' ' || ch === '\n' || ch === '\t' || ch === '\r' || ch === '\f';

/**
 * Minifies one literal chunk of CSS (the text between interpolations).
 * @param {string} text
 * @returns {string}
 */
export function minifyCss(text) {
  let out = '';
  let breaks = 0;
  let i = 0;
  while (i < text.length) {
    const ch = text[i];
    if (ch === "'" || ch === '"') {
      let j = i + 1;
      while (j < text.length && text[j] !== ch) j += text[j] === BACKSLASH ? 2 : 1;
      out += text.slice(i, j + 1);
      i = j + 1;
      continue;
    }
    if (isSpace(ch) || (ch === '/' && text[i + 1] === '*')) {
      // A run of whitespace and comments.
      let j = i;
      let lines = 0;
      for (;;) {
        if (isSpace(text[j])) {
          if (text[j] === '\n') lines += 1;
          j += 1;
        } else if (text[j] === '/' && text[j + 1] === '*') {
          const end = text.indexOf('*/', j + 2);
          const stop = end === -1 ? text.length : end + 2;
          lines += text.slice(j, stop).split('\n').length - 1;
          j = stop;
        } else break;
      }
      const before = out[out.length - 1];
      const after = text[j];
      breaks += lines;
      // After a declaration's `:` too (selectors never put a space there).
      if (!(TIGHT.has(before ?? '') || before === ':' || TIGHT.has(after ?? ''))) out += ' ';
      i = j;
      continue;
    }
    if (TIGHT.has(ch)) {
      // Drop a space emitted just before `{ } ; ,`.
      if (out.endsWith(' ')) out = out.slice(0, -1);
      // A block's last declaration needs no `;`.
      if (ch === '}' && out.endsWith(';')) out = out.slice(0, -1);
    }
    out += ch;
    i += 1;
  }
  return out + '\n'.repeat(breaks);
}

/**
 * Rewrites every css`...` template in `source`.
 * @param {string} source
 * @returns {string}
 */
export function minifyCssTemplates(source) {
  let out = '';
  let from = 0;
  // `css` used as a tag in an expression (tsc writes `css \``), not the word
  // inside a comment.
  const tag = /(?<=(?:[=(,[:]|return)\s*)css\s*`/g;
  let match;
  while ((match = tag.exec(source))) {
    let i = match.index + match[0].length;
    out += source.slice(from, i);
    let chunk = '';
    for (;;) {
      const ch = source[i];
      if (ch === undefined) throw new Error('Unterminated css template');
      if (ch === BACKSLASH) {
        chunk += source.slice(i, i + 2);
        i += 2;
      } else if (ch === '`') {
        out += `${minifyCss(chunk)}\``;
        i += 1;
        break;
      } else if (ch === '$' && source[i + 1] === '{') {
        const end = source.indexOf('}', i);
        out += minifyCss(chunk) + source.slice(i, end + 1);
        chunk = '';
        i = end + 1;
      } else {
        chunk += ch;
        i += 1;
      }
    }
    from = i;
    tag.lastIndex = i;
  }
  return out + source.slice(from);
}

/**
 * @param {string} dir
 * @returns {Generator<string>}
 */
function* jsFiles(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* jsFiles(path);
    else if (entry.name.endsWith('.js')) yield path;
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const dist = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
  let before = 0;
  let after = 0;
  for (const file of jsFiles(dist)) {
    const source = readFileSync(file, 'utf8');
    if (!source.includes('css `')) continue;
    const next = minifyCssTemplates(source);
    if (next.split('\n').length !== source.split('\n').length) {
      throw new Error(`${file}: minifying CSS changed the line count`);
    }
    before += source.length;
    after += next.length;
    if (next !== source) writeFileSync(file, next);
  }
  console.log(`Minified CSS templates in dist: ${before} -> ${after} bytes.`);
}
