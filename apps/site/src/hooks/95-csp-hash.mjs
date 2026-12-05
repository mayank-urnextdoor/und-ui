// dist/.csp-hash: the CSP source for the inline pre-paint theme snippet (PREPAINT_JS,
// exported by src/views/layout.mjs), e.g. 'sha256-abc...='. deploy/nginx.conf must
// carry the same value in script-src; tests/run.mjs fails (and prints it) when they differ.

import { createHash } from 'node:crypto';
import { pathToFileURL } from 'node:url';
import { join } from 'node:path';

export const cspHashOf = (js) => `'sha256-${createHash('sha256').update(js, 'utf8').digest('base64')}'`;

export async function prepaintHash(root) {
  const mod = await import(pathToFileURL(join(root, 'src/views/layout.mjs')).href);
  return typeof mod.PREPAINT_JS === 'string' ? cspHashOf(mod.PREPAINT_JS) : null;
}

export default async function cspHash(ctx) {
  const h = await prepaintHash(ctx.root);
  if (!h) {
    console.warn('csp-hash: src/views/layout.mjs does not export PREPAINT_JS; dist/.csp-hash not written');
    return;
  }
  ctx.write('.csp-hash', h + '\n');
}
