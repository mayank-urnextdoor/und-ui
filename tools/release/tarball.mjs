// Minimal reader for the gzip'd ustar archives that `pnpm pack` writes, so the
// checks do not depend on the platform `tar` (GNU tar misreads `C:\` paths).
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { gunzipSync } from 'node:zlib';

/** @typedef {{ path: string, data: Buffer }} Entry */

/** @param {Buffer} buf @param {number} start @param {number} len */
function str(buf, start, len) {
  const slice = buf.subarray(start, start + len);
  const nul = slice.indexOf(0);
  return slice.subarray(0, nul === -1 ? slice.length : nul).toString('utf8');
}

/** @param {string} pax */
function paxPath(pax) {
  for (const line of pax.split('\n')) {
    const m = /^\d+ path=(.*)$/.exec(line);
    if (m?.[1] !== undefined) return m[1];
  }
  return undefined;
}

/**
 * Reads every regular file in a .tgz.
 * @param {string} file
 * @returns {Entry[]}
 */
export function readTarball(file) {
  const buf = gunzipSync(readFileSync(file));
  /** @type {Entry[]} */
  const entries = [];
  let offset = 0;
  /** @type {string | undefined} */
  let nextPath;
  while (offset + 512 <= buf.length) {
    const header = buf.subarray(offset, offset + 512);
    if (header.every((b) => b === 0)) break;
    const name = str(header, 0, 100);
    const size = parseInt(str(header, 124, 12).trim() || '0', 8);
    const type = String.fromCharCode(header[156] ?? 48);
    const prefix = str(header, 345, 155);
    const data = buf.subarray(offset + 512, offset + 512 + size);
    offset += 512 + Math.ceil(size / 512) * 512;
    if (type === 'x') {
      nextPath = paxPath(data.toString('utf8'));
      continue;
    }
    if (type === 'g') continue;
    const path = nextPath ?? (prefix ? `${prefix}/${name}` : name);
    nextPath = undefined;
    if (type === '0' || type === '\0') entries.push({ path, data: Buffer.from(data) });
  }
  return entries;
}

/**
 * Extracts a tarball's files under `dest` (keeps the `package/` prefix).
 * @param {Entry[]} entries
 * @param {string} dest
 */
export function extractEntries(entries, dest) {
  for (const { path, data } of entries) {
    if (path.split('/').includes('..')) throw new Error(`unsafe path in tarball: ${path}`);
    const target = join(dest, path);
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, data);
  }
}
