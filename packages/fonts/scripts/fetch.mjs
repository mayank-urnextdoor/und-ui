#!/usr/bin/env node
/**
 * Downloads the upstream font and licence files listed in sources.json into
 * .cache/upstream/ and verifies each one against its recorded SHA-256.
 *
 *   node scripts/fetch.mjs            download (or reuse the cache) and verify
 *   node scripts/fetch.mjs --record   fill in empty sha256 fields; each file is first
 *                                     checked against the git blob SHA-1 that the GitHub
 *                                     API reports for the pinned commit
 *
 * Only HTTPS URLs on raw.githubusercontent.com and api.github.com are accepted.
 * Downloads are data: nothing here executes them.
 */
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, posix } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as prettier from 'prettier';

const PKG = join(dirname(fileURLToPath(import.meta.url)), '..');
const SOURCES = join(PKG, 'sources.json');
const CACHE = join(PKG, '.cache', 'upstream');
const ALLOWED_HOSTS = new Set(['raw.githubusercontent.com', 'api.github.com']);
const record = process.argv.includes('--record');

const sources = JSON.parse(readFileSync(SOURCES, 'utf8'));
const { rawBase, commit } = sources.upstream;

const sha256 = (buf) => createHash('sha256').update(buf).digest('hex');
const gitBlobSha1 = (buf) =>
  createHash('sha1')
    .update(Buffer.concat([Buffer.from(`blob ${buf.length}\0`), buf]))
    .digest('hex');

function checkUrl(url) {
  const u = new URL(url);
  if (u.protocol !== 'https:' || !ALLOWED_HOSTS.has(u.hostname)) {
    throw new Error(`Refusing non-allowlisted URL: ${url}`);
  }
  return u;
}

async function get(url, accept) {
  checkUrl(url);
  const res = await fetch(url, {
    headers: { 'user-agent': 'und-ui-fonts-fetch', ...(accept ? { accept } : {}) },
    redirect: 'error',
  });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url}`);
  return Buffer.from(await res.arrayBuffer());
}

/** Git blob SHA-1s of every file in a google/fonts directory at the pinned commit. */
const blobCache = new Map();
async function upstreamBlobShas(dir) {
  if (!blobCache.has(dir)) {
    const url = `https://api.github.com/repos/google/fonts/contents/${dir}?ref=${commit}`;
    const list = JSON.parse((await get(url, 'application/vnd.github+json')).toString('utf8'));
    blobCache.set(dir, new Map(list.map((e) => [e.name, e.sha])));
  }
  return blobCache.get(dir);
}

function cachePath(path) {
  // ofl/inter/Inter[opsz,wght].ttf -> .cache/upstream/ofl/inter/Inter[opsz,wght].ttf
  const safe = posix.normalize(path);
  if (safe.startsWith('..') || posix.isAbsolute(safe)) throw new Error(`Bad path ${path}`);
  return join(CACHE, ...safe.split('/'));
}

async function fetchOne(entry) {
  const url = rawBase + entry.path.split('/').map(encodeURIComponent).join('/');
  const dest = cachePath(entry.path);
  let buf = existsSync(dest) ? readFileSync(dest) : null;
  if (buf && entry.sha256 && sha256(buf) !== entry.sha256) buf = null;
  if (!buf) {
    buf = await get(url);
    mkdirSync(dirname(dest), { recursive: true });
    writeFileSync(dest, buf);
  }
  const actual = sha256(buf);
  if (!entry.sha256) {
    if (!record) throw new Error(`${entry.path}: no sha256 recorded. Run with --record.`);
    const blobs = await upstreamBlobShas(posix.dirname(entry.path));
    const expected = blobs.get(posix.basename(entry.path));
    if (expected !== gitBlobSha1(buf)) {
      throw new Error(`${entry.path}: git blob SHA-1 mismatch with GitHub API (${expected})`);
    }
    entry.sha256 = actual;
    console.log(`recorded ${entry.path}  ${actual}  ${buf.length} B`);
  } else if (actual !== entry.sha256) {
    throw new Error(`${entry.path}: SHA-256 ${actual} does not match ${entry.sha256}`);
  } else {
    console.log(`ok       ${entry.path}  ${buf.length} B`);
  }
}

for (const family of sources.families) {
  await fetchOne(family.source);
  await fetchOne(family.license);
}

if (record) {
  const config = await prettier.resolveConfig(SOURCES);
  writeFileSync(
    SOURCES,
    await prettier.format(JSON.stringify(sources), { ...config, parser: 'json' }),
  );
  console.log('sources.json updated');
}
