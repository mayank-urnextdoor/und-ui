/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const FORMATS = {
  inr: { style: 'currency', currency: 'INR', notation: 'compact', maximumFractionDigits: 1 },
  pct: { style: 'unit', unit: 'percent', maximumFractionDigits: 1 },
  int: { maximumFractionDigits: 0 },
  ms: { maximumFractionDigits: 0 },
};
const root = document.querySelector('.tpl-dashboard-scorecard');
if (root) {
  for (const c of root.querySelectorAll('und-chart[data-format]')) c.valueFormat = FORMATS[c.dataset.format];
  const PERIODS = {"kpis": {"revenue": {"value": ["₹4.82 Cr", "₹19.4 Cr", "₹57.9 Cr"], "delta": ["+2.4%", "+6.1%", "+14.3%"]}, "arr": {"value": ["₹61.2 Cr", "₹61.9 Cr", "₹64.8 Cr"], "delta": ["+0.8%", "+3.4%", "+11.2%"]}, "nrr": {"value": ["113%", "112%", "114%"], "delta": ["-0.2 pt", "-0.8 pt", "+1.1 pt"]}, "churn": {"value": ["1.9%", "1.8%", "1.6%"], "delta": ["+0.4 pt", "+0.2 pt", "-0.7 pt"]}, "cac": {"value": ["14.2 mo", "13.9 mo", "13.1 mo"], "delta": ["0.0", "-0.3 mo", "-3.4%"]}, "nps": {"value": ["46", "48", "52"], "delta": ["+1", "+3", "+6"]}}, "summary": [["Net revenue up 2.4% week-over-week, led by the Pune and Indore school accounts.", "Gross churn ticked up 0.4 points after two small renewals lapsed.", "CAC payback is holding at 14.2 months."], ["Revenue accelerating: +6.1% month-over-month on three new enterprise deals.", "NRR dipped 0.8 points to 112% as seat reductions outpaced upsells.", "CAC payback improved by 0.3 months on cheaper partner leads."], ["Strong quarter: revenue +14.3%, ARR +11.2%.", "Churn down 0.7 points quarter-over-quarter after the onboarding revamp.", "Gross margin is 75.4%, short of the 78% goal."]]};
  const ctl = root.querySelector('[data-period]');
  const list = root.querySelector('[data-summary-list]');
  ctl.addEventListener('change', () => {
    const i = Number(ctl.value);
    for (const [key, d] of Object.entries(PERIODS.kpis)) {
      root.querySelector(`[data-value="${key}"]`).textContent = d.value[i];
      root.querySelector(`[data-delta="${key}"]`).textContent = d.delta[i];
    }
    PERIODS.summary[i].forEach((text, n) => {
      list.children[n].textContent = text;
    });
  });
}
