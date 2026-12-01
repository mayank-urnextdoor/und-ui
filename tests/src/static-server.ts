/**
 * A minimal static file server for browser tests that need real response
 * headers (Vitest browser mode cannot set a Content-Security-Policy on its
 * pages). Node-side only; it binds to 127.0.0.1 on a free port.
 */
/// <reference types="node" />
import { readFile, stat } from 'node:fs/promises';
import { createServer, type Server } from 'node:http';
import { extname, resolve, sep } from 'node:path';

const CONTENT_TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
};

export interface StaticServerOptions {
  /** URL path prefix to directory. The longest matching prefix wins. */
  mounts: Record<string, string>;
  /** Headers sent with every response (for example a Content-Security-Policy). */
  headers?: Record<string, string>;
}

export interface StaticServer {
  /** Origin such as `http://127.0.0.1:51234`. */
  origin: string;
  close(): Promise<void>;
}

/** Maps a request path to a file inside one of the mounts, or `undefined`. */
function resolvePath(mounts: [string, string][], pathname: string): string | undefined {
  for (const [prefix, dir] of mounts) {
    if (!pathname.startsWith(prefix)) continue;
    const relative = pathname.slice(prefix.length) || 'index.html';
    const root = resolve(dir);
    const file = resolve(root, relative.endsWith('/') ? `${relative}index.html` : relative);
    // No escaping the mount (`..`, encoded separators, absolute paths).
    if (file !== root && !file.startsWith(root + sep)) return undefined;
    return file;
  }
  return undefined;
}

/** Starts a static server; resolves once it is listening. */
export async function startStaticServer(options: StaticServerOptions): Promise<StaticServer> {
  const mounts = Object.entries(options.mounts)
    .map(([prefix, dir]): [string, string] => [prefix.endsWith('/') ? prefix : `${prefix}/`, dir])
    .sort((a, b) => b[0].length - a[0].length);
  const headers = options.headers ?? {};

  const server: Server = createServer((request, response) => {
    void (async () => {
      let pathname: string;
      try {
        pathname = decodeURIComponent(new URL(request.url ?? '/', 'http://localhost').pathname);
      } catch {
        response.writeHead(400).end();
        return;
      }
      const file = request.method === 'GET' ? resolvePath(mounts, pathname) : undefined;
      try {
        if (!file || !(await stat(file)).isFile()) throw new Error('not found');
        const body = await readFile(file);
        response.writeHead(200, {
          ...headers,
          'Content-Type': CONTENT_TYPES[extname(file)] ?? 'application/octet-stream',
          'Cache-Control': 'no-store',
          'X-Content-Type-Options': 'nosniff',
        });
        response.end(body);
      } catch {
        response.writeHead(404, { ...headers, 'Content-Type': 'text/plain' }).end('Not found');
      }
    })();
  });

  await new Promise<void>((resolveListen, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => resolveListen());
  });
  const address = server.address();
  if (!address || typeof address === 'string') throw new Error('static server has no port');
  return {
    origin: `http://127.0.0.1:${address.port}`,
    close: () =>
      new Promise<void>((resolveClose) => {
        server.closeAllConnections();
        server.close(() => resolveClose());
      }),
  };
}
