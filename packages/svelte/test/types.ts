// Type-level checks for the generated Svelte element typings (run by `pnpm typecheck`).
import type { SvelteHTMLElements } from 'svelte/elements';
import '../src/index.js';
import { undChartsTagNames } from '../src/charts.js';
import { undRichtextTagNames } from '../src/richtext.js';

export const valid: SvelteHTMLElements['und-button'] = {
  variant: 'ghost',
  tone: 'neutral',
  'loading-label': 'Saving',
  fullWidth: true,
  onclick: () => undefined,
};

export const hidden: SvelteHTMLElements['und-visually-hidden'] = { focusable: true };

// @ts-expect-error: not a ButtonVariant
export const invalid: SvelteHTMLElements['und-button'] = { variant: 'bogus' };

// The optional @und-ui/svelte/charts and /richtext entries type their elements.

export const chartTags: readonly 'und-chart'[] = undChartsTagNames;
export const editorTags: readonly 'und-rich-text-editor'[] = undRichtextTagNames;
export const chart: SvelteHTMLElements['und-chart'] = {
  type: 'bar',
  label: 'Visits',
  stacked: true,
};
export const editor: SvelteHTMLElements['und-rich-text-editor'] = {
  label: 'Notes',
  'markdown-name': 'md',
};
// @ts-expect-error: not a chart type
export const badChart: SvelteHTMLElements['und-chart'] = { type: 'radar' };
