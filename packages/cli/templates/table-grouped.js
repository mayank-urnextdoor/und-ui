/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const root = document.querySelector('.tpl-table-grouped');
if (root) {
  const rows = [...root.querySelectorAll('[data-row]')];
  const search = root.querySelector('[data-search]');
  search.addEventListener('input', () => {
    const query = (search.value ?? '').trim().toLowerCase();
    for (const row of rows) row.toggleAttribute('data-hidden', !row.dataset.title.toLowerCase().includes(query));
  });
  for (const row of rows) {
    row.querySelector('[data-open]').addEventListener('click', () => {
      root.querySelector('[data-none]').hidden = true;
      root.querySelector('[data-detail]').hidden = false;
      root.querySelector('[data-title]').textContent = row.dataset.title;
      for (const key of ['group', 'who', 'pri']) root.querySelector(`[data-f-${key}]`).textContent = row.dataset[key];
    });
  }
}
