/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const FORMATS = {
  inr: { style: 'currency', currency: 'INR', notation: 'compact', maximumFractionDigits: 1 },
  pct: { style: 'unit', unit: 'percent', maximumFractionDigits: 1 },
  int: { maximumFractionDigits: 0 },
  ms: { maximumFractionDigits: 0 },
};
const root = document.querySelector('.tpl-dashboard');
if (root) {
  for (const c of root.querySelectorAll('und-chart[data-format]')) c.valueFormat = FORMATS[c.dataset.format];
  const stamp = root.querySelector('[data-stamp]');
  root.querySelector('[data-reload]')?.addEventListener('click', () => {
    stamp.textContent = `Updated ${new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}`;
  });
}
