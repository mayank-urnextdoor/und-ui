/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const root = document.querySelector('.tpl-table-filter');
if (root) {
  const money = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
  const body = root.querySelector('[data-body]');
  const rows = [...body.querySelectorAll('tr')];
  const originalOrder = [...rows];
  const search = root.querySelector('[data-query]');
  const views = root.querySelector('[data-views]');
  const table = root.querySelector('und-table');
  const TODAY = '2026-12-06';
  const ME = 'Asha Rao';
  const label = (value) => value.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase());
  const labelOf = (key, value) => (key === 'status' || key === 'priority' ? label(value) : value);
  const enumOf = (key) => [...new Set(rows.map((r) => r.dataset[key]))].map((v) => ({ value: v, label: labelOf(key, v) }));
  search.fields = [
    { key: 'summary', label: 'Job', type: 'text', aliases: ['title'] },
    { key: 'customer', label: 'Customer', type: 'enum', values: enumOf('customer'), group: 'People' },
    { key: 'technician', label: 'Technician', type: 'enum', values: enumOf('technician'), group: 'People' },
    { key: 'status', label: 'Status', type: 'enum', values: enumOf('status'), group: 'Work' },
    { key: 'priority', label: 'Priority', type: 'enum', values: enumOf('priority'), group: 'Work' },
    { key: 'quoted', label: 'Quote (INR)', type: 'number', group: 'Work' },
    { key: 'scheduled', label: 'Scheduled', type: 'date', group: 'Work' },
  ];
  const test = (a, op, b, numeric) => {
    const x = numeric ? Number(a) : String(a).toLowerCase();
    const y = numeric ? Number(b) : String(b).toLowerCase();
    if (op === 'is') return x === y;
    if (op === 'is-not') return x !== y;
    if (op === 'contains') return String(x).includes(String(y));
    if (op === 'gt') return x > y;
    if (op === 'gte') return x >= y;
    if (op === 'lt') return x < y;
    if (op === 'lte') return x <= y;
    return true;
  };
  let revealed = false;
  const apply = () => {
    const filters = search.filters ?? [];
    const view = views.value;
    let matched = 0;
    let shown = 0;
    for (const row of rows) {
      const d = row.dataset;
      const byView =
        view === 'all' ||
        (view === 'upcoming' && d.status === 'scheduled') ||
        (view === 'overdue' && d.status === 'overdue') ||
        (view === 'mine' && d.technician === ME);
      const byFilters = filters.every((f) => {
        const key = f.field === '' ? 'summary' : f.field;
        return test(d[key], f.operator, f.value, key === 'quoted');
      });
      const ok = byView && byFilters;
      row.toggleAttribute('data-hidden', !ok);
      if (ok) {
        matched += 1;
        if (revealed || !row.hasAttribute('data-later')) shown += 1;
      }
    }
    root.querySelector('[data-count]').textContent = `${matched} ${matched === 1 ? 'job' : 'jobs'}`;
    root.querySelector('[data-shown]').textContent = `Showing ${shown} of ${matched} jobs`;
    root.querySelector('[data-more]').hidden = revealed || shown >= matched;
    root.querySelector('[data-empty]').hidden = matched !== 0;
    table.hidden = matched === 0;
  };
  search.addEventListener('change', apply);
  views.addEventListener('change', apply);
  root.querySelector('[data-more]').addEventListener('click', () => {
    revealed = true;
    for (const row of rows) row.toggleAttribute('data-revealed', true);
    apply();
  });
  root.querySelector('[data-density]').addEventListener('change', (e) => {
    table.density = e.currentTarget.value;
  });
  root.querySelector('[data-columns]').addEventListener('und-select', (e) => {
    const { value, checked } = e.detail;
    for (const cell of root.querySelectorAll(`[data-col="${value}"]`)) cell.toggleAttribute('data-col-hidden', !checked);
  });
  const group = root.querySelector('[data-group] select');
  group.addEventListener('change', () => {
    for (const g of body.querySelectorAll('tr[data-group-row]')) g.remove();
    const key = group.value;
    const ordered = key ? [...originalOrder].sort((a, b) => a.dataset[key].localeCompare(b.dataset[key])) : originalOrder;
    let last = null;
    for (const row of ordered) {
      if (key && row.dataset[key] !== last) {
        last = row.dataset[key];
        const tr = document.createElement('tr');
        tr.setAttribute('data-group-row', '');
        const th = document.createElement('th');
        th.colSpan = 8;
        th.scope = 'colgroup';
        th.textContent = labelOf(key, last);
        tr.append(th);
        body.append(tr);
      }
      body.append(row);
    }
  });
  for (const row of rows) {
    row.querySelector('[data-open]').addEventListener('click', () => {
      const d = row.dataset;
      root.querySelector('[data-title]').textContent = d.summary;
      const set = (k, v) => {
        root.querySelector(`[data-f-${k}]`).textContent = v;
      };
      set('id', d.id);
      set('customer', d.customer);
      set('technician', d.technician);
      set('status', label(d.status));
      set('priority', label(d.priority));
      set('quoted', money.format(Number(d.quoted)));
      set('scheduled', new Date(`${d.scheduled}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }));
    });
  }
  const toaster = root.querySelector('und-toaster');
  for (const b of root.querySelectorAll('[data-bulk]')) {
    b.addEventListener('click', () => {
      const note = document.createElement('und-toast');
      note.textContent = `Demo: ${b.dataset.bulk} would run on the selected jobs`;
      toaster?.append(note);
    });
  }
  apply();
}
