#!/usr/bin/env node
// @ts-check
/**
 * Builds @und-ui/css without a CSS toolchain:
 * - dist/und.css: src/index.css with local @import url('./x.css') inlined
 *   (one request for CDN users);
 * - dist/**: every source file copied as-is for per-component imports.
 */
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const pkg = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(pkg, 'src');
const dist = join(pkg, 'dist');

/**
 * @param {string} file
 * @param {Set<string>} seen
 * @returns {string}
 */
function inline(file, seen = new Set()) {
  if (seen.has(file)) return '';
  seen.add(file);
  const css = readFileSync(file, 'utf8');
  return css.replace(
    /@import url\(['"](\.[^'"]+)['"]\);\n?/g,
    (_match, /** @type {string} */ path) => `${inline(join(dirname(file), path), seen).trim()}\n`,
  );
}

// Retries: on Windows a scanner or watcher can briefly lock a just-written file.
rmSync(dist, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
mkdirSync(dist, { recursive: true });
cpSync(src, dist, { recursive: true });
writeFileSync(join(dist, 'und.css'), inline(join(src, 'index.css')));
console.log('Built dist/und.css');
