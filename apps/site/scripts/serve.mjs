// Local preview of dist/ that behaves like deploy/nginx.conf (keep the two in step):
//
//   node scripts/serve.mjs                  # http://127.0.0.1:8763
//   PORT=8750 node scripts/serve.mjs
//   UND_NO_CSP=1 node scripts/serve.mjs     # without the Content-Security-Policy header
//
// - /x -> dist/x.html, / -> dist/index.html, files as they are (/sitemap.xml, /x.md).
// - 301s: /index.html and /index -> /, /x/index(.html) -> /x, /x.html -> /x, /x/ -> /x
//   (query string kept). /und/ and /assets/ are never rewritten.
// - Unknown paths, /404, /404.html and dot files: dist/404.html with status 404.
// - Headers: HSTS, nosniff, Referrer-Policy, X-Frame-Options, Permissions-Policy, the
//   CSP line parsed from deploy/nginx.conf, Cache-Control from its map, and
//   Access-Control-Allow-Origin: * on /und/ and /assets/.
//
// Exported for tests: startServer({ port, dist, csp }) -> Promise<http.Server>.

import { createServer } from 'node:http';
import { readFileSync, statSync, existsSync } from 'node:fs';
import { join, dirname, extname, resolve, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

export const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.map': 'application/json; charset=utf-8',
};

// The one-line CSP from deploy/nginx.conf (null if absent).
export function readCsp(confPath = join(root, 'deploy/nginx.conf')) {
  if (!existsSync(confPath)) return null;
  // The default line of the $und_ui_csp map (.xml files get no CSP; see the map).
  const m = readFileSync(confPath, 'utf8').match(/map \$uri \$und_ui_csp \{\s*default\s+"([^"]+)"/);
  return m ? m[1] : null;
}

// Same order as the nginx map: first match wins (exact names first).
function cacheControl(uri) {
  const exact = {
    '/sitemap.xml': 'no-cache',
    '/robots.txt': 'no-cache',
    '/llms.txt': 'no-cache',
    '/llms-full.txt': 'no-cache',
    '/llms-components.txt': 'no-cache',
    '/search-index.json': 'no-cache',
    '/indexnow-manifest.json': 'no-cache',
    '/site.webmanifest': 'public, max-age=86400',
  };
  if (exact[uri]) return exact[uri];
  if (/^\/(assets|und)\//.test(uri)) return 'public, max-age=31536000, immutable';
  if (/^\/og\//.test(uri) || /\.(png|ico|svg)$/.test(uri)) return 'public, max-age=604800';
  if (/\.(html|md)$/.test(uri)) return 'public, max-age=300, stale-while-revalidate=86400';
  return '';
}

const SAFE = /^[A-Za-z0-9._~-][A-Za-z0-9._~/-]*$/;

export function startServer({ port = Number(process.env.PORT) || 8763, host = '127.0.0.1', dist = join(root, 'dist'), csp } = {}) {
  const policy = csp === undefined ? (process.env.UND_NO_CSP === '1' ? null : readCsp()) : csp;
  const distAbs = resolve(dist);

  const server = createServer((req, res) => {
    const url = new URL(req.url, 'http://local');
    const qs = url.search;
    let path;
    try {
      path = decodeURIComponent(url.pathname);
    } catch {
      path = '/\u0000bad';
    }

    const headers = {
      'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'X-Frame-Options': 'SAMEORIGIN',
      'Permissions-Policy':
        'camera=(), microphone=(), geolocation=(), payment=(), usb=(), magnetometer=(), gyroscope=(), accelerometer=(), fullscreen=(self), clipboard-write=(self)',
    };

    const send = (status, uri, body, extra = {}) => {
      const h = { ...headers, ...extra };
      const cc = uri ? cacheControl(uri) : '';
      if (cc) h['Cache-Control'] = cc;
      if (uri && /^\/(und|assets)\//.test(uri)) h['Access-Control-Allow-Origin'] = '*';
      // Same as the nginx $und_ui_csp map: every response except .xml files.
      if (policy && !(uri && /\.xml$/.test(uri))) h['Content-Security-Policy'] = policy;
      res.writeHead(status, h);
      res.end(req.method === 'HEAD' ? undefined : body);
    };
    const redirect = (to) => send(301, null, `Moved to ${to}\n`, { Location: to + qs, 'Content-Type': 'text/plain; charset=utf-8' });
    const fileAt = (uri) => {
      const abs = resolve(distAbs, '.' + uri);
      if (abs !== distAbs && !abs.startsWith(distAbs + sep)) return null;
      try {
        return statSync(abs).isFile() ? abs : null;
      } catch {
        return null;
      }
    };
    const serveFile = (uri, abs, status = 200) =>
      send(status, uri, readFileSync(abs), { 'Content-Type': TYPES[extname(abs).toLowerCase()] ?? 'application/octet-stream' });
    const notFound = () => {
      const abs = fileAt('/404.html');
      if (abs) return serveFile('/404.html', abs, 404);
      return send(404, null, 'Not found\n', { 'Content-Type': 'text/plain; charset=utf-8' });
    };

    if (req.method !== 'GET' && req.method !== 'HEAD') return send(405, null, 'Method not allowed\n', { Allow: 'GET, HEAD' });
    if (path.includes('\u0000') || path.includes('\\')) return notFound();

    // Dot files (except /.well-known/) never leave the server.
    if (/\/\.(?!well-known\/)/.test(path)) return notFound();
    if (path === '/404' || path === '/404.html') return notFound();

    // Library and hashed assets: as they are.
    if (path.startsWith('/und/') || path.startsWith('/assets/')) {
      const abs = fileAt(path);
      return abs ? serveFile(path, abs) : notFound();
    }

    // Canonical-form 301s.
    if (path === '/index.html' || path === '/index') return redirect('/');
    const rest = path.slice(1);
    let m;
    if ((m = rest.match(/^(.+?)\/index(?:\.html)?\/?$/)) && SAFE.test(m[1])) return redirect('/' + m[1]);
    if ((m = rest.match(/^(.+)\.html$/)) && SAFE.test(m[1])) return redirect('/' + m[1]);
    if ((m = rest.match(/^(.+?)(?:\.html)?\/$/)) && SAFE.test(m[1])) return redirect('/' + m[1]);

    if (path === '/') {
      const abs = fileAt('/index.html');
      return abs ? serveFile('/index.html', abs) : notFound();
    }
    let abs = fileAt(path);
    if (abs) return serveFile(path, abs);
    abs = fileAt(path + '.html');
    if (abs) return serveFile(path + '.html', abs);
    return notFound();
  });

  return new Promise((resolveP, reject) => {
    server.once('error', reject);
    server.listen(port, host, () => resolveP(server));
  });
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const dist = join(root, 'dist');
  if (!existsSync(join(dist, 'index.html'))) {
    console.error('dist/ is empty: run `node build.mjs` first.');
    process.exit(1);
  }
  const server = await startServer();
  const { port } = server.address();
  console.log(`Serving dist/ at http://127.0.0.1:${port} (CSP ${readCsp() && process.env.UND_NO_CSP !== '1' ? 'on' : 'off'}). Ctrl+C to stop.`);
}
