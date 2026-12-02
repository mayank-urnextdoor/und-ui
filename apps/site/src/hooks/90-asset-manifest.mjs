// dist/assets/manifest.json: every hashed asset the build published ({ url, source }) and
// the UND UI version the pages load from /und/<version>/. For deploy checks and debugging.

import { relative, isAbsolute } from 'node:path';

export default async function assetManifest(ctx) {
  const assets = ctx.assets.list().map((a) => ({
    url: a.url,
    source: isAbsolute(a.source) ? relative(ctx.root, a.source).replace(/\\/g, '/') : a.source,
  }));
  ctx.write(
    'assets/manifest.json',
    JSON.stringify({ built: ctx.buildDate, und: { version: ctx.und.version, base: ctx.undUrl('') }, assets }, null, 2) + '\n',
  );
}
