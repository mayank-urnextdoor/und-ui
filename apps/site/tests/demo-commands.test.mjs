// UND UI overlays (und-dialog, und-drawer, und-bottom-sheet, und-lightbox, und-command-palette)
// open and close with the custom invoker commands --und-open / --und-close / --und-toggle.
// The native names (show-modal, close) target <dialog> only and do nothing on these
// elements: verified in Chromium on 2026-12-02. Native popover commands stay valid for
// elements that use the Popover API (und-popover).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const UND_OVERLAYS = ['und-dialog', 'und-drawer', 'und-bottom-sheet', 'und-lightbox', 'und-command-palette'];
const NATIVE_ONLY = new Set(['show-modal', 'close', 'request-close']);

function sources() {
  const dir = new URL('src/content/demos/', root);
  const files = readdirSync(dir).filter((f) => f.endsWith('.html')).map((f) => [`demos/${f}`, readFileSync(new URL(f, dir), 'utf8')]);
  files.push(['pages/playground.mjs', readFileSync(new URL('src/pages/playground.mjs', root), 'utf8')]);
  return files;
}

test('invokers that target UND UI overlays use --und-* commands', () => {
  const bad = [];
  for (const [name, src] of sources()) {
    const overlayIds = new Set();
    for (const m of src.matchAll(/<(und-[a-z-]+)\b[^>]*\bid="([^"]+)"/g)) if (UND_OVERLAYS.includes(m[1])) overlayIds.add(m[2]);
    for (const m of src.matchAll(/<[a-z-]+\b[^>]*>/g)) {
      const tag = m[0];
      const cmd = tag.match(/\bcommand="([^"]+)"/)?.[1];
      const target = tag.match(/\bcommandfor="([^"]+)"/)?.[1];
      if (cmd && target && overlayIds.has(target) && NATIVE_ONLY.has(cmd)) bad.push(`${name}: command="${cmd}" commandfor="${target}"`);
    }
  }
  assert.deepEqual(bad, [], 'use --und-open / --und-close for UND UI overlays');
});

// und-select's default slot is a native <select> (spec: "A native select with option and
// optgroup children"); bare <option> children render as plain text (seen in Chromium 2026-12-02).
test('und-select always wraps a native <select>', () => {
  const bad = [];
  for (const [name, src] of sources()) {
    for (const m of src.matchAll(/<und-select\b[^>]*>([\s\S]*?)<\/und-select>/g)) if (!/<select\b/.test(m[1])) bad.push(name);
  }
  assert.deepEqual(bad, []);
});
