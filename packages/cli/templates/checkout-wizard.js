/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const root = document.querySelector('.tpl-checkout-wizard');
if (root) {
  const $ = (s) => root.querySelector(s);
  const $$ = (s) => [...root.querySelectorAll(s)];
  const money = (n) => `${Math.round(n).toLocaleString('en-IN')} INR`;
  const FREE_AT = 2000;
  const SHIP = { standard: 99, express: 249, same: 399 };
  const CODES = { NABH10: (sub) => Math.round(sub * 0.1), FESTIVE200: () => 200 };
  const SAME_DAY_STATES = ['Karnataka', 'Maharashtra', 'Delhi'];
  const items = [
    { name: 'Cotton kurta, indigo', note: 'Size M', price: 1899, qty: 1, tone: 'a' },
    { name: 'Handloom stole, saffron', note: 'One size', price: 1200, qty: 2, tone: 'b' },
    { name: 'Brass diya set, 6 pieces', note: 'Gift wrap available', price: 650, qty: 1, tone: 'c' },
  ];
  let code = '';
  let step = 0;
  const el = (tag, attrs = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v === true ? '' : v);
    n.append(...kids);
    return n;
  };
  const field = (name) => root.querySelector(`[data-field="${name}"]`);
  const val = (name) => { const f = field(name); return f ? (f.value ?? '') : ''; };
  const subtotal = () => items.reduce((s, i) => s + i.price * i.qty, 0);
  const discount = () => (code ? Math.min(CODES[code](subtotal()), subtotal()) : 0);
  const shipping = () => { const m = val('ship') || 'standard'; return m === 'standard' && subtotal() - discount() >= FREE_AT ? 0 : SHIP[m]; };
  const handling = () => (val('method') === 'cod' ? 50 : 0);
  const total = () => subtotal() - discount() + shipping() + handling();

  const renderCart = () => {
    const list = $('[data-lines]');
    list.replaceChildren();
    items.forEach((it, i) => {
      const qty = el('span', { class: 'tpl-checkout-wizard__qty' },
        el('und-button', { variant: 'ghost', tone: 'neutral', size: 'sm', 'icon-only': true, label: `Decrease ${it.name}`, 'data-dec': i }, el('und-icon', { name: 'minus' })),
        el('output', { 'aria-label': `Quantity of ${it.name}` }, String(it.qty)),
        el('und-button', { variant: 'ghost', tone: 'neutral', size: 'sm', 'icon-only': true, label: `Increase ${it.name}`, 'data-inc': i }, el('und-icon', { name: 'plus' })));
      list.append(el('li', {},
        el('span', { class: 'tpl-checkout-wizard__thumb', 'data-tone': it.tone, 'aria-hidden': 'true' }),
        el('und-stack', { gap: '1' }, el('und-text', { weight: 'semibold', block: true }, it.name), el('und-text', { size: 'sm', tone: 'muted', block: true }, `${it.note}, ${money(it.price)} each`)),
        qty,
        el('span', {}, el('und-text', { weight: 'semibold' }, money(it.price * it.qty)), ' ', el('und-button', { variant: 'ghost', tone: 'danger', size: 'sm', 'data-remove': i }, 'Remove'))));
    });
    $('[data-empty]').hidden = items.length > 0;
    const left = FREE_AT - (subtotal() - discount());
    $('[data-meter]').value = Math.min(100, Math.round(((subtotal() - discount()) / FREE_AT) * 100));
    $('[data-meter-text]').textContent = left > 0 ? `${money(left)} away from free standard delivery` : 'Standard delivery is free on this order';
  };
  const renderSummary = () => {
    const mini = $('[data-mini]');
    mini.replaceChildren(...items.map((i) => el('li', {}, el('span', {}, `${i.name} x ${i.qty}`), el('span', {}, money(i.price * i.qty)))));
    const set = (k, t) => { $(`[data-t="${k}"]`).textContent = t; };
    set('sub', money(subtotal()));
    set('disc', `-${money(discount())}`);
    set('ship', shipping() ? money(shipping()) : 'Free');
    set('total', money(total()));
    set('gst', money(total() - total() / 1.05));
    $('[data-discount-row]').hidden = !code;
    $('[data-code]').textContent = code;
    $('[data-cod-row]').hidden = handling() === 0;
  };
  const refresh = () => { renderCart(); renderSummary(); };

  root.addEventListener('click', (e) => {
    const t = e.target.closest('[data-inc], [data-dec], [data-remove]');
    if (!t) return;
    const i = Number(t.dataset.inc ?? t.dataset.dec ?? t.dataset.remove);
    if (t.hasAttribute('data-inc')) items[i].qty = Math.min(9, items[i].qty + 1);
    else if (t.hasAttribute('data-dec')) items[i].qty = Math.max(1, items[i].qty - 1);
    else items.splice(i, 1);
    refresh();
  });
  $('[data-apply]').addEventListener('click', () => {
    const f = $('[data-promo]');
    const c = (f.value ?? '').trim().toUpperCase();
    if (!c) { f.error = 'Enter a code'; return; }
    if (!CODES[c]) { f.error = 'That code is not valid'; return; }
    f.error = ''; code = c; refresh();
  });

  const RULES = [
    [],
    [['email', (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Enter a valid email address')],
      ['phone', (v) => (/^[6-9]\d{9}$/.test(v.replace(/\s/g, '')) ? '' : 'Enter a 10 digit mobile number')],
      ['name', (v) => (v.trim() ? '' : 'Enter your name')], ['street', (v) => (v.trim() ? '' : 'Enter your address')],
      ['pin', (v) => (/^[1-9]\d{5}$/.test(v) ? '' : 'Enter a 6 digit PIN code')], ['city', (v) => (v.trim() ? '' : 'Enter your city')],
      ['state', (v) => (v ? '' : 'Choose a state')]],
    [['ship', () => (val('ship') === 'same' && !SAME_DAY_STATES.includes(val('state')) ? 'Same day delivery is not available in your state' : '')]],
    [['upi', (v) => (val('method') !== 'upi' || /^[\w.-]{2,}@[a-z]{2,}$/i.test(v.trim()) ? '' : 'Enter a UPI ID like name@bank')],
      ['card', (v) => (val('method') !== 'card' || /^\d{16}$/.test(v.replace(/\s/g, '')) ? '' : 'Enter the 16 digit card number')],
      ['cardname', (v) => (val('method') !== 'card' || v.trim() ? '' : 'Enter the name on the card')],
      ['exp', (v) => { if (val('method') !== 'card') return ''; const m = /^(\d{2})\/(\d{2})$/.exec(v.trim()); return m && +m[1] >= 1 && +m[1] <= 12 ? '' : 'Use MM/YY'; }],
      ['cvv', (v) => (val('method') !== 'card' || /^\d{3,4}$/.test(v) ? '' : 'Enter the 3 or 4 digit CVV')]],
  ];
  const panels = $$('[data-step]');
  const steps = $$('und-step');
  const stepper = $('[data-stepper]');
  const check = (i) => {
    let ok = true;
    if (i === 0 && items.length === 0) ok = false;
    for (const [name, test] of RULES[i]) { const msg = test(String(val(name))); const f = field(name); if (f && 'error' in f) f.error = msg; if (msg) { ok = false; if (name === 'ship') $('[data-same-note]').hidden = false; } }
    steps[i].status = ok ? undefined : 'error';
    return ok;
  };
  const show = (i) => {
    step = i;
    panels.forEach((p, n) => { p.hidden = n !== i; });
    stepper.current = i;
    $('[data-back]').hidden = i === 0;
    $('[data-next]').textContent = i === 3 ? `Pay ${money(total())}` : 'Continue';
    $('[data-same-note]').hidden = true;
  };
  $('[data-next]').addEventListener('click', () => {
    if (!check(step)) return;
    if (step < 3) { show(step + 1); return; }
    for (const p of panels) p.hidden = true;
    $('[data-nav]').hidden = true;
    $('[data-done]').hidden = false;
    stepper.current = 4;
    $('[data-done-text]').textContent = `Thank you, ${val('name').split(' ')[0] || 'there'}. Your order of ${money(total())} will reach ${val('city')} ${val('pin')} by ${val('ship') === 'same' ? 'tonight' : val('ship') === 'express' ? 'Wednesday' : 'next week'}. A receipt is on its way to ${val('email')}.`;
  });
  $('[data-back]').addEventListener('click', () => show(Math.max(0, step - 1)));
  $('[data-restart]').addEventListener('click', () => { $('[data-done]').hidden = true; $('[data-nav]').hidden = false; show(0); });
  root.addEventListener('change', (e) => {
    const f = e.target.closest?.('[data-field]');
    if (!f) return;
    const n = f.dataset.field;
    if (n === 'gift') field('giftnote').hidden = !f.checked;
    if (n === 'method') for (const p of $$('[data-method-panel]')) p.hidden = p.dataset.methodPanel !== val('method');
    if (n === 'ship' || n === 'method') { renderSummary(); if (step === 3) show(3); }
  });
  root.addEventListener('input', (e) => { const f = e.target.closest?.('[data-field]'); if (f && 'error' in f && f.error) f.error = ''; });
  refresh();
  show(0);
}
