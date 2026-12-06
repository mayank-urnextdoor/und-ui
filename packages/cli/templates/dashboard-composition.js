/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const FORMATS = {
  inr: { style: 'currency', currency: 'INR', notation: 'compact', maximumFractionDigits: 1 },
  pct: { style: 'unit', unit: 'percent', maximumFractionDigits: 1 },
  int: { maximumFractionDigits: 0 },
  ms: { maximumFractionDigits: 0 },
};
const root = document.querySelector('.tpl-dashboard-composition');
if (root) {
  for (const c of root.querySelectorAll('und-chart[data-format]')) c.valueFormat = FORMATS[c.dataset.format];
  const chart = root.querySelector('[data-main]');
  const base = structuredClone(chart.data);
  const SIZE = { '1m': 6, '1y': 12, '5y': 60 };
  const range = root.querySelector('[data-range]');
  range?.addEventListener('change', () => {
    const n = SIZE[range.value] ?? 60;
    chart.data = { labels: base.labels.slice(-n), series: base.series.map((s) => ({ ...s, data: s.data.slice(-n) })) };
  });
}
