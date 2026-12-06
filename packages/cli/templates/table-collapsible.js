/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const root = document.querySelector('.tpl-table-collapsible');
if (root) {
  const $ = (s) => root.querySelector(s);
  const inr = (n) => `${n < 0 ? '-' : ''}${Math.abs(Math.round(n)).toLocaleString('en-IN')} INR`;
  // [name, detail, balance, change % for 7d, 30d, 90d]
  const SECTIONS = [
    ['Bank accounts', [
      ['HDFC Current', 'Ending 4821, Bengaluru', 842000, [0.4, 1.8, 4.2]],
      ['ICICI Savings', 'Ending 1177, Mumbai', 215400, [-0.2, 0.9, 2.1]],
      ['SBI Payroll', 'Ending 9034, Pune', 128000, [0, -1.4, -3.8]],
    ]],
    ['Credit cards', [
      ['Axis Business Card', 'Ending 5512', -64200, [3.1, 9.4, 14]],
      ['HDFC Regalia', 'Ending 7790', -18900, [-1.2, 2.3, -4.5]],
    ]],
    ['Investment accounts', [
      ['Zerodha Holdings', 'Equity and mutual funds', 1560000, [0.9, 3.6, 7.8]],
      ['Fixed deposit, SBI', 'Matures 14 Mar 2027', 500000, [0.1, 0.5, 1.6]],
      ['PPF account', 'Post office, Kochi', 312000, [0, 0.6, 1.9]],
    ]],
    ['Payment processors', [
      ['Razorpay settlements', 'Next payout tomorrow', 96400, [5.2, 12.1, 22]],
      ['PhonePe for Business', 'Next payout Friday', 41800, [-2.8, 4.4, 8.1]],
    ]],
  ];
  const RANGES = { '7d': 0, '30d': 1, '90d': 2 };
  const accounts = new Map(); // key -> { sync, connected }
  SECTIONS.forEach(([, rows], si) => rows.forEach((r, ri) => accounts.set(`${si}-${ri}`, { sync: true, connected: true })));
  const open = new Set(SECTIONS.map((_, i) => i));
  const el = (tag, attrs = {}, ...kids) => { const n = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v === true ? '' : v); n.append(...kids); return n; };
  const toast = (t, undo) => {
    const n = el('und-toast', {}, t);
    if (undo) { const b = el('und-button', { slot: 'action', variant: 'link' }, 'Undo'); b.addEventListener('click', () => { undo(); n.remove(); }); n.append(b); }
    $('und-toaster').append(n);
  };
  const render = () => {
    const ri = RANGES[$('[data-range]').value || '30d'];
    const host = $('[data-sections]');
    host.replaceChildren();
    let net = 0;
    SECTIONS.forEach(([title, rows], si) => {
      const live = rows.map((r, i) => [r, i]).filter(([, i]) => accounts.get(`${si}-${i}`).connected);
      if (!live.length) return;
      const total = live.reduce((s, [r]) => s + r[2], 0);
      net += total;
      const bar = el('button', { type: 'button', class: 'tpl-table-collapsible__bar', 'aria-expanded': String(open.has(si)), 'aria-controls': `tpl-tc-${si}`, 'data-toggle': si },
        el('und-icon', { name: 'chevron-down', size: 'sm' }), el('span', { class: 'tpl-table-collapsible__title' }, title), el('und-badge', { size: 'sm', variant: 'soft', tone: 'neutral' }, String(live.length)), el('span', { class: 'tpl-table-collapsible__total' }, inr(total)));
      const tbody = el('tbody');
      for (const [r, i] of live) {
        const a = accounts.get(`${si}-${i}`);
        const pct = r[3][ri];
        const delta = el('td', { 'data-numeric': true, 'data-delta': pct > 0 ? 'up' : pct < 0 ? 'down' : 'flat' }, `${pct > 0 ? '+' : ''}${pct}%`);
        const sw = el('und-switch', { label: `Sync ${r[0]}`, 'label-hidden': true, 'data-sync': `${si}-${i}` });
        if (a.sync) sw.setAttribute('checked', '');
        tbody.append(el('tr', {}, el('th', { scope: 'row' }, el('div', { class: 'tpl-table-collapsible__acct' }, el('und-avatar', { name: r[0], size: 'sm' }), el('div', {}, r[0], el('small', {}, r[1])))),
          el('td', { 'data-numeric': true }, inr(r[2])), delta, el('td', {}, sw),
          el('td', {}, el('und-button', { variant: 'ghost', tone: 'danger', size: 'sm', 'data-disconnect': `${si}-${i}` }, 'Disconnect'))));
      }
      const table = el('und-table', { label: title }, el('table', {}, el('thead', {}, el('tr', {}, el('th', { scope: 'col' }, 'Account'), el('th', { scope: 'col', 'data-numeric': true }, 'Balance'), el('th', { scope: 'col', 'data-numeric': true }, 'Change'), el('th', { scope: 'col' }, 'Sync'), el('th', { scope: 'col' }, el('und-visually-hidden', {}, 'Actions')))), tbody));
      const body = el('div', { id: `tpl-tc-${si}` }, table);
      body.hidden = !open.has(si);
      host.append(el('section', { class: 'tpl-table-collapsible__sec' }, bar, body));
    });
    $('[data-summary]').textContent = `Net position ${inr(net)} across ${[...accounts.values()].filter((a) => a.connected).length} accounts`;
    $('[data-all]').textContent = open.size ? 'Collapse all' : 'Expand all';
  };
  root.addEventListener('click', (e) => {
    const t = e.target.closest('[data-toggle]');
    if (t) { const n = Number(t.dataset.toggle); open.has(n) ? open.delete(n) : open.add(n); render(); t.isConnected || $(`[data-toggle="${n}"]`)?.focus(); return; }
    const d = e.target.closest('[data-disconnect]');
    if (d) { const a = accounts.get(d.dataset.disconnect); a.connected = false; render(); toast('Account disconnected', () => { a.connected = true; render(); }); }
  });
  root.addEventListener('change', (e) => { const s = e.target.closest?.('[data-sync]'); if (s) accounts.get(s.dataset.sync).sync = s.checked; });
  $('[data-range]').addEventListener('change', render);
  $('[data-all]').addEventListener('click', () => { if (open.size) open.clear(); else SECTIONS.forEach((_, i) => open.add(i)); render(); });
  render();
}
