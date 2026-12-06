// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/charts custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import type { App, Plugin } from 'vue';
import { UndChart } from './und-chart.js';

export { UndChart } from './und-chart.js';

/** Tag names of every @und-ui/charts element. */
export const undChartsTagNames = ['und-chart'] as const;

/** Registers every wrapper globally: `app.use(UndUiCharts)`. */
export const UndUiCharts: Plugin = {
  install(app: App) {
    app.component('UndChart', UndChart);
  },
};

declare module 'vue' {
  export interface GlobalComponents {
    UndChart: typeof UndChart;
  }
}
