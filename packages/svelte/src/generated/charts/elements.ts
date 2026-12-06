// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/charts custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
// Svelte 5 sets props on custom elements as properties when the element
// defines them, so both camelCase properties and kebab-case attributes are typed.
// The import is aliased: inside the augmentation an unaliased name resolves to
// the augmented module, so tsc drops the import from the emitted .d.ts.
import type { HTMLAttributes as SvelteHTMLAttributes } from 'svelte/elements';
import type { UndChart as UndChartElement } from '@und-ui/charts';

declare module 'svelte/elements' {
  export interface SvelteHTMLElements {
    'und-chart': Omit<SvelteHTMLAttributes<UndChartElement>, 'type' | 'data' | 'label' | 'description' | 'stacked' | 'noLegend' | 'no-legend' | 'noGrid' | 'no-grid' | 'showTable' | 'show-table' | 'valueFormat'> & {
      /** Chart type. */
      type?: UndChartElement['type'];
      /** The data. As an attribute, JSON: `{"labels": [...], "series": [{"name": "...", "data": [...]}]}`. */
      data?: UndChartElement['data'];
      /** Accessible name of the chart (and caption of its data table). */
      label?: UndChartElement['label'];
      /** A longer description, announced with the chart. */
      description?: UndChartElement['description'];
      /** Stacks the series (bar and area). */
      stacked?: UndChartElement['stacked'];
      /** Hides the legend. */
      noLegend?: UndChartElement['noLegend'];
      /** Hides the grid lines. */
      noGrid?: UndChartElement['noGrid'];
      /** Shows the data table under the chart (it is always available to assistive technology). */
      showTable?: UndChartElement['showTable'];
      /** `Intl.NumberFormat` options for values (for example `{ style: 'currency', currency: 'INR' }`). */
      valueFormat?: UndChartElement['valueFormat'];
      'no-legend'?: boolean;
      'no-grid'?: boolean;
      'show-table'?: boolean;
      'onund-active-change'?: (event: CustomEvent<{ series: number; index: number } | null>) => void;
      'onund-legend-change'?: (event: CustomEvent<{ hidden: number[] }>) => void;
    };
  }
}

/** Tag names of every @und-ui/charts element. */
export const undChartsTagNames = ['und-chart'] as const;
