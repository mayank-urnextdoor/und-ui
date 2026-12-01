// Type-level checks for the generated Svelte element typings (run by `pnpm typecheck`).
import type { SvelteHTMLElements } from 'svelte/elements';
import '../src/index.js';

export const valid: SvelteHTMLElements['und-button'] = {
  variant: 'ghost',
  tone: 'neutral',
  'loading-label': 'Saving',
  fullWidth: true,
  onclick: () => undefined,
};

export const hidden: SvelteHTMLElements['und-visually-hidden'] = { focusable: true };

// @ts-expect-error: not a ButtonVariant
export const invalid: SvelteHTMLElements['und-button'] = { variant: 'primary' };
