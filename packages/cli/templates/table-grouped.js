/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const root = document.querySelector('.tpl-table-grouped');
if (root) {
  const $ = (s) => root.querySelector(s);
  const ORDER = { status: ['Backlog', 'In progress', 'In review', 'Done'], priority: ['Urgent', 'High', 'Medium', 'Low'], assignee: ['Asha Rao', 'Ravi Menon', 'Meera Iyer', 'Dev Malhotra', 'Unassigned'] };
  const STATUS_TONE = { Backlog: 'neutral', 'In progress': 'info', 'In review': 'warning', Done: 'success' };
  const PRIO_TONE = { Urgent: 'danger', High: 'warning', Medium: 'neutral', Low: 'neutral' };
  const issues = [
    ['Refund webhook retries forever on 5xx', 'In progress', 'Urgent', 'Ravi Menon', '2 hours ago', 'The refund webhook retries without a limit when the gateway returns a server error, so the queue grows overnight.'],
    ['GST invoice shows wrong state code', 'In review', 'High', 'Meera Iyer', '5 hours ago', 'Invoices for Karnataka customers print the Maharashtra code on the second page.'],
    ['Add UPI autopay mandate screen', 'Backlog', 'Medium', 'Unassigned', 'Yesterday', 'Customers asked to set up a recurring mandate from the subscription page.'],
    ['Search is slow for stores with 50k products', 'In progress', 'High', 'Asha Rao', 'Yesterday', 'The product search takes over 3 seconds. We need an index on the name and SKU columns.'],
    ['Dark mode flicker on the order page', 'Backlog', 'Low', 'Dev Malhotra', '2 days ago', 'The page flashes light for a moment before the dark theme loads.'],
    ['Export orders as CSV with Hindi names', 'Done', 'Medium', 'Meera Iyer', '2 days ago', 'Exported CSV files show broken characters for Devanagari names in Excel.'],
    ['Rate limit the coupon API', 'In review', 'High', 'Ravi Menon', '3 days ago', 'Someone is guessing coupon codes. Add a per-IP limit and an alert.'],
    ['Onboarding checklist for new sellers', 'Backlog', 'Medium', 'Asha Rao', '4 days ago', 'A short checklist on the dashboard: bank details, first product, first order.'],
    ['Fix pincode lookup for Ladakh', 'Done', 'Low', 'Dev Malhotra', 'Last week', 'Pincodes starting with 194 were rejected as invalid.'],
    ['Courier pickup slots in the seller app', 'In progress', 'Medium', 'Unassigned', 'Last week', 'Let sellers pick a morning or evening slot for the courier pickup.'],
  ].map(([title, status, priority, assignee, updated, desc], i) => ({ id: i + 1, title, status, priority, assignee, updated, desc }));
  let nextId = issues.length + 1;
  let selected = null;
  const collapsed = new Set();
  const body = $('[data-body]');
  const el = (tag, attrs = {}, ...kids) => { const n = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v === true ? '' : v); n.append(...kids); return n; };
  const toast = (t) => $('und-toaster').append(el('und-toast', {}, t));

  const issueRow = (m) => {
    const open = el('button', { type: 'button', class: 'tpl-table-grouped__open', 'data-open': m.id }, m.title);
    const tr = el('tr', { 'data-id': m.id, 'data-title': m.title.toLowerCase() }, el('td', {}, `ISS-${100 + m.id}`), el('th', { scope: 'row' }, open),
      el('td', {}, el('und-badge', { size: 'sm', variant: 'soft', tone: STATUS_TONE[m.status] }, m.status)), el('td', {}, el('und-badge', { size: 'sm', variant: 'soft', tone: PRIO_TONE[m.priority] }, m.priority)),
      el('td', {}, m.assignee), el('td', {}, m.updated));
    if (selected === m.id) tr.setAttribute('aria-selected', 'true');
    return tr;
  };
  const render = () => {
    const by = $('[data-group]').value;
    const q = ($('[data-search]').value ?? '').trim().toLowerCase();
    const list = issues.filter((m) => !q || m.title.toLowerCase().includes(q) || `iss-${100 + m.id}`.includes(q));
    body.replaceChildren();
    const groups = by === 'none' ? [['All issues', list]] : ORDER[by].map((g) => [g, list.filter((m) => m[by] === g)]).filter(([, l]) => l.length);
    for (const [name, rows] of groups) {
      if (by !== 'none') {
        const btn = el('button', { type: 'button', class: 'tpl-table-grouped__gbtn', 'aria-expanded': String(!collapsed.has(name)), 'data-toggle': name }, el('und-icon', { name: 'chevron-down', size: 'sm' }), `${name} `, el('und-badge', { size: 'sm', variant: 'soft', tone: 'neutral' }, String(rows.length)));
        body.append(el('tr', { 'data-group': true }, el('th', { scope: 'colgroup', colspan: '6' }, btn)));
      }
      if (!collapsed.has(name)) body.append(...rows.map(issueRow));
    }
    $('[data-empty]').hidden = list.length > 0; $('und-table').hidden = list.length === 0;
    $('[data-count]').textContent = `${list.length} of ${issues.length} issues`;
  };
  const openPanel = (id) => {
    selected = id;
    const m = issues.find((x) => x.id === id);
    $('[data-panel]').hidden = false;
    $('[data-title]').textContent = m.title; $('[data-key]').textContent = `ISS-${100 + m.id}`; $('[data-desc]').textContent = m.desc;
    for (const f of root.querySelectorAll('[data-edit]')) f.value = m[f.dataset.edit];
    render();
  };
  root.addEventListener('click', (e) => {
    const t = e.target.closest('[data-toggle]');
    if (t) { const n = t.dataset.toggle; if (collapsed.has(n)) collapsed.delete(n); else collapsed.add(n); render(); return; }
    const o = e.target.closest('[data-open]'); if (o) { openPanel(Number(o.dataset.open)); return; }
    if (e.target.closest('[data-close]')) { selected = null; $('[data-panel]').hidden = true; render(); }
  });
  $('[data-search]').addEventListener('input', render);
  $('[data-group]').addEventListener('change', () => { collapsed.clear(); render(); });
  $('[data-panel]').addEventListener('change', (e) => {
    const f = e.target.closest('[data-edit]'); const m = issues.find((x) => x.id === selected);
    if (!f || !m) return;
    m[f.dataset.edit] = f.value; m.updated = 'Just now'; render(); toast(`${f.dataset.edit} updated`);
  });
  const dialog = $('[data-dialog]');
  const f = (n) => dialog.querySelector(`[data-f="${n}"]`);
  $('[data-create]').addEventListener('click', () => { f('title').value = ''; f('title').error = ''; dialog.open = true; });
  $('[data-cancel]').addEventListener('click', () => { dialog.open = false; });
  $('[data-submit]').addEventListener('click', () => {
    const title = f('title').value.trim();
    if (!title) { f('title').error = 'Enter a title'; return; }
    issues.unshift({ id: nextId++, title, status: 'Backlog', priority: f('priority').value, assignee: f('assignee').value, updated: 'Just now', desc: 'No description yet.' });
    dialog.open = false; render(); toast('Issue created');
  });
  render();
}
