/**
 * Contract with the rest of the monorepo: every --und-* custom property that
 * @und-ui/core, @und-ui/css and @und-ui/tailwind read must be declared by
 * dist/css/tokens.css. Component hook properties (--und-<component>-*) are
 * optional overrides with fallbacks and are excluded. Skipped outside the monorepo.
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { ROOT } from './helpers.js';

const PACKAGES = join(ROOT, '..');
const CONSUMERS = ['core/src', 'css/src', 'tailwind']
  .map((p) => join(PACKAGES, p))
  .filter((p) => existsSync(p));
const COMPONENT_HOOKS =
  /^--und-(button|input|dialog|drawer|popover|tooltip|menu|toast|tabs|card|badge|switch|checkbox|avatar|icon-button|link|divider|spinner|progress|skeleton|field|text-field|textarea|radio|radio-group|slider|accordion|alert|breadcrumb|pagination|table|listbox|token|aspect-ratio|stack|grid|center|section|scroll-area|app-shell|form-layout|resize-handle|heading|kbd|code|blockquote|list|metadata-list|empty-state|status-dot|timestamp|thumbnail|icon|banner|info-tip|bottom-sheet|lightbox|hover-card|command-palette|carousel|chat|citation|markdown|timer|side-nav|top-nav|mobile-nav|outline|overflow-list|tree-list|tab-menu|calendar|date-input|toolbar|stepper|step|segmented-control|file-input|selectable-card|indicator|item|layout|more-menu|nav-icon|nav-item|nav-menu|number-input|power-search|snap-paging|swipe-action|swipe|comment-pin|complex-select|overlay|transfer-list|container)-/;
// Bare hooks that always carry a literal fallback (not yet shipped as tokens).
const COMPONENT_HOOK_BARE =
  /^--und-(aspect-ratio|space-0-5|space-1-5|border-danger|fg-danger|fg-link|accent-text|radius-control-sm|tone-|text-(label|supporting)-(size|leading)|text-body-(size|lh))$/;

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    if (f === 'node_modules' || f === 'dist') return [];
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : /\.(css|ts)$/.test(f) ? [p] : [];
  });
}

describe.runIf(CONSUMERS.length > 0 && existsSync(join(ROOT, 'dist/css/tokens.css')))(
  'monorepo consumers',
  () => {
    it('every token variable read by core, css and tailwind is declared', () => {
      const css = readFileSync(join(ROOT, 'dist/css/tokens.css'), 'utf8');
      const declared = new Set([...css.matchAll(/^\s+(--und-[\w-]+):/gm)].map((m) => m[1]));
      const used = new Set<string>();
      for (const dir of CONSUMERS) {
        for (const file of walk(dir)) {
          for (const m of readFileSync(file, 'utf8').matchAll(/var\((--und-[\w-]+)/g))
            used.add(m[1]!);
        }
      }
      const missing = [...used]
        .filter((u) => !COMPONENT_HOOKS.test(u) && !COMPONENT_HOOK_BARE.test(u) && !declared.has(u))
        .sort();
      expect(used.size).toBeGreaterThan(10);
      expect(missing).toEqual([]);
    });
  },
);
