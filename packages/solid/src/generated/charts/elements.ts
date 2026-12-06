// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/charts custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
// Solid 2: plain keys set attributes, `prop:` keys set properties, and
// `on` + capitalised event name (`onUnd-change`) listens to `und-change`.
// The import is aliased: inside the augmentation an unaliased JSX resolves to
// the augmenting namespace, so tsc drops the import from the emitted .d.ts.
import type { JSX as SolidJSX } from '@solidjs/web/jsx-runtime';
import type { UndChart as UndChartElement } from '@und-ui/charts';

declare module '@solidjs/web/jsx-runtime' {
  namespace JSX {
    interface IntrinsicElements {
      'und-chart': SolidJSX.HTMLAttributes<UndChartElement> & {
        /** Chart type. */
        type?: UndChartElement['type'];
        'prop:type'?: UndChartElement['type'];
        /** The data. As an attribute, JSON: `{"labels": [...], "series": [{"name": "...", "data": [...]}]}`. */
        data?: UndChartElement['data'];
        'prop:data'?: UndChartElement['data'];
        /** Accessible name of the chart (and caption of its data table). */
        label?: UndChartElement['label'];
        'prop:label'?: UndChartElement['label'];
        /** A longer description, announced with the chart. */
        description?: UndChartElement['description'];
        'prop:description'?: UndChartElement['description'];
        /** Stacks the series (bar and area). */
        stacked?: boolean;
        'prop:stacked'?: UndChartElement['stacked'];
        /** Hides the legend. */
        'no-legend'?: boolean;
        'prop:noLegend'?: UndChartElement['noLegend'];
        /** Hides the grid lines. */
        'no-grid'?: boolean;
        'prop:noGrid'?: UndChartElement['noGrid'];
        /** Shows the data table under the chart (it is always available to assistive technology). */
        'show-table'?: boolean;
        'prop:showTable'?: UndChartElement['showTable'];
        /** `Intl.NumberFormat` options for values (for example `{ style: 'currency', currency: 'INR' }`). */
        valueFormat?: UndChartElement['valueFormat'];
        'prop:valueFormat'?: UndChartElement['valueFormat'];
        'onUnd-active-change'?: (event: CustomEvent<{ series: number; index: number } | null>) => void;
        'onUnd-legend-change'?: (event: CustomEvent<{ hidden: number[] }>) => void;
      };
    }
  }
}

/** Tag names of every @und-ui/charts element. */
export const undChartsTagNames = ['und-chart'] as const;
