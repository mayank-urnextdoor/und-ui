/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const root = document.querySelector('.tpl-table-collapsible');
if (root) {
  const range = root.querySelector('[data-range]');
  range.addEventListener('change', () => {
    for (const row of root.querySelectorAll('[data-metric]')) {
      row.querySelector('[data-out]').textContent = new Intl.NumberFormat('en-IN').format(Number(row.dataset[`v${range.value}`]));
    }
  });
}
