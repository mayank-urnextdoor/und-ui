/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const FORMATS = {
  inr: { style: 'currency', currency: 'INR', notation: 'compact', maximumFractionDigits: 1 },
  pct: { style: 'unit', unit: 'percent', maximumFractionDigits: 1 },
  int: { maximumFractionDigits: 0 },
  ms: { maximumFractionDigits: 0 },
};
const root = document.querySelector('.tpl-dashboard-comparison');
if (root) {
  for (const c of root.querySelectorAll('und-chart[data-format]')) c.valueFormat = FORMATS[c.dataset.format];
  const main = root.querySelector('[data-main]');
  const title = root.querySelector('[data-title]');
  const picks = [...root.querySelectorAll('[data-metric]')];
  for (const pick of picks) {
    pick.addEventListener('click', () => {
      for (const p of picks) p.setAttribute('aria-pressed', String(p === pick));
      const labels = main.data.labels;
      main.valueFormat = FORMATS[pick.dataset.fmt];
      main.label = `${pick.dataset.metric}, this period against the previous one`;
      main.data = {
        labels,
        series: [
          { name: 'This period', data: JSON.parse(pick.dataset.cur) },
          { name: 'Previous period', data: JSON.parse(pick.dataset.prev) },
        ],
      };
      title.textContent = pick.dataset.metric;
    });
  }
}
