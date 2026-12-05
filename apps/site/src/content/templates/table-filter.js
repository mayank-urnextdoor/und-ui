/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const root = document.querySelector('.tpl-table-filter');
if (root) {
  const rows = [...root.querySelectorAll('[data-body] tr')];
  const query = root.querySelector('[data-query]');
  const views = root.querySelector('[data-views]');
  const KEYS = { status: 'status', owner: 'owner', priority: 'pri' };
  const apply = () => {
    const words = (query.value ?? '').toLowerCase().split(/\s+/).filter(Boolean);
    const filters = [];
    const text = [];
    for (const word of words) {
      const [key, value] = word.split(':');
      if (value !== undefined && KEYS[key]) filters.push([KEYS[key], value]);
      else text.push(word);
    }
    let shown = 0;
    for (const row of rows) {
      const match =
        filters.every(([key, value]) => row.dataset[key].toLowerCase().includes(value)) &&
        text.every((word) => row.textContent.toLowerCase().includes(word));
      row.toggleAttribute('data-hidden', !match);
      if (match) shown += 1;
    }
    root.querySelector('[data-count]').textContent = `${shown} ${shown === 1 ? 'ticket' : 'tickets'}`;
  };
  query.addEventListener('input', apply);
  views.addEventListener('change', () => {
    query.value = views.value === 'all' ? '' : views.value;
    apply();
  });
  for (const row of rows) {
    row.querySelector('[data-open]').addEventListener('click', () => {
      root.querySelector('[data-title]').textContent = `${row.dataset.id} ${row.dataset.title}`;
      for (const key of ['status', 'owner', 'pri']) root.querySelector(`[data-f-${key}]`).textContent = row.dataset[key];
    });
  }
}
