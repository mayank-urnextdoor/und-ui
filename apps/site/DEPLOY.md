# Deploying ui.urnextdoor.com

A static site. `node build.mjs` renders `dist/` from this monorepo's built packages, and any
web server that can do clean URLs serves it; `deploy/nginx.conf` is the reference config
(clean URLs, 301s, the branded 404, the strict CSP, cache headers). Nothing runs on the server.

## 1. Build and check locally (every time)

From the monorepo root (Node 22.12+, pnpm):

```sh
pnpm install
pnpm turbo run build --filter @und-ui/site...   # builds core, css, tokens, fonts, then the site
pnpm --filter @und-ui/site test                 # conformance suite on apps/site/dist: must end "0 failing"
pnpm --filter @und-ui/site serve                # preview at http://127.0.0.1:8763, nginx emulated, CSP on
```

In the preview, open `/`, a component page, `/themes`, `/templates` and `/playground`, and
check the DevTools console shows **no CSP violations**.

## 2. Before go-live (once)

1. **DNS**: point `ui.urnextdoor.com` at the web server.
2. **Certificate first**: issue a TLS certificate before anything links to the host. The apex
   sends HSTS with `includeSubDomains; preload`, so browsers refuse plain HTTP on every
   subdomain.
3. **Server config**: install `deploy/nginx.conf`. Replace the `{{...}}` placeholder lines with
   your certificate and log lines, set `root` to the web root, and run `nginx -t`.
4. The **contents** of `dist/` go straight into the web root (no `dist` folder on the server).

## 3. Upload

Pages may be served from cache for up to a day, so a stale page can still ask for the previous
build's hashed files. Upload in this order:

1. `dist/assets/` and `dist/und/` first. Overwrite nothing old: keep the previous hashed files.
2. Then everything else in `dist/` (overwrite). Do not upload `.csp-hash` (nginx hides it anyway).
3. Delete on the server only pages you removed on purpose.

Double-check the target folder before each upload: it must hold this site's files
(`index.html`, `und/`, `llms-components.txt`), not another site's.

With SSH access, `deploy/deploy.sh` does the same (build, test, rsync in that order, IndexNow):

```sh
DEPLOY_TARGET=<user>@<host>:/var/www/ui.urnextdoor.com apps/site/deploy/deploy.sh
```

It refuses to run unless the target ends in `/ui.urnextdoor.com`.

## 4. Smoke test (live)

```sh
B=https://ui.urnextdoor.com
curl -sI $B/                                  # 200, HSTS, CSP, Cache-Control: public, max-age=300, ...
curl -sI $B/components/button                 # 200 text/html
curl -sI $B/components/button.html            # 301 Location: /components/button
curl -sI $B/components/button/                # 301 Location: /components/button
curl -sI $B/index.html                        # 301 Location: /
curl -sI $B/nope                              # 404 (the branded page)
curl -sI $B/404.html                          # 404
curl -sI $B/.csp-hash                         # 404
curl -sI http://ui.urnextdoor.com/            # 301 to https
curl -sI $B/components/button.md              # 200 Content-Type: text/markdown; charset=utf-8
curl -sI $B/und/0.2.0/core/cdn/autoloader.js  # 200, Access-Control-Allow-Origin: *, immutable
curl -s  $B/robots.txt | tail -1              # Sitemap: https://ui.urnextdoor.com/sitemap.xml
curl -s  $B/sitemap.xml | grep -c '<loc>'     # the indexable page count tests/run.mjs printed
curl -s  $B/llms.txt | head -3
curl -sI $B/llms-full.txt                     # 200 text/plain, no-cache
curl -sI $B/search-index.json                 # 200, no-cache
curl -sI $B/og/home.png                       # 200 image/png, max-age=604800
curl -sI $B/site.webmanifest                  # 200 application/manifest+json
curl -sI -H 'Accept-Encoding: gzip' $B/ | grep -i content-encoding   # gzip
curl -s  $B/17b4e5c522a6c4cd27402dc34f6c9c04.txt                    # the IndexNow key
```

In a browser: home, a component page, `/themes` and `/playground` work, the
theme switcher works, and the DevTools console shows **no CSP violations**.

## 5. Search engines and links

1. **Google Search Console**: if `urnextdoor.com` is a Domain property it
   already covers the subdomain; otherwise add the URL-prefix property
   `https://ui.urnextdoor.com/`. Sitemaps: submit
   `https://ui.urnextdoor.com/sitemap.xml`. URL-inspect `/`, `/components/button`
   and `/docs/getting-started`, Request indexing.
2. **Bing Webmaster Tools**: add (or import from Search Console) the site,
   submit the sitemap.
3. **IndexNow** (Bing, Yandex and others), once the key file answers:
   ```sh
   node scripts/indexnow-ping.mjs --dry-run   # count and key URL only
   node scripts/indexnow-ping.mjs             # expect HTTP 200 or 202
   ```
   Run it again after each upload that adds or changes pages
   (`--changed=<old indexnow-manifest.json>` sends only changed pages).
4. **Rich Results Test** on `/`, a component page and a doc page
   (BreadcrumbList, FAQPage, SoftwareSourceCode).
5. **GitHub**: in the und-ui repo, set the About **Website** field to
   `https://ui.urnextdoor.com` and link it from the README (docs badge or a
   "Documentation" line). Link it from urnextdoor.com's footer or developer page.
6. Watch Search Console Coverage and 404s for 2 to 4 weeks.

## Rollback

- **A bad upload**: rebuild the last good commit and upload `dist/` again (pages overwrite;
  old hashed assets are still there).
- **The server config**: keep a copy of the current config before replacing it.
