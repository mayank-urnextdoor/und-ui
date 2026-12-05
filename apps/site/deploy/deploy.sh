#!/usr/bin/env bash
# Build and test ui.urnextdoor.com, sync dist/ to the web root, then tell IndexNow
# about the pages that changed. The alternative is a manual upload (DEPLOY.md).
#
#   DEPLOY_TARGET=<user>@<host>:<web-root>/ui.urnextdoor.com deploy/deploy.sh
#
# Optional: NODE (default "node"), INDEXNOW=0 (skip the IndexNow submission).
#
# Order: pages are cached for 5 minutes and may be served stale for a day, so a stale
# page can still ask for the previous build's hashed CSS/JS or library version.
#   1. dist/assets/ and dist/und/ are synced first and WITHOUT --delete: new pages never
#      point at a file that is not there yet, and old files stay.
#   2. the rest of dist/ is synced with --delete (removed pages disappear), with those
#      two folders excluded from it.
set -euo pipefail

if [ -z "${DEPLOY_TARGET:-}" ]; then
  echo "DEPLOY_TARGET is not set (e.g. <user>@<host>:/var/www/ui.urnextdoor.com). Nothing deployed." >&2
  exit 1
fi
case "$DEPLOY_TARGET" in
  # rsync --delete empties whatever the target is: only ever the ui site folder.
  */ui.urnextdoor.com|*/ui.urnextdoor.com/) ;;
  *) echo "DEPLOY_TARGET must end in /ui.urnextdoor.com (the site's web root). Nothing deployed." >&2; exit 1 ;;
esac

cd "$(dirname "$0")/.."
# Build the library packages this site reads (from the monorepo root).
(cd ../.. && pnpm turbo run build --filter @und-ui/site^...)
NODE="${NODE:-node}"
TARGET="${DEPLOY_TARGET%/}"

PREV_MANIFEST="$(mktemp -t und-ui-indexnow-XXXXXX.json)"
trap 'rm -f "$PREV_MANIFEST"' EXIT
echo "Fetching the live IndexNow manifest..."
if ! rsync -az "$TARGET/indexnow-manifest.json" "$PREV_MANIFEST" 2>/dev/null; then
  if ! curl -fsS --max-time 15 -o "$PREV_MANIFEST" https://ui.urnextdoor.com/indexnow-manifest.json 2>/dev/null; then
    echo "No live manifest (first deploy?): IndexNow will get every page." >&2
    : > "$PREV_MANIFEST"
  fi
fi

echo "Building and testing..."
"$NODE" tests/run.mjs

for f in index.html 404.html sitemap.xml robots.txt llms.txt llms-full.txt llms-components.txt search-index.json site.webmanifest indexnow-manifest.json favicon.svg; do
  if [ ! -s "dist/$f" ]; then
    echo "dist/$f is missing or empty. Nothing deployed." >&2
    exit 1
  fi
done

echo "Syncing dist/assets/ and dist/und/ (new files added, old ones kept)..."
rsync -az dist/assets/ "$TARGET/assets/"
rsync -az dist/und/ "$TARGET/und/"
echo "Syncing the rest of dist/ to $TARGET ..."
rsync -az --delete --exclude=/assets/ --exclude=/und/ --exclude=/.csp-hash dist/ "$TARGET/"

if [ "${INDEXNOW:-1}" != "0" ]; then
  echo "IndexNow: submitting changed pages..."
  if [ -s "$PREV_MANIFEST" ]; then
    "$NODE" scripts/indexnow-ping.mjs --changed="$PREV_MANIFEST" || echo "IndexNow submission failed (the deploy itself is done). Retry: $NODE scripts/indexnow-ping.mjs" >&2
  else
    "$NODE" scripts/indexnow-ping.mjs --changed= || echo "IndexNow submission failed (the deploy itself is done). Retry: $NODE scripts/indexnow-ping.mjs" >&2
  fi
fi
echo "Done. Smoke test: see DEPLOY.md section 4."
