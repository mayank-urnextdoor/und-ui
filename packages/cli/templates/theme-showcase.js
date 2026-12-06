/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const root = document.querySelector('.tpl-theme-showcase');
if (root) {
  const $ = (s) => root.querySelector(s);
  const $$ = (s) => [...root.querySelectorAll(s)];
  const rupee = (n) => `₹${n.toLocaleString('en-IN')}`;
  const el = (tag, attrs = {}, ...kids) => { const n = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v === true ? '' : v); n.append(...kids); return n; };
  const toast = (text) => $('und-toaster').append(el('und-toast', {}, text));

  const bag = new Map();
  const paintBag = () => {
    const list = $('[data-bag-list]');
    list.replaceChildren();
    let sub = 0;
    let count = 0;
    for (const [name, line] of bag) {
      sub += line.price * line.qty;
      count += line.qty;
      list.append(el('li', {}, el('span', {}, name), el('und-number-input', { label: `Quantity of ${name}`, 'label-hidden': true, min: '1', max: '9', value: String(line.qty), 'data-qty': name, size: 'sm' }), el('span', { class: 'tpl-theme-showcase__num' }, rupee(line.price * line.qty)), el('und-button', { variant: 'ghost', tone: 'neutral', size: 'sm', 'icon-only': true, label: `Remove ${name}`, 'data-remove': name }, el('und-icon', { name: 'x' }))));
    }
    const del = $('[data-ship]').value === 'express' ? 149 : 0;
    $('[data-bag-empty]').hidden = bag.size > 0;
    list.hidden = bag.size === 0;
    $('[data-sub]').textContent = rupee(sub);
    $('[data-del]').textContent = del ? rupee(del) : 'Free';
    $('[data-total]').textContent = rupee(sub + (sub ? del : 0));
    const meter = $('[data-meter]');
    meter.value = Math.min(sub, 4000);
    meter.setAttribute('label', sub >= 4000 ? 'You earned a free gift' : `Spend ${rupee(4000 - sub)} more for a free gift`);
    const b = $('[data-checkout]');
    if (bag.size) b.removeAttribute('disabled'); else b.setAttribute('disabled', '');
    $('[data-bag]').textContent = `${count} in bag`;
  };
  for (const button of $$('[data-add]')) {
    button.addEventListener('click', () => {
      const p = button.closest('[data-product]');
      const line = bag.get(p.dataset.name) || { price: Number(p.dataset.price), qty: 0 };
      line.qty = Math.min(9, line.qty + 1);
      bag.set(p.dataset.name, line);
      paintBag();
    });
  }
  $('[data-ship]').addEventListener('change', paintBag);
  $('[data-bag-list]').addEventListener('click', (e) => {
    const r = e.target.closest('[data-remove]');
    if (r) { bag.delete(r.dataset.remove); paintBag(); }
  });
  $('[data-bag-list]').addEventListener('change', (e) => {
    const q = e.target.closest('[data-qty]');
    if (q && bag.has(q.dataset.qty)) { bag.get(q.dataset.qty).qty = Math.max(1, Math.min(9, Number(q.value) || 1)); paintBag(); }
  });
  $('[data-checkout]').addEventListener('click', () => { toast('Demo: checkout would start here'); });
  paintBag();

  const cat = $('.tpl-theme-showcase__row und-segmented-control');
  cat.addEventListener('change', () => {
    const v = cat.value || 'all';
    for (const p of $$('[data-product]')) p.hidden = v !== 'all' && p.dataset.cat !== v;
  });

  $('[data-news]').addEventListener('submit', (event) => {
    event.preventDefault();
    $('[data-news-status]').textContent = 'Thanks, check your inbox for the code (demo).';
  });

  const rows = $$('[data-row]');
  const body = $('[data-rows]');
  const state = { q: '', status: 'all' };
  const picked = () => rows.filter((r) => !r.hidden && r.querySelector('[data-pick]').checked);
  const paintPick = () => {
    const n = picked().length;
    $('[data-bulk]').hidden = n === 0;
    $('[data-picked]').textContent = `${n} selected`;
    const all = $('[data-all]');
    const visible = rows.filter((r) => !r.hidden);
    all.checked = n > 0 && n === visible.length;
    all.indeterminate = n > 0 && n < visible.length;
  };
  const paintRows = () => {
    const q = state.q.trim().toLowerCase();
    let shown = 0;
    for (const r of rows) {
      r.hidden = !(r.dataset.name.toLowerCase().includes(q) && (state.status === 'all' || r.dataset.state === state.status));
      if (!r.hidden) shown += 1;
    }
    $('[data-none]').hidden = shown > 0;
    paintPick();
  };
  $('[data-q]').addEventListener('input', (e) => { state.q = e.target.value ?? ''; paintRows(); });
  $('[data-filter]').addEventListener('change', (e) => { state.status = e.currentTarget.value || 'all'; paintRows(); });
  body.addEventListener('change', (e) => { if (e.target.closest('[data-pick]')) paintPick(); });
  $('[data-all]').addEventListener('change', (e) => { for (const r of rows) if (!r.hidden) r.querySelector('[data-pick]').checked = e.currentTarget.checked; paintPick(); });
  $('[data-unpick]').addEventListener('click', () => { for (const r of rows) r.querySelector('[data-pick]').checked = false; paintPick(); });
  $('[data-reorder]').addEventListener('click', () => { toast(`Demo: reorder requested for ${picked().length} items`); });
}
