/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const root = document.querySelector('.tpl-detail-page');
if (root) {
  const $ = (s) => root.querySelector(s);
  const inr = (n) => `${Math.round(n).toLocaleString('en-IN')} INR`;
  const el = (tag, attrs = {}, ...kids) => { const n = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v === true ? '' : v); n.append(...kids); return n; };
  const toast = (t) => $('und-toaster').append(el('und-toast', {}, t));
  const items = [
    { name: 'Cotton kurta, indigo', note: 'Size M', price: 1899, qty: 1, tone: 'a', fulfilled: false, refunded: 0 },
    { name: 'Handloom stole, saffron', note: 'One size', price: 1200, qty: 2, tone: 'b', fulfilled: false, refunded: 0 },
    { name: 'Brass diya set', note: '6 pieces', price: 650, qty: 1, tone: 'c', fulfilled: false, refunded: 0 },
  ];
  const SHIP = 0; const DISC = 695;
  const sub = () => items.reduce((s, i) => s + i.price * i.qty, 0);
  const refunded = () => items.reduce((s, i) => s + i.price * i.refunded, 0);
  const total = () => sub() - DISC + SHIP;
  const timeline = $('[data-timeline]');
  const log = (text) => timeline.prepend(el('li', {}, el('span', {}, text), el('small', {}, 'Just now')));
  [['Order confirmation email sent to kavya.reddy@example.in', '4 Dec, 6:43 pm'], ['Payment of 4,254 INR captured by UPI', '4 Dec, 6:42 pm'], ['Order placed from the online store', '4 Dec, 6:42 pm']].forEach(([t, w]) => timeline.append(el('li', {}, el('span', {}, t), el('small', {}, w))));

  const row = (it) => el('li', {}, el('span', { class: 'tpl-detail-page__thumb', 'data-tone': it.tone, 'aria-hidden': 'true' }), el('und-stack', { gap: '0' }, el('und-text', { weight: 'semibold' }, it.name), el('und-text', { size: 'sm', tone: 'muted' }, `${it.note}, ${inr(it.price)} x ${it.qty}`), it.refunded ? el('und-badge', { size: 'sm', variant: 'soft', tone: 'neutral' }, `${it.refunded} refunded`) : ''), el('span', {}, inr(it.price * it.qty)));
  const render = () => {
    for (const g of ['unfulfilled', 'fulfilled']) {
      const list = items.filter((i) => i.fulfilled === (g === 'fulfilled'));
      $(`[data-items="${g}"]`).replaceChildren(...list.map(row));
      $(`[data-count="${g}"]`).textContent = String(list.length);
      $(`[data-group="${g}"]`).hidden = list.length === 0;
    }
    const allDone = items.every((i) => i.fulfilled);
    const badge = $('[data-fulfil-badge]');
    badge.textContent = allDone ? 'Fulfilled' : 'Unfulfilled'; badge.setAttribute('tone', allDone ? 'success' : 'warning');
    const paid = $('[data-paid]'); const r = refunded();
    paid.textContent = r >= total() ? 'Refunded' : r > 0 ? 'Partially refunded' : 'Paid'; paid.setAttribute('tone', r ? 'neutral' : 'success');
    const set = (k, t) => { $(`[data-t="${k}"]`).textContent = t; };
    set('sub', inr(sub())); set('disc', `-${inr(DISC)}`); set('ship', SHIP ? inr(SHIP) : 'Free'); set('gst', inr(total() - total() / 1.05)); set('total', inr(total())); set('paid', inr(total())); set('refunded', `-${inr(r)}`);
    $('[data-refunded-row]').hidden = r === 0;
    $('[data-refund]').disabled = r >= total();
  };
  $('[data-fulfil]').addEventListener('click', () => { for (const i of items) i.fulfilled = true; render(); log('All items fulfilled and shipped with Delhivery'); toast('Items marked as fulfilled'); });
  $('[data-invoice]').addEventListener('click', () => { log('Invoice sent to kavya.reddy@example.in'); toast('Invoice sent'); });
  $('[data-note]').addEventListener('submit', (e) => { e.preventDefault(); const f = $('[data-note] und-text-field'); const v = (f.value ?? '').trim(); if (!v) return; log(`Asha Rao: ${v}`); f.value = ''; });
  $('.tpl-detail-page__head').addEventListener('und-select', (e) => {
    const v = e.detail.value;
    if (v === 'copy') navigator.clipboard?.writeText('https://admin.example.in/orders/2043').then(() => toast('Link copied'), () => toast('Could not copy the link'));
    else if (v === 'print') toast('The print dialog would open here.');
    else { log('Order cancelled by Asha Rao'); toast('Order cancelled'); }
  });

  const dialog = $('[data-dialog]');
  const lines = $('[data-refund-lines]');
  const draft = [];
  const calc = () => { const t = draft.reduce((s, d, i) => s + d * items[i].price, 0); $('[data-refund-total]').textContent = inr(t); return t; };
  $('[data-refund]').addEventListener('click', () => {
    lines.replaceChildren(); draft.length = 0;
    items.forEach((it, i) => {
      draft.push(0);
      const max = it.qty - it.refunded;
      lines.append(el('li', {}, el('span', {}, `${it.name} (${max} left)`), el('und-number-input', { label: `Quantity to refund for ${it.name}`, 'label-hidden': true, min: '0', max: String(max), value: '0', size: 'sm', 'data-line': i }), el('span', {}, inr(it.price))));
    });
    $('[data-refund-error]').hidden = true; calc(); dialog.open = true;
  });
  lines.addEventListener('input', (e) => { const f = e.target.closest('[data-line]'); if (f) { draft[Number(f.dataset.line)] = Math.max(0, Number(f.value) || 0); calc(); } });
  lines.addEventListener('change', (e) => { const f = e.target.closest('[data-line]'); if (f) { draft[Number(f.dataset.line)] = Math.max(0, Number(f.value) || 0); calc(); } });
  $('[data-cancel]').addEventListener('click', () => { dialog.open = false; });
  $('[data-confirm]').addEventListener('click', () => {
    const err = $('[data-refund-error]');
    const bad = draft.findIndex((d, i) => d > items[i].qty - items[i].refunded);
    if (draft.every((d) => d === 0)) { err.textContent = 'Choose at least one item to refund.'; err.hidden = false; return; }
    if (bad >= 0) { err.textContent = `You can refund at most ${items[bad].qty - items[bad].refunded} of ${items[bad].name}.`; err.hidden = false; return; }
    const t = calc();
    draft.forEach((d, i) => { items[i].refunded += d; });
    dialog.open = false; render(); log(`Refund of ${inr(t)} issued to the original UPI account`); toast(`${inr(t)} refunded`);
  });
  render();
}
