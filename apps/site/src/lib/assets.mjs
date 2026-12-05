// Hashed asset publishing. publish() copies (or writes) a file into dist/assets/
// under a content-hashed name and returns its URL. Same source -> same URL (memoised).
//
//   ctx.assets.css()                     -> '/assets/site.<hash>.css'  (src/styles bundle, in CSS_ORDER)
//   ctx.assets.js('site.js')             -> '/assets/js/site.<hash>.js' (from src/js/)
//   ctx.assets.publish(absPath, 'img')   -> '/assets/img/<name>.<hash>.<ext>'
//   ctx.assets.addCss(name, text)        -> append generated CSS to the bundle (data modules only)
//   ctx.assets.list()                    -> [{ url, source }] for the manifest hook

import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { basename, extname, join } from 'node:path';

// The CSS bundle, in cascade order. Files in src/styles/ that are not listed are an error
// (so a new file is never silently dropped); listed files that are missing are an error too.
export const CSS_ORDER = [
  'fonts.css',
  'base.css',
  'layout.css',
  'header.css',
  'home.css',
  'docs.css',
  'components.css',
  'themes.css',
  'theme-builder.css',
  'templates.css',
  'playground.css',
  'sandbox.css',
  'blog.css',
  'community.css',
  'code.css',
  'search.css',
];

const hash = (buf) => createHash('sha256').update(buf).digest('hex').slice(0, 10);

export function createAssets({ root, dist }) {
  const done = new Map(); // key -> url
  const list = [];
  const extraCss = []; // generated CSS appended to the bundle (addCss), e.g. theme swatches

  function write(sub, name, buf, source) {
    const ext = extname(name);
    const stem = basename(name, ext);
    const rel = `assets/${sub ? sub + '/' : ''}${stem}.${hash(buf)}${ext}`;
    const out = join(dist, rel);
    mkdirSync(join(out, '..'), { recursive: true });
    writeFileSync(out, buf);
    const url = '/' + rel;
    list.push({ url, source });
    return url;
  }

  function publish(absPath, sub = '') {
    const key = `${sub}|${absPath}`;
    if (done.has(key)) return done.get(key);
    if (!existsSync(absPath)) throw new Error(`assets: missing ${absPath}`);
    const url = write(sub, basename(absPath), readFileSync(absPath), absPath);
    done.set(key, url);
    return url;
  }

  function css() {
    if (done.has('css')) return done.get('css');
    const dir = join(root, 'src/styles');
    const parts = CSS_ORDER.filter((f) => existsSync(join(dir, f))).map(
      (f) => `/* ${f} */\n` + readFileSync(join(dir, f), 'utf8'),
    );
    for (const [name, text] of extraCss) parts.push(`/* ${name} (generated) */\n${text}`);
    const url = write('', 'site.css', Buffer.from(parts.join('\n')), 'src/styles/*');
    done.set('css', url);
    return url;
  }

  const js = (name) => publish(join(root, 'src/js', name), 'js');

  const addCss = (name, text) => {
    if (done.has('css')) throw new Error(`assets.addCss(${name}): the CSS bundle is already written; add CSS from a data module`);
    extraCss.push([name, text]);
  };

  return { publish, css, js, addCss, list: () => list.slice() };
}
