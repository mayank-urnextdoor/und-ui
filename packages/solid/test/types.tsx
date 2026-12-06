// Type-level checks for the generated Solid JSX typings (run by `pnpm typecheck`).
import '../src/index.js';
import { undChartsTagNames } from '../src/charts.js';
import { undRichtextTagNames } from '../src/richtext.js';

export const valid = (
  <und-button variant="outline" tone="primary" full-width prop:loading={true}>
    Save
  </und-button>
);

export const hidden = <und-visually-hidden focusable>Only for screen readers</und-visually-hidden>;

// @ts-expect-error: not a ButtonVariant
export const invalid = <und-button variant="bogus">Save</und-button>;

// The optional @und-ui/solid/charts and /richtext entries type their elements.
export const chart = <und-chart type="bar" label="Visits" prop:data={{ labels: [], series: [] }} />;
export const editor = <und-rich-text-editor label="Notes" markdown-name="md" />;
export const tags: readonly ['und-chart', 'und-rich-text-editor'] = [
  undChartsTagNames[0],
  undRichtextTagNames[0],
];

// @ts-expect-error: not a chart type
export const badChart = <und-chart type="radar" />;
