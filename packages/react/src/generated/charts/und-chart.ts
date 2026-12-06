'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/charts custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/charts/chart.js';
import type { UndChart as UndChartElement } from '@und-ui/charts';
import { type UndEvent } from '../shared.js';

export interface UndChartProps
  extends Omit<HTMLAttributes<UndChartElement>, 'type' | 'data' | 'label' | 'description' | 'stacked' | 'noLegend' | 'noGrid' | 'showTable' | 'valueFormat' | 'onUndActiveChange' | 'onUndLegendChange'> {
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
  /** The highlighted data point changed. */
  onUndActiveChange?: (event: UndEvent<CustomEvent<{ series: number; index: number } | null>, UndChartElement>) => void;
  /** A legend button showed or hid a series (or slice). */
  onUndLegendChange?: (event: UndEvent<CustomEvent<{ hidden: number[] }>, UndChartElement>) => void;
  ref?: Ref<UndChartElement>;
}

/** An accessible SVG chart (line, area, bar, pie, donut, sparkline). */
export function UndChart(props: UndChartProps): ReactElement {
  const { onUndActiveChange, onUndLegendChange, ...rest } = props;
  return createElement('und-chart', {
    ...rest,
    'onund-active-change': onUndActiveChange,
    'onund-legend-change': onUndLegendChange,
  });
}
