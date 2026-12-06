/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const root = document.querySelector('.tpl-table');
if (root) {
  const $ = (s) => root.querySelector(s);
  const PAGE = 8;
  const TONE = { Active: 'success', Invited: 'info', Suspended: 'warning' };
  const NAMES = ['Asha Rao', 'Ravi Menon', 'Meera Iyer', 'Dev Malhotra', 'Sana Qureshi', 'Kabir Shah', 'Lakshmi Nair', 'Imran Khan', 'Divya Nair', 'Rohan Joshi', 'Kavya Reddy', 'Arjun Bose', 'Neha Gupta', 'Vikram Singh', 'Pooja Desai', 'Anil Kapoor', 'Tara Pillai', 'Farhan Sheikh', 'Isha Verma', 'Harsh Vora', 'Mitali Das', 'Sagar Patil', 'Zoya Ansari', 'Nikhil Rao'];
  const ROLES = ['Owner', 'Admin', 'Editor', 'Viewer'];
  const STATUS = ['Active', 'Active', 'Active', 'Invited', 'Suspended'];
  const WHEN = ['2 minutes ago', 'Today', 'Yesterday', '3 days ago', 'Last week', 'Never'];
  const members = NAMES.map((name, i) => ({ id: i + 1, name, email: name.toLowerCase().replace(' ', '.') + '@kaveri.example', role: i === 0 ? 'Owner' : ROLES[1 + (i % 3)], status: STATUS[i % 5], when: WHEN[i % 6], rank: i }));
  let nextId = members.length + 1;
  let page = 1;
  const body = $('[data-body]');
  const pager = $('und-pagination');
  const toaster = $('und-toaster');
  const toast = (text, undo) => {
    const n = document.createElement('und-toast');
    n.textContent = text;
    if (undo) { const b = document.createElement('und-button'); b.slot = 'action'; b.setAttribute('variant', 'link'); b.textContent = 'Undo'; b.addEventListener('click', () => { undo(); n.remove(); }); n.append(b); }
    toaster.append(n);
  };
  const el = (tag, attrs = {}, ...kids) => { const n = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v === true ? '' : v); n.append(...kids); return n; };
  const rowFor = (m) => {
    const tr = el('tr', { 'data-id': m.id });
    const who = el('div', { class: 'tpl-table__who' }, el('und-avatar', { name: m.name, size: 'sm' }), el('div', {}, m.name, el('small', {}, m.email)));
    const menu = el('und-more-menu', { 'trigger-label': `Actions for ${m.name}` }, el('und-menu-item', { value: 'view' }, 'View profile'), el('und-menu-item', { value: 'role' }, 'Change role'), el('und-menu-separator'), el('und-menu-item', { value: 'remove' }, 'Remove'));
    const status = el('td', { 'data-sort-value': m.status }, el('und-badge', { size: 'sm', variant: 'soft', tone: TONE[m.status] }, m.status));
    tr.append(
      el('td', {}, el('input', { type: 'checkbox', 'data-select-row': true, value: m.id, 'aria-label': `Select ${m.name}` })),
      el('th', { scope: 'row', 'data-sort-value': m.name }, who), el('td', {}, m.role), status,
      el('td', { 'data-sort-value': String(m.rank) }, m.when), el('td', {}, menu));
    return tr;
  };
  const rows = new Map();
  const sync = () => {
    for (const m of members) if (!rows.has(m.id)) { const r = rowFor(m); rows.set(m.id, r); body.append(r); }
    for (const [id, r] of rows) if (!members.some((m) => m.id === id)) { r.remove(); rows.delete(id); }
  };
  const visible = () => {
    const q = (($('[data-search]').value) ?? '').trim().toLowerCase();
    const role = $('[data-role]').value; const st = $('[data-status]').value;
    return members.filter((m) => (!q || m.name.toLowerCase().includes(q) || m.email.includes(q)) && (!role || m.role === role) && (!st || m.status === st));
  };
  const render = () => {
    sync();
    const list = visible();
    const pages = Math.max(1, Math.ceil(list.length / PAGE));
    page = Math.min(page, pages);
    const ids = new Set(list.slice((page - 1) * PAGE, page * PAGE).map((m) => m.id));
    for (const [id, r] of rows) { const on = ids.has(id); r.toggleAttribute('data-hidden', !on); const cb = r.querySelector('input'); if (!on && cb.checked) { cb.checked = false; cb.dispatchEvent(new Event('change', { bubbles: true })); } }
    pager.setAttribute('total', String(pages)); pager.page = page; pager.hidden = pages === 1;
    $('[data-empty]').hidden = list.length > 0; $('und-table').hidden = list.length === 0;
    $('[data-range]').textContent = list.length ? `Showing ${(page - 1) * PAGE + 1} to ${Math.min(page * PAGE, list.length)} of ${list.length}` : '';
    $('[data-count]').textContent = `${members.length} members, ${members.filter((m) => m.status === 'Active').length} active`;
  };
  for (const s of ['[data-search]']) $(s).addEventListener('input', () => { page = 1; render(); });
  for (const s of ['[data-role]', '[data-status]']) $(s).addEventListener('change', () => { page = 1; render(); });
  pager.addEventListener('und-page-change', (e) => { e.preventDefault(); page = e.detail.page; render(); });
  $('[data-clear]').addEventListener('click', () => { $('[data-search]').value = ''; $('[data-role]').value = ''; $('[data-status]').value = ''; page = 1; render(); });

  const selected = () => [...body.querySelectorAll('input[data-select-row]:checked')].map((c) => Number(c.value));
  root.addEventListener('click', (e) => {
    const b = e.target.closest('[data-bulk]');
    if (!b) return;
    const ids = selected();
    if (b.dataset.bulk === 'remove') {
      const removed = members.filter((m) => ids.includes(m.id) && m.role !== 'Owner');
      if (!removed.length) { toast('The owner cannot be removed.'); return; }
      for (const m of removed) members.splice(members.indexOf(m), 1);
      render(); toast(`${removed.length} removed`, () => { members.push(...removed); members.sort((a, c) => a.rank - c.rank); render(); });
    } else {
      for (const m of members) if (ids.includes(m.id) && m.role !== 'Owner') { m.role = 'Viewer'; rows.get(m.id)?.remove(); rows.delete(m.id); }
      render(); toast('Roles updated');
    }
  });
  body.addEventListener('und-select', (e) => {
    const id = Number(e.target.closest('tr').dataset.id); const m = members.find((x) => x.id === id);
    if (!m) return;
    if (e.detail.value === 'remove') { if (m.role === 'Owner') { toast('The owner cannot be removed.'); return; } members.splice(members.indexOf(m), 1); render(); toast(`${m.name} removed`, () => { members.push(m); members.sort((a, c) => a.rank - c.rank); render(); }); }
    else if (e.detail.value === 'role') { m.role = m.role === 'Viewer' ? 'Editor' : 'Viewer'; rows.get(id).remove(); rows.delete(id); render(); toast(`${m.name} is now ${m.role}`); }
    else toast(`Profile of ${m.name} would open here.`);
  });

  const dialog = $('[data-dialog]');
  const f = (n) => dialog.querySelector(`[data-f="${n}"]`);
  $('[data-invite]').addEventListener('click', () => { for (const n of ['name', 'email']) { f(n).value = ''; f(n).error = ''; } dialog.open = true; });
  $('[data-cancel]').addEventListener('click', () => { dialog.open = false; });
  $('[data-send]').addEventListener('click', () => {
    const name = f('name').value.trim(); const email = f('email').value.trim();
    f('name').error = name ? '' : 'Enter a name';
    f('email').error = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? (members.some((m) => m.email === email) ? 'That person is already a member' : '') : 'Enter a valid email address';
    if (f('name').error || f('email').error) return;
    members.unshift({ id: nextId++, name, email, role: f('role').value, status: 'Invited', when: 'Never', rank: -nextId });
    dialog.open = false; page = 1; render();
    body.prepend(rows.get(nextId - 1));
    toast(`Invite sent to ${email}`);
  });
  render();
}
