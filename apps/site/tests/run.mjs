// Conformance suite for ui.urnextdoor.com. Must be green before any deploy.
//
//   node tests/run.mjs              # build, then check dist/, the router and the unit tests
//   node tests/run.mjs --no-build   # check the dist/ already there
//   node tests/run.mjs --quiet      # failures only
//
// Exit 0 = all green, 1 = a check failed (or the build did), 2 = harness error.
//
// Per page (every dist/**/*.html outside /und/ and /assets/; the playground's preview
// frame only gets the script/style/tag checks): unique <title> <= 65 chars, unique meta
// description 70-155, exactly one unique <h1>, canonical = baseUrl + clean path, robots
// meta, JSON-LD @graph that references the shared Organization @id, FAQPage questions in
// the visible text, og:image is a 1200x630 PNG in dist, every internal href/src resolves,
// no em dash, no style="" attribute, no inline <script> other than JSON-LD and the
// pre-paint snippet, every <und-*> tag is in the Custom Elements Manifest, gzip <= 60 kB.
// Site files: sitemap, robots, llms.txt links, .md twins, search index, web manifest,
// CSS/JS budgets, the CSP hash in deploy/nginx.conf. Router: scripts/serve.mjs on a free
// port (>= 8745, never 8790/8791/8000). Then `node --test tests/*.test.mjs`.

import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, resolve, posix } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { gzipSync } from 'node:zlib';
import { createHash } from 'node:crypto';
import net from 'node:net';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const args = process.argv.slice(2);
const noBuild = args.includes('--no-build');
const quiet = args.includes('--quiet');

const ORG_ID = 'https://urnextdoor.com#organization';
const MAX_SHOWN = 5;

// ---- result bookkeeping ----------------------------------------------------
const results = new Map(); // check -> { pass, fail: [] }
function record(check, ok, detail) {
  if (!results.has(check)) results.set(check, { pass: 0, fail: [] });
  const r = results.get(check);
  if (ok) r.pass++;
  else r.fail.push(detail);
}
const check = (name, ok, detail) => record(name, !!ok, detail);

// ---- helpers ------------------------------------------------------------------
function walk(dir, out = []) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}
const rel = (abs) => abs.slice(dist.length + 1).replace(/\\/g, '/');
const fileToPath = (file) => (file === 'index.html' ? '/' : '/' + file.replace(/\.html$/, ''));

const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', mdash: '—', ndash: '–', hellip: '...', copy: '(c)', rarr: '->', larr: '<-' };
const decode = (s) =>
  s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
    if (e[0] === '#') return String.fromCodePoint(e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10));
    return ENT[e.toLowerCase()] ?? m;
  });
const norm = (s) => decode(String(s)).replace(/\s+/g, ' ').trim();

function attr(tag, name) {
  const m = tag.match(new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));
  return m ? decode(m[1] ?? m[2] ?? m[3] ?? '') : null;
}
function metaContent(htmlText, key, value) {
  for (const m of htmlText.matchAll(/<meta\b[^>]*>/gi)) if (attr(m[0], key) === value) return attr(m[0], 'content');
  return null;
}
function visibleText(htmlText) {
  const body = htmlText.match(/<body\b[^>]*>([\s\S]*)<\/body>/i)?.[1] ?? htmlText;
  return norm(
    body
      .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
      .replace(/<!--[\s\S]*?-->/g, ' ')
      .replace(/<[^>]+>/g, ' '),
  );
}
function pngSize(abs) {
  const b = readFileSync(abs);
  const sig = b.subarray(0, 8).toString('hex') === '89504e470d0a1a0a';
  if (!sig || b.subarray(12, 16).toString('latin1') !== 'IHDR') return null;
  return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
}
const gz = (buf) => gzipSync(buf, { level: 9 }).length;

// Does a site-relative URL path resolve to something nginx would serve with a 200?
function resolves(urlPath) {
  if (urlPath === '/') return existsSync(join(dist, 'index.html'));
  const p = urlPath.replace(/^\//, '');
  const abs = join(dist, p);
  if (existsSync(abs) && statSync(abs).isFile()) return !/\.html$/.test(p) || p.startsWith('und/') || p.startsWith('assets/');
  if (urlPath.endsWith('/')) return false;
  return existsSync(abs + '.html');
}

function freePort(start = 8745) {
  return new Promise((res, rej) => {
    const tryPort = (p) => {
      if (p > 8999) return rej(new Error('no free port'));
      if ([8790, 8791, 8000].includes(p)) return tryPort(p + 1);
      const s = net.createServer();
      s.once('error', () => tryPort(p + 1));
      s.listen(p, '127.0.0.1', () => s.close(() => res(p)));
    };
    tryPort(start);
  });
}

// ---- main ------------------------------------------------------------------------
async function main() {
  const t0 = Date.now();
  if (!noBuild) {
    const b = spawnSync(process.execPath, ['build.mjs'], { cwd: root, encoding: 'utf8' });
    if (b.status !== 0) {
      console.error('BUILD FAILED\n' + (b.stdout || '') + (b.stderr || ''));
      return 1;
    }
    if (!quiet) console.log(b.stdout.trim());
  }
  if (!existsSync(join(dist, 'index.html'))) {
    console.error('dist/index.html is missing: build first.');
    return 1;
  }

  const site = (await import(pathToFileURL(join(root, 'config/site.mjs')).href)).default;
  const base = site.baseUrl;

  // The Custom Elements Manifest tag list.
  const cem = JSON.parse(readFileSync(join(root, '.cache/und-ui/custom-elements.json'), 'utf8'));
  const tags = new Set();
  for (const m of cem.modules ?? []) for (const d of m.declarations ?? []) if (d.tagName) tags.add(d.tagName);

  // PREPAINT_JS and its CSP source.
  let prepaint = null;
  let prepaintHash = null;
  try {
    const layout = await import(pathToFileURL(join(root, 'src/views/layout.mjs')).href);
    if (typeof layout.PREPAINT_JS === 'string') {
      prepaint = layout.PREPAINT_JS;
      prepaintHash = `'sha256-${createHash('sha256').update(prepaint, 'utf8').digest('base64')}'`;
    }
  } catch (e) {
    check('csp: PREPAINT_JS importable', false, `src/views/layout.mjs: ${e.message}`);
  }

  // ---- pages ----
  const htmlFiles = walk(dist)
    .map(rel)
    .filter((f) => f.endsWith('.html') && !f.startsWith('und/') && !f.startsWith('assets/'))
    .sort();
  const isFrame = (f) => /^(playground\/frame|templates\/[a-z0-9-]+\/frame|sandbox\/frame)(\/|\.html$)/.test(f);
  const pages = htmlFiles.map((file) => {
    const text = readFileSync(join(dist, file), 'utf8');
    const robots = metaContent(text, 'name', 'robots');
    return { file, path: fileToPath(file), text, robots, frame: isFrame(file), indexable: !!robots && !/noindex/i.test(robots) };
  });

  const titles = new Map();
  const descs = new Map();
  const h1s = new Map();
  const addTo = (map, key, file) => map.set(key, [...(map.get(key) ?? []), file]);

  for (const pg of pages) {
    const { file, text, path } = pg;

    // Checks for every document, the preview frame included.
    for (const m of text.matchAll(/<[a-z][^>]*\sstyle\s*=/gi)) check('no style="" attributes', false, `${file}: ${m[0].slice(0, 60)}`);
    check('no style="" attributes', true);

    for (const m of text.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
      const attrs = m[1];
      if (/\ssrc\s*=/.test(attrs)) continue;
      const type = (attr(`<x ${attrs}>`, 'type') ?? '').toLowerCase();
      // Data blocks (JSON-LD, application/json) never execute, so CSP does not cover them.
      if (type === 'application/ld+json' || type === 'application/json') continue;
      const ok = prepaint !== null && m[2] === prepaint;
      check('inline scripts: only JSON-LD + pre-paint', ok, `${file}: <script${attrs}> ${m[2].trim().slice(0, 70)}${prepaint === null ? ' (no PREPAINT_JS exported)' : ''}`);
    }

    for (const m of text.matchAll(/<(und-[a-z0-9-]+)[\s>/]/g)) {
      check('<und-*> tags exist in the CEM', tags.has(m[1]), `${file}: <${m[1]}>`);
    }

    // Local references.
    const pageDir = posix.dirname('/' + file);
    for (const m of text.matchAll(/<[a-z][^>]*?\s(href|src)\s*=\s*"([^"]*)"/gi)) {
      let u = decode(m[2]).trim();
      if (!u || u.startsWith('#') || /^(mailto:|tel:|data:|javascript:|blob:|about:)/i.test(u)) continue;
      if (u.startsWith(base + '/') || u === base) u = u.slice(base.length) || '/';
      if (/^([a-z]+:)?\/\//i.test(u)) continue;
      u = u.split('#')[0].split('?')[0];
      if (!u) continue;
      const abs = u.startsWith('/') ? u : posix.normalize(posix.join(pageDir, u));
      const tag = m[0].slice(0, 40);
      if (/\.html$/.test(abs) && !abs.startsWith('/und/') && !abs.startsWith('/assets/')) {
        check('internal links resolve', false, `${file}: ${u} (link the clean URL, not .html)`);
        continue;
      }
      check('internal links resolve', resolves(abs), `${file}: ${tag}... -> ${abs}`);
    }

    // HTML weight.
    const size = gz(Buffer.from(text));
    check('HTML <= 60 kB gzip', size <= 60 * 1024, `${file}: ${(size / 1024).toFixed(1)} kB`);

    if (pg.frame) continue;

    // Title.
    const title = norm(text.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? '');
    check('title present, <= 65 chars', title && title.length <= 65, `${file}: ${title.length} "${title}"`);
    if (title) addTo(titles, title, file);

    // Description.
    const desc = norm(metaContent(text, 'name', 'description') ?? '');
    check('description 70-155 chars', desc.length >= 70 && desc.length <= 155, `${file}: ${desc.length} "${desc.slice(0, 80)}"`);
    if (desc) addTo(descs, desc, file);

    // H1.
    const h1List = [...text.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => norm(m[1].replace(/<[^>]+>/g, ' ')));
    check('exactly one <h1>', h1List.length === 1, `${file}: ${h1List.length} h1`);
    if (h1List.length === 1) addTo(h1s, h1List[0], file);

    // Canonical and robots.
    const canon = [...text.matchAll(/<link\b[^>]*>/gi)].map((m) => m[0]).find((t) => /rel\s*=\s*"canonical"/i.test(t));
    const want = base + (path === '/' ? '/' : path);
    check('canonical = baseUrl + clean path', canon && attr(canon, 'href') === want, `${file}: ${canon ? attr(canon, 'href') : 'missing'} (want ${want})`);
    check('robots meta present', !!pg.robots, `${file}: no <meta name="robots">`);

    // JSON-LD.
    const blocks = [...text.matchAll(/<script\b[^>]*type\s*=\s*"application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
    let parsedOk = blocks.length > 0;
    const parsed = [];
    for (const b of blocks) {
      try {
        parsed.push(JSON.parse(b));
      } catch (e) {
        parsedOk = false;
        check('JSON-LD parses', false, `${file}: ${e.message}`);
      }
    }
    check('JSON-LD parses', parsedOk || blocks.length === 0, `${file}`);
    const graph = parsed.find((d) => Array.isArray(d['@graph']))?.['@graph'] ?? null;
    check('JSON-LD has @graph', !!graph, `${file}: ${blocks.length ? 'no @graph' : 'no JSON-LD'}`);
    check('JSON-LD references the shared Organization', parsed.some((d) => JSON.stringify(d).includes(`"${ORG_ID}"`)), `${file}`);

    // FAQPage questions visible.
    const visible = visibleText(text);
    for (const node of graph ?? []) {
      const types = [].concat(node['@type'] ?? []);
      if (!types.includes('FAQPage')) continue;
      for (const q of node.mainEntity ?? []) {
        const name = norm(q.name ?? '');
        check('FAQPage questions are visible', name && visible.includes(name), `${file}: "${name.slice(0, 70)}"`);
      }
    }

    // Visible "Updated" vs dateModified.
    const modified = (graph ?? []).map((n) => n.dateModified).find(Boolean);
    if (modified) check('dateModified shown on the page', text.includes(modified), `${file}: dateModified ${modified} not in the HTML`);

    // No em dash.
    const emText = `${title} ${desc} ${visible}`;
    const em = emText.indexOf('—');
    check('no em dash in visible text', em < 0, `${file}: ...${emText.slice(Math.max(0, em - 30), em + 20)}...`);

    // og:image.
    const og = metaContent(text, 'property', 'og:image');
    if (!og) check('og:image is a 1200x630 PNG in dist', false, `${file}: no og:image`);
    else {
      const local = og.startsWith(base) ? og.slice(base.length) : og;
      const abs = join(dist, local.replace(/^\//, ''));
      const sz = existsSync(abs) ? pngSize(abs) : null;
      check('og:image is a 1200x630 PNG in dist', sz && sz.w === 1200 && sz.h === 630, `${file}: ${local} ${sz ? `${sz.w}x${sz.h}` : 'missing or not PNG'}`);
    }
  }

  const uniq = (name, map) => {
    for (const [k, files] of map) check(name, files.length === 1, `"${k.slice(0, 60)}" on ${files.join(', ')}`);
  };
  uniq('titles unique', titles);
  uniq('descriptions unique', descs);
  uniq('H1s unique', h1s);

  // ---- site files ----
  const indexable = pages.filter((p) => p.indexable && !p.frame);
  const readDist = (f) => (existsSync(join(dist, f)) ? readFileSync(join(dist, f), 'utf8') : null);

  const sitemap = readDist('sitemap.xml');
  if (!sitemap) check('sitemap.xml', false, 'missing');
  else {
    const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    check('sitemap.xml', locs.length === indexable.length, `${locs.length} <loc> vs ${indexable.length} indexable pages`);
    const want = new Set(indexable.map((p) => base + (p.path === '/' ? '/' : p.path)));
    for (const l of locs) check('sitemap.xml', want.has(l), `${l} is not an indexable page`);
  }

  const robotsTxt = readDist('robots.txt');
  check('robots.txt has Sitemap line', robotsTxt && robotsTxt.includes(`Sitemap: ${base}/sitemap.xml`), robotsTxt ? 'no Sitemap line' : 'missing');

  const llms = readDist('llms.txt');
  if (!llms) check('llms.txt links resolve', false, 'missing');
  else {
    for (const m of llms.matchAll(/\]\((https?:\/\/[^)\s]+)\)/g)) {
      const u = m[1];
      if (!u.startsWith(base + '/')) continue;
      check('llms.txt links resolve', resolves(u.slice(base.length)), u);
    }
  }
  for (const f of ['llms-full.txt', 'llms-components.txt']) check('llms-full / llms-components present', !!readDist(f), `${f} missing or empty`);

  for (const p of indexable) {
    const twin = p.path === '/' ? 'index.md' : p.path.slice(1) + '.md';
    check('.md twin per indexable page', existsSync(join(dist, twin)), `${p.file}: ${twin} missing`);
  }

  try {
    const idx = JSON.parse(readDist('search-index.json') ?? 'null');
    const ok = Array.isArray(idx) && idx.length === indexable.length && idx.every((i) => i.title && typeof i.path === 'string' && resolves(i.path));
    check('search-index.json valid', ok, `${Array.isArray(idx) ? idx.length : 'not an array'} entries vs ${indexable.length} indexable pages, or an entry without title/path`);
  } catch (e) {
    check('search-index.json valid', false, e.message);
  }

  try {
    const man = JSON.parse(readDist('site.webmanifest') ?? 'null');
    const ok = man && man.name && man.start_url && Array.isArray(man.icons) && man.icons.length > 0;
    check('site.webmanifest valid', ok, 'missing name, start_url or icons');
    for (const i of man?.icons ?? []) check('site.webmanifest valid', resolves(i.src), `icon ${i.src} missing`);
  } catch (e) {
    check('site.webmanifest valid', false, e.message);
  }

  // Budgets.
  const assetsDir = join(dist, 'assets');
  const assetFiles = existsSync(assetsDir) ? walk(assetsDir).map(rel) : [];
  const css = assetFiles.filter((f) => /^assets\/site\.[0-9a-f]{10}\.css$/.test(f));
  check('CSS bundle <= 25 kB gzip', css.length === 1, `${css.length} site.<hash>.css files`);
  for (const f of css) {
    const s = gz(readFileSync(join(dist, f)));
    check('CSS bundle <= 25 kB gzip', s <= 25 * 1024, `${f}: ${(s / 1024).toFixed(1)} kB`);
  }
  for (const f of assetFiles.filter((x) => /^assets\/js\/.+\.js$/.test(x))) {
    const s = gz(readFileSync(join(dist, f)));
    check('site JS <= 8 kB gzip each', s <= 8 * 1024, `${f}: ${(s / 1024).toFixed(1)} kB`);
  }

  // CSP hash.
  const conf = readFileSync(join(root, 'deploy/nginx.conf'), 'utf8');
  // The policy is the default line of the $und_ui_csp map (.xml files get none).
  const cspLine = conf.match(/map \$uri \$und_ui_csp \{\s*default\s+"([^"]+)"/)?.[1] ?? '';
  check('CSP header uses the $und_ui_csp map', /add_header Content-Security-Policy \$und_ui_csp always;/.test(conf), 'deploy/nginx.conf must send $und_ui_csp');
  const confHash = cspLine.match(/'sha256-[^']+'/)?.[0] ?? null;
  if (!prepaintHash) check('CSP hash matches PREPAINT_JS', false, 'src/views/layout.mjs exports no PREPAINT_JS');
  else check('CSP hash matches PREPAINT_JS', confHash === prepaintHash, `deploy/nginx.conf has ${confHash}; set script-src to ${prepaintHash}`);
  check('CSP has no unsafe-inline/unsafe-eval', cspLine && !/unsafe-(inline|eval)/.test(cspLine), cspLine ? 'unsafe-* in CSP' : 'no CSP line');

  // ---- router (scripts/serve.mjs) ----
  let server;
  try {
    const { startServer } = await import(pathToFileURL(join(root, 'scripts/serve.mjs')).href);
    const port = await freePort(8745);
    server = await startServer({ port, dist });
    const B = `http://127.0.0.1:${port}`;
    const get = (p) => fetch(B + p, { redirect: 'manual' });
    const someComponent =
      pages.find((p) => p.path.startsWith('/components/') && p.indexable)?.path ??
      pages.find((p) => p.path !== '/' && p.indexable && !p.frame)?.path ??
      '/components/button';

    let r = await get('/');
    check('router: / is 200', r.status === 200, `got ${r.status}`);
    check('router: CSP header on pages', process.env.UND_NO_CSP === '1' || !!r.headers.get('content-security-policy'), 'no CSP header');
    check('router: HSTS + nosniff', r.headers.get('strict-transport-security') && r.headers.get('x-content-type-options') === 'nosniff', 'missing');
    r = await get('/index.html');
    check('router: /index.html 301 /', r.status === 301 && r.headers.get('location') === '/', `${r.status} ${r.headers.get('location')}`);
    r = await get(`${someComponent}.html`);
    check('router: /x.html 301 /x', r.status === 301 && r.headers.get('location') === someComponent, `${someComponent}.html -> ${r.status} ${r.headers.get('location')}`);
    r = await get(`${someComponent}/`);
    check('router: /x/ 301 /x', r.status === 301 && r.headers.get('location') === someComponent, `${someComponent}/ -> ${r.status} ${r.headers.get('location')}`);
    r = await get(`${someComponent}.html?a=1`);
    check('router: 301 keeps the query', r.headers.get('location') === `${someComponent}?a=1`, `${r.headers.get('location')}`);
    r = await get(someComponent);
    check('router: clean URL 200', r.status === 200 && /text\/html/.test(r.headers.get('content-type') ?? ''), `${someComponent} -> ${r.status}`);
    r = await get('/nope');
    const body404 = await r.text();
    check('router: unknown path 404 (branded)', r.status === 404 && /<html/i.test(body404), `${r.status}`);
    r = await get('/404.html');
    check('router: /404.html is 404', r.status === 404, `${r.status}`);
    r = await get('/.csp-hash');
    check('router: dot files hidden', r.status === 404, `${r.status}`);
    const twin = indexable.find((p) => p.path !== '/')?.path;
    if (twin) {
      r = await get(`${twin}.md`);
      check('router: .md is text/markdown', r.status === 200 && /^text\/markdown/.test(r.headers.get('content-type') ?? ''), `${twin}.md -> ${r.status} ${r.headers.get('content-type')}`);
    }
    const undFile = walk(join(dist, 'und')).map(rel).find((f) => f.endsWith('.js'));
    if (undFile) {
      r = await get('/' + undFile);
      check('router: CORS on /und/', r.status === 200 && r.headers.get('access-control-allow-origin') === '*', `/${undFile} -> ${r.status} ACAO=${r.headers.get('access-control-allow-origin')}`);
      check('router: /und/ immutable', /immutable/.test(r.headers.get('cache-control') ?? ''), r.headers.get('cache-control'));
    }
    r = await get('/sitemap.xml');
    check('router: sitemap no-cache', r.status === 200 && r.headers.get('cache-control') === 'no-cache', `${r.status} ${r.headers.get('cache-control')}`);
  } catch (e) {
    check('router: serve.mjs runs', false, e.message);
  } finally {
    if (server) await new Promise((res) => server.close(res));
  }

  // ---- unit tests ----
  const testFiles = readdirSync(join(root, 'tests'))
    .filter((f) => f.endsWith('.test.mjs'))
    .map((f) => join('tests', f));
  if (testFiles.length) {
    const t = spawnSync(process.execPath, ['--test', ...testFiles], { cwd: root, encoding: 'utf8' });
    const summary = (t.stdout || '').split('\n').filter((l) => /^# (tests|pass|fail)/.test(l)).join(', ');
    const failing = (t.stdout || '').split('\n').filter((l) => /^not ok|^\s+not ok/.test(l)).map((l) => l.trim());
    check(`node --test (${testFiles.length} files)`, t.status === 0, `${summary || 'exit ' + t.status}${failing.length ? ': ' + failing.slice(0, 5).join('; ') : ''}`);
  }

  // ---- report ----
  let failed = 0;
  const lines = [];
  for (const [name, r] of results) {
    if (r.fail.length) {
      failed++;
      lines.push(`FAIL  ${name}  (${r.fail.length} failing, ${r.pass} ok)`);
      for (const d of r.fail.slice(0, MAX_SHOWN)) lines.push(`        - ${d}`);
      if (r.fail.length > MAX_SHOWN) lines.push(`        ... and ${r.fail.length - MAX_SHOWN} more`);
    } else if (!quiet) lines.push(`ok    ${name}  (${r.pass})`);
  }
  console.log(lines.join('\n'));
  console.log(
    `\n${pages.length} HTML documents (${indexable.length} indexable), ${results.size} checks, ${failed} failing. ${((Date.now() - t0) / 1000).toFixed(1)} s`,
  );
  return failed ? 1 : 0;
}

main().then(
  (code) => process.exit(code),
  (err) => {
    console.error('HARNESS ERROR:', err?.stack || err);
    process.exit(2);
  },
);
