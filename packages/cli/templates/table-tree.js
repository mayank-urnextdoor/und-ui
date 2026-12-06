/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const root = document.querySelector('.tpl-table-tree');
if (root) {
  const $ = (s) => root.querySelector(s);
  // [name, size, message, author, when, children?]
  const TREE = [
    ['src', '', 'Refactor build scripts', 'Asha Rao', '2 days ago', [
      ['core', '', 'Round GST to the nearest paisa', 'Ravi Menon', '3 days ago', [
        ['ledger.ts', '8.2 KB', 'Round GST to the nearest paisa', 'Ravi Menon', '3 days ago'],
        ['entry.ts', '3.1 KB', 'Reject unbalanced entries', 'Meera Iyer', '5 days ago'],
        ['money.ts', '2.4 KB', 'Store amounts as integer paise', 'Ravi Menon', '1 week ago'],
      ]],
      ['tax', '', 'Add TDS section 194C', 'Sana Qureshi', '4 days ago', [
        ['gst.ts', '5.6 KB', 'Add reverse charge', 'Sana Qureshi', '6 days ago'],
        ['tds.ts', '4.3 KB', 'Add TDS section 194C', 'Sana Qureshi', '4 days ago'],
      ]],
      ['index.ts', '0.4 KB', 'Export tax helpers', 'Asha Rao', '2 days ago'],
    ]],
    ['test', '', 'Cover rounding edge cases', 'Meera Iyer', '3 days ago', [
      ['ledger.test.ts', '6.8 KB', 'Cover rounding edge cases', 'Meera Iyer', '3 days ago'],
      ['gst.test.ts', '4.9 KB', 'Add reverse charge cases', 'Sana Qureshi', '6 days ago'],
    ]],
    ['docs', '', 'Update install guide', 'Sana Qureshi', '1 week ago', [
      ['install.md', '1.9 KB', 'Update install guide', 'Sana Qureshi', '1 week ago'],
      ['gst-rates.md', '3.2 KB', 'Add the 2026 slabs', 'Dev Malhotra', '2 weeks ago'],
    ]],
    ['.github', '', 'Run tests on pull requests', 'Dev Malhotra', '3 weeks ago', [['ci.yml', '0.9 KB', 'Run tests on pull requests', 'Dev Malhotra', '3 weeks ago']]],
    ['LICENSE', '1.1 KB', 'Initial commit', 'Asha Rao', '5 months ago'],
    ['README.md', '2.8 KB', 'Add badges', 'Dev Malhotra', '2 weeks ago'],
    ['SECURITY.md', '0.7 KB', 'Add a reporting address', 'Asha Rao', '2 months ago'],
    ['package.json', '1.3 KB', 'Bump dependencies', 'Asha Rao', '4 days ago'],
    ['tsconfig.json', '0.5 KB', 'Enable strict mode', 'Ravi Menon', '3 months ago'],
  ];
  const DOCS = {
    readme: '## und-ledger\nA small double-entry ledger for Indian businesses.\n\n- Amounts are stored as **integer paise**, so nothing drifts\n- GST and TDS helpers for the common slabs\n- Zero runtime dependencies\n\n```ts\nconst book = createLedger({ currency: "INR" });\nbook.post({ debit: "Sales", credit: "GST payable", amount: 11800 });\n```',
    license: '## MIT licence\nCopyright (c) und-ledger contributors.\n\nPermission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files, to deal in the software without restriction, subject to the conditions in the LICENSE file.',
    security: '## Reporting a vulnerability\nPlease do not open a public issue. Write to **security@und-ledger.example** with steps to reproduce. We reply within 2 working days and publish a fix and an advisory once it is released.\n\n## Supported versions\n| Version | Supported |\n|---------|-----------|\n| 2.4.x | Yes |\n| 2.3.x | Security fixes only |\n| Below 2.3 | No |',
  };
  const STATS = [['star', 'Star', '1.2k'], ['git-fork', 'Fork', '184'], ['eye', 'Watch', '36']];
  const toaster = $('und-toaster');
  const toast = (t) => { const n = document.createElement('und-toast'); n.textContent = t; toaster.append(n); };
  const el = (tag, attrs = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) v === true ? n.setAttribute(k, '') : n.setAttribute(k, v);
    n.append(...kids);
    return n;
  };
  const tbody = $('[data-body]');
  let n = 0;
  const rows = [];
  const walk = (list, parent, level) => {
    for (const [name, size, msg, who, when, kids] of list) {
      const id = `tpl-tt-${++n}`;
      const tr = el('tr', { id, 'data-name': name, 'data-kind': kids ? 'folder' : 'file', 'data-msg': msg, 'data-who': who, 'data-when': when });
      if (parent) { tr.setAttribute('data-parent', parent.id); tr.setAttribute('data-level', String(level)); }
      tr.dataset.path = (parent ? parent.dataset.path + '/' : '') + name;
      const th = el('th', { scope: 'row', 'data-tree-cell': true });
      if (kids) th.append(el('button', { type: 'button', 'data-expand': true, 'aria-expanded': 'false', 'aria-label': `Expand ${name}` }, el('und-icon', { name: 'chevron-right', 'flip-rtl': true, 'aria-hidden': 'true' })));
      th.append(el('und-icon', { name: kids ? 'folder' : 'file-text', 'aria-hidden': 'true' }), ' ', el('button', { type: 'button', class: 'tpl-table-tree__link', 'data-open': true }, name));
      const sz = el('td', { 'data-numeric': true }, size || '');
      tr.append(th, el('td', {}, msg), sz, el('td', {}, when));
      tbody.append(tr);
      rows.push(tr);
      if (kids) walk(kids, tr, level + 1);
    }
  };
  walk(TREE, null, 1);
  const byId = new Map(rows.map((r) => [r.id, r]));

  for (const [icon, label, count] of STATS) {
    const b = el('und-button', { variant: 'outline', tone: 'neutral', size: 'sm', 'data-stat': label }, el('und-icon', { slot: 'icon', name: icon }), label, ' ');
    b.append(el('und-badge', { tone: 'neutral', variant: 'soft', size: 'sm' }, count));
    $('[data-stats]').append(b);
  }
  for (const t of ['ledger', 'gst', 'tds', 'accounting', 'india']) $('[data-topics]').append(el('und-token', { size: 'sm' }, t));
  for (const [k, v] of Object.entries(DOCS)) $(`[data-doc="${k}"]`).value = v;

  const crumbs = $('[data-crumbs]');
  const showPath = (row) => {
    crumbs.replaceChildren(el('und-breadcrumb-item', { href: '#', 'data-path': '' }, 'und-ledger'));
    if (row) {
      const parts = row.dataset.path.split('/');
      parts.forEach((p, i) => crumbs.append(el('und-breadcrumb-item', i === parts.length - 1 ? { current: true } : { href: '#', 'data-path': parts.slice(0, i + 1).join('/') }, p)));
    }
  };
  showPath(null);
  const select = (row) => {
    $('[data-title]').textContent = row.dataset.name;
    for (const key of ['kind', 'who', 'msg']) $(`[data-f-${key}]`).textContent = row.dataset[key];
    showPath(row);
    for (const r of rows) r.removeAttribute('aria-selected');
    row.setAttribute('aria-selected', 'true');
  };
  tbody.addEventListener('click', (e) => { const b = e.target.closest('[data-open]'); if (b) { const row = b.closest('tr'); select(row); if (row.dataset.kind === 'folder') row.querySelector('[data-expand]').click(); } });
  crumbs.addEventListener('click', (e) => {
    const c = e.target.closest('[data-path]');
    if (!c) return;
    e.preventDefault();
    const row = rows.find((r) => r.dataset.path === c.dataset.path);
    if (row) select(row); else { for (const r of rows) r.removeAttribute('aria-selected'); showPath(null); }
  });

  const search = $('[data-search]');
  const empty = $('[data-empty]');
  const status = $('[data-status]');
  const table = $('und-table');
  const filter = () => {
    const q = (search.value ?? '').trim().toLowerCase();
    const keep = new Set();
    for (const row of rows) {
      if (q && row.dataset.name.toLowerCase().includes(q)) for (let node = row; node; node = byId.get(node.dataset.parent)) keep.add(node);
    }
    for (const row of rows) row.toggleAttribute('data-hidden', Boolean(q) && !keep.has(row));
    if (q) for (const row of keep) { const t = row.querySelector('[data-expand]'); if (t && t.getAttribute('aria-expanded') === 'false') t.click(); }
    empty.hidden = !(q && keep.size === 0);
    table.hidden = Boolean(q) && keep.size === 0;
    status.textContent = q ? `${keep.size} rows on matching branches` : '';
  };
  search.addEventListener('input', filter);
  $('[data-clear]').addEventListener('click', () => { search.value = ''; filter(); });

  root.addEventListener('und-select', (e) => {
    const v = e.detail?.value;
    if (!v) return;
    if (['main', 'release/2.4', 'dev'].includes(v)) { $('[data-branch]').lastChild.textContent = v; toast(`Switched to ${v}`); }
    else if (v === 'zip') toast('Download would start here.');
    else if (v === 'https' || v === 'ssh') { navigator.clipboard?.writeText(v === 'https' ? 'https://git.example.in/und-ledger.git' : 'git@git.example.in:und-ledger.git').then(() => toast('Copied'), () => toast('Could not copy')); }
  });
  $('[data-stats]').addEventListener('click', (e) => { const b = e.target.closest('[data-stat]'); if (!b) return; const badge = b.querySelector('und-badge'); const on = b.toggleAttribute('data-on'); const base = { Star: 1200, Fork: 184, Watch: 36 }[b.dataset.stat]; const val = base + (on ? 1 : 0); badge.textContent = b.dataset.stat === 'Star' ? (val / 1000).toFixed(1) + 'k' : String(val); toast(on ? `${b.dataset.stat} added` : `${b.dataset.stat} removed`); });
}
