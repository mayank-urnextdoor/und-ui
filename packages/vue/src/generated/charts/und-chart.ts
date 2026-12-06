// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/charts custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/charts/chart.js';
import type { UndChart as UndChartElement } from '@und-ui/charts';
import { nativeListenerProps } from '../native-listeners.js';

/** An accessible SVG chart (line, area, bar, pie, donut, sparkline). */
export const UndChart = defineComponent({
  name: 'UndChart',
  props: {
    ...nativeListenerProps,
    /** Chart type. */
    type: { type: String as PropType<UndChartElement['type']>, default: undefined },
    /** The data. As an attribute, JSON: `{"labels": [...], "series": [{"name": "...", "data": [...]}]}`. */
    data: { type: null as unknown as PropType<UndChartElement['data']>, default: undefined },
    /** Accessible name of the chart (and caption of its data table). */
    label: { type: String as PropType<UndChartElement['label']>, default: undefined },
    /** A longer description, announced with the chart. */
    description: { type: String as PropType<UndChartElement['description']>, default: undefined },
    /** Stacks the series (bar and area). */
    stacked: { type: Boolean as PropType<UndChartElement['stacked']>, default: undefined },
    /** Hides the legend. */
    noLegend: { type: Boolean as PropType<UndChartElement['noLegend']>, default: undefined },
    /** Hides the grid lines. */
    noGrid: { type: Boolean as PropType<UndChartElement['noGrid']>, default: undefined },
    /** Shows the data table under the chart (it is always available to assistive technology). */
    showTable: { type: Boolean as PropType<UndChartElement['showTable']>, default: undefined },
    /** `Intl.NumberFormat` options for values (for example `{ style: 'currency', currency: 'INR' }`). */
    valueFormat: { type: null as unknown as PropType<UndChartElement['valueFormat']>, default: undefined },
  },
  emits: {
    'und-active-change': (_event: CustomEvent<{ series: number; index: number } | null>) => true,
    'und-legend-change': (_event: CustomEvent<{ hidden: number[] }>) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-chart',
        {
          ...defined,
        onUndActiveChange: (event: CustomEvent<{ series: number; index: number } | null>) => emit('und-active-change', event),
        onUndLegendChange: (event: CustomEvent<{ hidden: number[] }>) => emit('und-legend-change', event),
        },
        slots.default?.(),
      );
    };
  },
});
