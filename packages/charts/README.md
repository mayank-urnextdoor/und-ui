# @und-ui/charts

A lightweight, accessible SVG chart for **UND UI**: one web component, `und-chart`, that draws line,
area, bar (grouped or stacked), pie, donut and sparkline charts. No d3, no canvas: about 8 kB gzipped
on top of the shared `@und-ui/core` runtime, and it renders on the server (Declarative Shadow DOM).

```sh
npm install @und-ui/charts @und-ui/tokens
```

```html
<script type="module">
  import '@und-ui/charts/chart.js';
</script>

<und-chart
  type="bar"
  label="Monthly orders"
  data='{"labels":["Jan","Feb","Mar"],"series":[{"name":"Pune","data":[12,18,9]},{"name":"Indore","data":[8,11,14]}]}'
></und-chart>
```

Set `data` as a property from JavaScript (`chart.data = { labels, series }`) or as a JSON attribute.
A `null` value leaves a gap in a line.

| Attribute     | What it does                                                          |
| ------------- | --------------------------------------------------------------------- |
| `type`        | `line` (default), `area`, `bar`, `pie`, `donut`, `sparkline`          |
| `label`       | Accessible name of the chart and caption of its data table            |
| `description` | A longer description announced with the chart                         |
| `stacked`     | Stacks bar and area series (positive and negative values stack apart) |
| `no-legend`   | Hides the legend                                                      |
| `no-grid`     | Hides the grid lines                                                  |
| `show-table`  | Shows the data table (always available to assistive technology)       |

`valueFormat` (property) takes `Intl.NumberFormatOptions` for values in the tooltip, axis and table.

## Accessibility

- Every data point (bar, dot, slice) is focusable with one tab stop: arrow keys move along a series,
  Up/Down switch series (slices in a pie), Home/End jump to the ends, Escape hides the tooltip.
- Each point has a name like `Pune, Feb: 18`; a sparkline is one image with a summary
  (`12 to 22, low 8, high 22`).
- A data table with the same numbers sits behind the chart for screen readers, and shows on screen
  with `show-table`.
- The legend buttons toggle series (`aria-pressed`). Colour is never the only cue: the tooltip and
  table name every series. Animations stop under `prefers-reduced-motion`; forced colours use system
  colours.

## Theming

Series take the categorical `--und-dataviz-1` to `--und-dataviz-8` tokens in order (a ninth series
and later use `--und-dataviz-other`); the colour follows the series, so hiding one never repaints
the others. A series `color` overrides its token. `--und-chart-height`, `--und-sparkline-width` and
`--und-sparkline-height` size the plot.

Built-in strings are English; replace them with `setChartStrings({ category, value, share, empty, summary })`.

The scale helpers (`niceDomain`, `linear`, `band`, `stack`, `arcPath`, `linePath`, `areaPath`) are exported from
`@und-ui/charts/scale.js` for your own SVG.

Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see `THIRD_PARTY_NOTICES.md` in the
repository.

## Licence

MIT

## Framework wrappers

React, Vue and Angular wrappers ship in the framework packages as an optional subpath, so the main
framework entry never loads this package: `@und-ui/react/charts`, `@und-ui/vue/charts`,
`@und-ui/angular/charts`. Svelte and Solid typings: `@und-ui/svelte/charts`, `@und-ui/solid/charts`.
This package is an optional peer dependency of each of them.
