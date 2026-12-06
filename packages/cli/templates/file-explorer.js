/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const root = document.querySelector('.tpl-file-explorer');
if (root) {
  const $ = (s) => root.querySelector(s);
  // [name, kind, sizeKb, modified (days ago), tags, children?]
  const TREE = ['Kaveri drive', 'folder', 0, 1, [], [
    ['Invoices', 'folder', 0, 2, ['Finance'], [
      ['INV-2043.pdf', 'pdf', 212, 2, ['Finance'], null], ['INV-2042.pdf', 'pdf', 198, 9, ['Finance'], null], ['GST-return-nov.xlsx', 'sheet', 640, 6, ['Finance', 'Tax'], null],
    ]],
    ['Photos', 'folder', 0, 5, ['Marketing'], [
      ['festival-hero.jpg', 'image', 2400, 5, ['Marketing'], null], ['store-front.jpg', 'image', 1800, 12, ['Marketing'], null], ['logo.svg', 'image', 18, 40, ['Brand'], null],
      ['Behind the scenes', 'folder', 0, 20, ['Marketing'], [['loom-closeup.jpg', 'image', 3100, 20, ['Marketing'], null], ['packing.jpg', 'image', 2700, 21, ['Marketing'], null]]],
    ]],
    ['Contracts', 'folder', 0, 30, ['Legal'], [['supplier-agreement.docx', 'doc', 88, 30, ['Legal'], null], ['lease-marine-drive.pdf', 'pdf', 1200, 90, ['Legal'], null]]],
    ['Price list 2027.xlsx', 'sheet', 420, 1, ['Finance'], null],
    ['Launch plan.docx', 'doc', 56, 3, ['Marketing'], null],
    ['Notes.txt', 'doc', 2, 14, [], null],
  ]];
  const ICON = { folder: 'folder', pdf: 'file-text', doc: 'file-text', sheet: 'file-text', image: 'image' };
  const KIND = { folder: 'Folder', pdf: 'PDF document', doc: 'Document', sheet: 'Spreadsheet', image: 'Image' };
  const node = (t, parent) => { const [name, kind, size, mod, tags, kids] = t; const n = { name, kind, size, mod, tags, parent, kids: null }; if (kids) n.kids = kids.map((k) => node(k, n)); return n; };
  const top = node(TREE, null);
  const size = (n) => (n.kind === 'folder' ? `${n.kids.length} items` : n.size >= 1024 ? `${(n.size / 1024).toFixed(1)} MB` : `${n.size} KB`);
  const when = (d) => (d <= 1 ? 'Today' : d < 30 ? `${d} days ago` : `${Math.round(d / 30)} months ago`);
  const el = (tag, attrs = {}, ...kids) => { const n = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v === true ? '' : v); n.append(...kids); return n; };
  const toast = (t) => $('und-toaster').append(el('und-toast', {}, t));
  let here = top; let selected = null; let sort = 'name'; let activeTag = '';
  const back = []; const fwd = [];
  const tagSet = [...new Set(['Finance', 'Marketing', 'Legal', 'Tax', 'Brand'])];

  const items = () => {
    const q = ($('[data-search]').value ?? '').trim().toLowerCase();
    const list = here.kids.filter((n) => (!q || n.name.toLowerCase().includes(q)) && (!activeTag || n.tags.includes(activeTag)));
    const cmp = { name: (a, b) => a.name.localeCompare(b.name), kind: (a, b) => KIND[a.kind].localeCompare(KIND[b.kind]) || a.name.localeCompare(b.name), modified: (a, b) => a.mod - b.mod, size: (a, b) => b.size - a.size }[sort];
    return list.sort((a, b) => (a.kind === 'folder') - (b.kind === 'folder') ? (a.kind === 'folder' ? -1 : 1) : cmp(a, b));
  };
  const pathOf = (n) => { const p = []; for (let c = n; c; c = c.parent) p.unshift(c); return p; };
  const go = (n, record = true) => { if (record && n !== here) { back.push(here); fwd.length = 0; } here = n; selected = null; render(); };
  const select = (n) => {
    selected = n;
    const mode = $('[data-view]').value || 'list';
    if (mode === 'list' || mode === 'grid') {
      for (const m of root.querySelectorAll('[data-main] [data-node]')) { const on = byId(m.dataset.node) === n; const host = m.closest('tr, li') ?? m; const t = m.localName === 'tr' ? m : m.localName === 'button' && m.classList.contains('tpl-file-explorer__tile') ? m : m.closest('tr'); if (t) { if (on) t.setAttribute('aria-selected', 'true'); else t.removeAttribute('aria-selected'); } void host; }
      info();
    } else render();
  };

  const cell = (n) => el('button', { type: 'button', class: 'tpl-file-explorer__name', 'data-node': idOf(n) }, el('und-icon', { name: ICON[n.kind], size: 'sm' }), n.name);
  const ids = new Map(); let counter = 0;
  const idOf = (n) => { if (!ids.has(n)) ids.set(n, `n${++counter}`); return ids.get(n); };
  const byId = (id) => [...ids].find(([, v]) => v === id)?.[0];

  const listView = (list) => {
    const body = el('tbody');
    const group = $('[data-group]').checked;
    let last = '';
    for (const n of list) {
      if (group && KIND[n.kind] !== last) { last = KIND[n.kind]; body.append(el('tr', { 'data-group': true }, el('th', { scope: 'colgroup', colspan: '4' }, last))); }
      const tr = el('tr', { 'data-node': idOf(n) }, el('th', { scope: 'row' }, cell(n)), el('td', {}, KIND[n.kind]), el('td', {}, when(n.mod)), el('td', {}, size(n)));
      if (n === selected) tr.setAttribute('aria-selected', 'true');
      body.append(tr);
    }
    return el('und-table', { label: 'Files' }, el('table', {}, el('thead', {}, el('tr', {}, el('th', { scope: 'col' }, 'Name'), el('th', { scope: 'col' }, 'Kind'), el('th', { scope: 'col' }, 'Modified'), el('th', { scope: 'col' }, 'Size'))), body));
  };
  const gridView = (list) => el('ul', { class: 'tpl-file-explorer__grid' }, ...list.map((n) => { const b = el('button', { type: 'button', class: 'tpl-file-explorer__tile', 'data-node': idOf(n) }, el('und-icon', { name: ICON[n.kind] }), n.name); if (n === selected) b.setAttribute('aria-selected', 'true'); return el('li', {}, b); }));
  const columnView = () => {
    const wrap = el('div', { class: 'tpl-file-explorer__cols' });
    const chain = pathOf(selected && selected.kind === 'folder' ? selected : selected ? selected.parent : here);
    for (const folder of chain) {
      const ul = el('ul', { class: 'tpl-file-explorer__col' });
      for (const n of [...folder.kids].sort((a, b) => a.name.localeCompare(b.name))) { const b = el('button', { type: 'button', class: 'tpl-file-explorer__item', 'data-node': idOf(n) }, el('und-icon', { name: ICON[n.kind], size: 'sm' }), n.name); if (n === selected || chain.includes(n)) b.setAttribute('aria-selected', 'true'); ul.append(el('li', {}, b)); }
      wrap.append(ul);
    }
    return wrap;
  };
  const galleryView = (list) => {
    const cur = selected && list.includes(selected) ? selected : list[0];
    const stage = el('div', { class: 'tpl-file-explorer__stage' }, el('und-icon', { name: cur ? ICON[cur.kind] : 'folder' }), el('strong', {}, cur ? cur.name : 'Empty folder'), el('span', {}, cur ? `${KIND[cur.kind]}, ${size(cur)}` : ''));
    return el('div', { class: 'tpl-file-explorer__gallery' }, stage, gridView(list));
  };

  const render = () => {
    const list = items();
    const mode = $('[data-view]').value || 'list';
    const main = $('[data-main]');
    main.replaceChildren(!list.length && mode !== 'column' ? el('und-empty-state', { heading: 'Nothing here' }, 'No files match the search or tag.') : mode === 'list' ? listView(list) : mode === 'grid' ? gridView(list) : mode === 'column' ? columnView() : galleryView(list));
    const crumbs = $('[data-crumbs]');
    crumbs.replaceChildren(...pathOf(here).map((p, i, a) => (i === a.length - 1 ? el('und-breadcrumb-item', { current: true }, p.name) : el('und-breadcrumb-item', { href: '#', 'data-crumb': idOf(p) }, p.name))));
    $('[data-back]').toggleAttribute('data-off', back.length === 0); $('[data-forward]').toggleAttribute('data-off', fwd.length === 0);
    info();
  };
  const info = () => {
    const n = selected;
    $('[data-title]').textContent = n ? n.name : 'Information';
    $('[data-info]').hidden = Boolean(n); $('[data-meta]').hidden = !n; $('[data-actions]').hidden = !n;
    if (n) { $('[data-f=kind]').textContent = KIND[n.kind]; $('[data-f=size]').textContent = size(n); $('[data-f=modified]').textContent = when(n.mod); $('[data-f=created]').textContent = when(n.mod + 30); $('[data-f=tags]').textContent = n.tags.join(', ') || 'None'; }
  };
  const tagBox = $('[data-tags]');
  const renderTags = () => { tagBox.replaceChildren(...tagSet.map((t) => el('und-button', { variant: t === activeTag ? 'soft' : 'ghost', tone: 'neutral', size: 'sm', 'aria-pressed': String(t === activeTag), 'data-tag': t }, t))); };
  renderTags();
  tagBox.addEventListener('click', (e) => { const b = e.target.closest('[data-tag]'); if (!b) return; activeTag = activeTag === b.dataset.tag ? '' : b.dataset.tag; renderTags(); render(); });
  $('[data-main]').addEventListener('click', (e) => { const t = e.target.closest('[data-node]'); if (t) select(byId(t.dataset.node)); });
  $('[data-main]').addEventListener('dblclick', (e) => { const t = e.target.closest('[data-node]'); const n = t && byId(t.dataset.node); if (n?.kind === 'folder') go(n); });
  $('[data-main]').addEventListener('keydown', (e) => { if (e.key === 'Enter') { const t = e.target.closest('[data-node]'); const n = t && byId(t.dataset.node); if (n?.kind === 'folder') { e.preventDefault(); go(n); } } });
  $('[data-open]').addEventListener('click', () => { if (selected?.kind === 'folder') go(selected); else toast(`${selected.name} would open in its app.`); });
  $('[data-share]').addEventListener('click', () => toast(`A link to ${selected.name} was copied.`));
  $('[data-crumbs]').addEventListener('click', (e) => { const c = e.target.closest('[data-crumb]'); if (c) { e.preventDefault(); go(byId(c.dataset.crumb)); } });
  $('[data-back]').addEventListener('click', () => { if (back.length) { fwd.push(here); go(back.pop(), false); } });
  $('[data-forward]').addEventListener('click', () => { if (fwd.length) { back.push(here); go(fwd.pop(), false); } });
  $('[data-search]').addEventListener('input', render);
  $('[data-view]').addEventListener('change', render);
  $('[data-group]').addEventListener('change', render);
  $('und-menu').addEventListener('und-select', (e) => { sort = e.detail.value; $('[data-sort-label]').textContent = `Sort: ${e.target.textContent.trim()}`; render(); });
  render();
}
