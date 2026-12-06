/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const FORMATS = {
  inr: { style: 'currency', currency: 'INR', notation: 'compact', maximumFractionDigits: 1 },
  pct: { style: 'unit', unit: 'percent', maximumFractionDigits: 1 },
  int: { maximumFractionDigits: 0 },
  ms: { maximumFractionDigits: 0 },
};
const root = document.querySelector('.tpl-alert-rail');
if (root) {
  for (const c of root.querySelectorAll('und-chart[data-format]')) c.valueFormat = FORMATS[c.dataset.format];
  const charts = [...root.querySelectorAll('und-chart[data-name]')];
  const base = new Map(charts.map((c) => [c, structuredClone(c.data)]));
  const SIZE = { '1h': 8, '1d': 24, '7d': 48 };
  const FACTOR = { Production: 1, Staging: 0.35, Development: 0.1 };
  const windowCtl = root.querySelector('[data-window]');
  const env = root.querySelector('[data-env] select');
  const apply = () => {
    const n = SIZE[windowCtl.value] ?? 48;
    const k = FACTOR[env.value] ?? 1;
    for (const c of charts) {
      const d = base.get(c);
      c.data = {
        labels: d.labels.slice(-n),
        series: d.series.map((s) => ({ ...s, data: s.data.slice(-n).map((v) => Math.round(v * (c.dataset.name === 'volume' ? k : 1))) })),
      };
    }
  };
  windowCtl.addEventListener('change', apply);
  env.addEventListener('change', apply);
}
