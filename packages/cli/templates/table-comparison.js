/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const root = document.querySelector('.tpl-table-comparison');
if (root) {
  const $ = (s) => root.querySelector(s);
  const GATEWAYS = ['PayNest', 'Setu Pay', 'Udaan Pay', 'Kharcha', 'Bazaar Pay'];
  // [label, kind, higherIsBetter, display values, numbers (text rows only)]
  const GROUPS = [
    ['Pricing', [
      ['UPI fee', 'text', false, ['0%', '0%', '0%', '0.1%', '0%'], [0, 0, 0, 0.1, 0]],
      ['Card fee', 'text', false, ['1.9%', '2.0%', '1.8%', '2.1%', '2.2%'], [1.9, 2, 1.8, 2.1, 2.2]],
      ['Setup fee', 'text', false, ['0 INR', '0 INR', '5,000 INR', '0 INR', '2,500 INR'], [0, 0, 5000, 0, 2500]],
      ['Settlement time', 'text', false, ['T+1', 'T+2', 'Same day', 'T+2', 'T+1'], [1, 2, 0, 2, 1]],
    ]],
    ['Payment methods', [
      ['UPI and QR', 'bool', true, [1, 1, 1, 1, 1]],
      ['Cards and EMI', 'bool', true, [1, 1, 1, 0, 1]],
      ['Net banking', 'bool', true, [1, 1, 1, 1, 0]],
      ['International cards', 'bool', true, [1, 0, 1, 0, 0]],
      ['Pay later', 'bool', true, [0, 1, 1, 0, 0]],
    ]],
    ['Reliability', [
      ['Payment success rate', 'score', true, [94, 91, 96, 88, 90]],
      ['Uptime over 90 days', 'score', true, [99, 98, 99, 96, 97]],
      ['Refund within 5 days', 'score', true, [92, 85, 95, 80, 88]],
    ]],
    ['Support', [
      ['Response time', 'text', false, ['4 hours', '1 day', '1 hour', '2 days', '1 day'], [4, 24, 1, 48, 24]],
      ['Dedicated manager', 'bool', true, [0, 0, 1, 0, 0]],
      ['Hindi and regional support', 'bool', true, [1, 1, 1, 0, 1]],
    ]],
  ];
  let cols = [0, 1, 2, 3];
  const collapsed = new Set();
  const table = $('table');
  const el = (tag, attrs = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v === true ? '' : v);
    n.append(...kids);
    return n;
  };

  const render = () => {
    const onlyDiff = $('[data-diff]').checked;
    root.toggleAttribute('data-best', $('[data-best]').checked);
    const head = el('tr', {}, el('th', { scope: 'col' }, el('und-visually-hidden', {}, 'Criterion')));
    for (const c of cols) {
      const wrap = el('span', { class: 'tpl-table-comparison__colhead' }, GATEWAYS[c]);
      if (cols.length > 2) wrap.append(el('und-button', { variant: 'ghost', tone: 'neutral', size: 'sm', 'icon-only': true, label: `Remove ${GATEWAYS[c]}`, 'data-remove': c }, el('und-icon', { name: 'x' })));
      head.append(el('th', { scope: 'col' }, wrap));
    }
    table.tHead.replaceChildren(head);
    const body = table.tBodies[0];
    body.replaceChildren();
    let shown = 0;
    for (const [gname, rows] of GROUPS) {
      const rowEls = [];
      for (const [label, kind, high, vals, nums] of rows) {
        const data = cols.map((c) => (kind === 'text' ? nums[c] : vals[c]));
        const differs = new Set(data).size > 1;
        if (onlyDiff && !differs) continue;
        const best = high ? Math.max(...data) : Math.min(...data);
        const tr = el('tr', {}, el('th', { scope: 'row' }, label));
        cols.forEach((c, i) => {
          const td = el('td');
          if (kind === 'bool') td.append(el('und-icon', { name: vals[c] ? 'check' : 'minus', size: 'sm', label: vals[c] ? 'Yes' : 'No' }));
          else if (kind === 'score') td.append(el('span', { class: 'tpl-table-comparison__score' }, el('und-progress', { value: vals[c], label: `${label}, ${GATEWAYS[c]}`, size: 'sm' }), `${vals[c]}%`));
          else td.append(vals[c]);
          if (differs && data[i] === best) td.setAttribute('data-best', '');
          tr.append(td);
        });
        tr.hidden = collapsed.has(gname);
        rowEls.push(tr);
      }
      if (!rowEls.length) continue;
      const btn = el('button', { type: 'button', class: 'tpl-table-comparison__gbtn', 'aria-expanded': String(!collapsed.has(gname)), 'data-group-toggle': gname }, el('und-icon', { name: 'chevron-down', size: 'sm' }), gname);
      body.append(el('tr', { class: 'tpl-table-comparison__group' }, el('th', { scope: 'colgroup', colspan: String(cols.length + 1) }, btn)), ...rowEls);
      shown += rowEls.length;
    }
    $('[data-summary]').textContent = `${cols.length} gateways, ${shown} criteria shown`;
    const menu = $('und-menu');
    for (const m of menu.querySelectorAll('und-menu-item')) m.remove();
    const rest = GATEWAYS.map((g, i) => [g, i]).filter(([, i]) => !cols.includes(i));
    for (const [g, i] of rest) menu.append(el('und-menu-item', { value: String(i) }, g));
    $('[data-add]').toggleAttribute('disabled', rest.length === 0);
  };
  root.addEventListener('click', (e) => {
    const g = e.target.closest('[data-group-toggle]');
    if (g) { const n = g.dataset.groupToggle; if (collapsed.has(n)) collapsed.delete(n); else collapsed.add(n); render(); return; }
    const r = e.target.closest('[data-remove]');
    if (r) { cols = cols.filter((c) => c !== Number(r.dataset.remove)); render(); }
  });
  $('und-menu').addEventListener('und-select', (e) => { cols = [...cols, Number(e.detail.value)].sort((a, b) => a - b); render(); });
  for (const s of ['[data-best]', '[data-diff]']) $(s).addEventListener('change', render);
  render();
}
