/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const root = document.querySelector('.tpl-table-page');
if (root) {
  const money = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
  const rows = [...root.querySelectorAll('[data-body] tr')];
  const search = root.querySelector('[data-search]');
  const scope = root.querySelector('[data-scope]');
  const status = root.querySelector('select[data-status]');
  const apply = () => {
    const query = (search.value ?? '').trim().toLowerCase();
    let total = 0;
    let shown = 0;
    for (const row of rows) {
      const match =
        row.textContent.toLowerCase().includes(query) &&
        (scope.value === 'all' || row.dataset.status !== 'Paid') &&
        (!status.value || row.dataset.status === status.value);
      row.toggleAttribute('data-hidden', !match);
      if (match) {
        shown += 1;
        total += Number(row.dataset.amount);
      }
    }
    root.querySelector('[data-count]').textContent = `${shown} ${shown === 1 ? 'invoice' : 'invoices'}`;
    root.querySelector('[data-total]').textContent = money.format(total);
    root.querySelector('[data-partial]').hidden = shown === rows.length;
  };
  search.addEventListener('input', apply);
  scope.addEventListener('change', apply);
  status.addEventListener('change', apply);
}
