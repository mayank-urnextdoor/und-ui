// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/charts custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
// Types for the raw `<und-*>` tags in TSX. The wrappers are still preferred:
// they map `onUndOpenChange` to `und-open-change` and support controlled props.
import type { HTMLAttributes } from 'react';
import type { UndChart as UndChartElement } from '@und-ui/charts';
import type { UndEvent } from '../shared.js';
import type { UndChartProps } from './und-chart.js';

/** Props of every raw `<und-*>` tag, merged into `React.JSX.IntrinsicElements`. */
export interface UndChartsIntrinsicElements {
  'und-chart': Omit<UndChartProps, 'onUndActiveChange' | 'onUndLegendChange'> & {
    /** The highlighted data point changed. */
    'onund-active-change'?: (event: UndEvent<CustomEvent<{ series: number; index: number } | null>, UndChartElement>) => void;
    /** A legend button showed or hid a series (or slice). */
    'onund-legend-change'?: (event: UndEvent<CustomEvent<{ hidden: number[] }>, UndChartElement>) => void;
  };
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements extends UndChartsIntrinsicElements {}
  }
}
