// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/charts custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/charts/chart.js';
import type { UndChart as UndChartElement } from '@und-ui/charts';

/** An accessible SVG chart (line, area, bar, pie, donut, sparkline). */
@Component({
  selector: 'und-chart',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndChart {
  readonly #el: UndChartElement = inject<ElementRef<UndChartElement>>(ElementRef).nativeElement;

  /** Chart type. */
  @Input()
  set type(value: UndChartElement['type']) {
    this.#el.type = value;
  }
  get type(): UndChartElement['type'] {
    return this.#el.type;
  }

  /** The data. As an attribute, JSON: `{"labels": [...], "series": [{"name": "...", "data": [...]}]}`. */
  @Input()
  set data(value: UndChartElement['data']) {
    this.#el.data = value;
  }
  get data(): UndChartElement['data'] {
    return this.#el.data;
  }

  /** Accessible name of the chart (and caption of its data table). */
  @Input()
  set label(value: UndChartElement['label']) {
    this.#el.label = value;
  }
  get label(): UndChartElement['label'] {
    return this.#el.label;
  }

  /** A longer description, announced with the chart. */
  @Input()
  set description(value: UndChartElement['description']) {
    this.#el.description = value;
  }
  get description(): UndChartElement['description'] {
    return this.#el.description;
  }

  /** Stacks the series (bar and area). */
  @Input({ transform: booleanAttribute })
  set stacked(value: boolean) {
    this.#el.stacked = value;
  }
  get stacked(): UndChartElement['stacked'] {
    return this.#el.stacked;
  }

  /** Hides the legend. */
  @Input({ transform: booleanAttribute })
  set noLegend(value: boolean) {
    this.#el.noLegend = value;
  }
  get noLegend(): UndChartElement['noLegend'] {
    return this.#el.noLegend;
  }

  /** Hides the grid lines. */
  @Input({ transform: booleanAttribute })
  set noGrid(value: boolean) {
    this.#el.noGrid = value;
  }
  get noGrid(): UndChartElement['noGrid'] {
    return this.#el.noGrid;
  }

  /** Shows the data table under the chart (it is always available to assistive technology). */
  @Input({ transform: booleanAttribute })
  set showTable(value: boolean) {
    this.#el.showTable = value;
  }
  get showTable(): UndChartElement['showTable'] {
    return this.#el.showTable;
  }

  /** `Intl.NumberFormat` options for values (for example `{ style: 'currency', currency: 'INR' }`). */
  @Input()
  set valueFormat(value: UndChartElement['valueFormat']) {
    this.#el.valueFormat = value;
  }
  get valueFormat(): UndChartElement['valueFormat'] {
    return this.#el.valueFormat;
  }

  /** The highlighted data point changed. */
  @Output() readonly undActiveChange = new EventEmitter<CustomEvent<{ series: number; index: number } | null>>();
  /** A legend button showed or hid a series (or slice). */
  @Output() readonly undLegendChange = new EventEmitter<CustomEvent<{ hidden: number[] }>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-active-change', (event) =>
      zone.run(() => this.undActiveChange.emit(event as CustomEvent<{ series: number; index: number } | null>)),
    );
    this.#el.addEventListener('und-legend-change', (event) =>
      zone.run(() => this.undLegendChange.emit(event as CustomEvent<{ hidden: number[] }>)),
    );
  }
}
