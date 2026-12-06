/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const root = document.querySelector('.tpl-table-tree');
if (root) {
  const rows = [...root.querySelectorAll('[data-body] tr')];
  const byId = new Map(rows.map((row) => [row.id, row]));
  const search = root.querySelector('[data-search]');
  const status = root.querySelector('[data-status]');
  search.addEventListener('input', () => {
    const query = (search.value ?? '').trim().toLowerCase();
    const keep = new Set();
    for (const row of rows) {
      if (query && row.dataset.name.toLowerCase().includes(query)) {
        let node = row;
        while (node) {
          keep.add(node);
          node = byId.get(node.dataset.parent);
        }
      }
    }
    for (const row of rows) row.toggleAttribute('data-hidden', Boolean(query) && !keep.has(row));
    // Open every branch that holds a match so the match is visible.
    if (query) {
      for (const row of keep) {
        const toggle = row.querySelector('[data-expand]');
        if (toggle && toggle.getAttribute('aria-expanded') === 'false') toggle.click();
      }
    }
    status.textContent = query ? `${keep.size} rows on matching branches` : '';
  });
  for (const row of rows) {
    row.querySelector('[data-open]').addEventListener('click', () => {
      root.querySelector('[data-title]').textContent = row.dataset.name;
      for (const key of ['kind', 'who', 'msg']) root.querySelector(`[data-f-${key}]`).textContent = row.dataset[key];
    });
  }
}
