/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const root = document.querySelector('.tpl-payment-form');
if (root) {
  const $ = (s) => root.querySelector(s);
  const $$ = (s) => [...root.querySelectorAll(s)];
  const money = (n) => `${Math.round(n).toLocaleString('en-IN')} INR`;
  const FREE_AT = 2000;
  const SHIP = { standard: 99, express: 149, pickup: 0 };
  const CODES = { NABH10: (s) => Math.round(s * 0.1), FESTIVE200: () => 200 };
  const items = [
    { name: 'Kasavu saree, ivory and gold', price: 2950, qty: 1, tone: 'a' },
    { name: 'Coconut shell lamp', price: 548, qty: 2, tone: 'b' },
  ];
  let code = '';
  const el = (tag, attrs = {}, ...kids) => { const n = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v === true ? '' : v); n.append(...kids); return n; };
  const field = (n) => root.querySelector(`[data-field="${n}"]`);
  const val = (n) => field(n)?.value ?? '';
  const sub = () => items.reduce((s, i) => s + i.price * i.qty, 0);
  const disc = () => (code ? Math.min(CODES[code](sub()), sub()) : 0);
  const ship = () => { const m = val('ship') || 'standard'; return m === 'standard' && sub() - disc() >= FREE_AT ? 0 : SHIP[m]; };
  const total = () => sub() - disc() + ship();

  const render = () => {
    const list = $('[data-lines]');
    list.replaceChildren();
    items.forEach((it, i) => {
      const qty = el('span', { class: 'tpl-payment-form__qty' },
        el('und-button', { variant: 'ghost', tone: 'neutral', size: 'sm', 'icon-only': true, label: `Decrease ${it.name}`, 'data-dec': i }, el('und-icon', { name: 'minus' })),
        el('output', {}, String(it.qty)),
        el('und-button', { variant: 'ghost', tone: 'neutral', size: 'sm', 'icon-only': true, label: `Increase ${it.name}`, 'data-inc': i }, el('und-icon', { name: 'plus' })));
      list.append(el('li', {}, el('span', { class: 'tpl-payment-form__thumb', 'data-tone': it.tone, 'aria-hidden': 'true' }), el('und-stack', { gap: '1' }, el('und-text', { weight: 'semibold', block: true }, it.name), el('und-text', { size: 'sm', tone: 'muted', block: true }, `${money(it.price)} each`)), qty,
        el('span', {}, money(it.price * it.qty), ' ', el('und-button', { variant: 'ghost', tone: 'danger', size: 'sm', 'data-remove': i }, 'Remove'))));
    });
    $('[data-empty]').hidden = items.length > 0;
    $('[data-mini]').replaceChildren(...items.map((i) => el('li', {}, el('span', {}, `${i.name} x ${i.qty}`), el('span', {}, money(i.price * i.qty)))));
    const set = (k, t) => { $(`[data-t="${k}"]`).textContent = t; };
    set('sub', money(sub())); set('disc', `-${money(disc())}`); set('ship', ship() ? money(ship()) : 'Free'); set('total', money(total())); set('gst', money(total() - total() / 1.05));
    $('[data-discount-row]').hidden = !code; $('[data-code]').textContent = code;
    const left = FREE_AT - (sub() - disc());
    $('[data-ship-banner]').textContent = left > 0 ? `${money(left)} away from free standard delivery` : 'Standard delivery is free on this order';
    $('[data-pay]').textContent = items.length ? `Place order, ${money(total())}` : 'Place order';
    $('[data-pay]').disabled = items.length === 0;
  };
  root.addEventListener('click', (e) => {
    const t = e.target.closest('[data-inc], [data-dec], [data-remove]');
    if (!t) return;
    const i = Number(t.dataset.inc ?? t.dataset.dec ?? t.dataset.remove);
    if (t.hasAttribute('data-inc')) items[i].qty = Math.min(9, items[i].qty + 1);
    else if (t.hasAttribute('data-dec')) items[i].qty = Math.max(1, items[i].qty - 1);
    else items.splice(i, 1);
    render();
  });
  $('[data-apply]').addEventListener('click', () => {
    const f = $('[data-promo]'); const c = (f.value ?? '').trim().toUpperCase();
    if (!c) { f.error = 'Enter a code'; return; }
    if (!CODES[c]) { f.error = 'That code is not valid'; return; }
    f.error = ''; code = c; render();
  });

  const brand = (n) => (/^4/.test(n) ? 'Visa' : /^(5[1-5]|2[2-7])/.test(n) ? 'Mastercard' : /^(60|65|81|82|508)/.test(n) ? 'RuPay' : /^3[47]/.test(n) ? 'Amex' : '');
  const card = field('card');
  card.addEventListener('input', () => {
    const digits = (card.value ?? '').replace(/\D/g, '').slice(0, 16);
    const spaced = digits.replace(/(.{4})/g, '$1 ').trim();
    if (card.value !== spaced) card.value = spaced;
    const b = brand(digits); const badge = $('[data-brand]'); badge.hidden = !b; badge.textContent = b;
  });
  const exp = field('exp');
  exp.addEventListener('input', () => { const d = (exp.value ?? '').replace(/\D/g, '').slice(0, 4); const v = d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d; if (exp.value !== v) exp.value = v; });

  const method = () => val('method') || 'card';
  const RULES = [
    ['email', (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Enter a valid email address')],
    ['phone', (v) => (/^[6-9]\d{9}$/.test(v.replace(/\s/g, '')) ? '' : 'Enter a 10 digit mobile number')],
    ['name', (v) => (v.trim() ? '' : 'Enter your name')], ['street', (v) => (v.trim() ? '' : 'Enter your address')], ['city', (v) => (v.trim() ? '' : 'Enter your city')],
    ['pin', (v) => (/^[1-9]\d{5}$/.test(v) ? '' : 'Enter a 6 digit PIN code')], ['state', (v) => (v ? '' : 'Choose a state')],
    ['upi', (v) => (method() !== 'upi' || /^[\w.-]{2,}@[a-z]{2,}$/i.test(v.trim()) ? '' : 'Enter a UPI ID like name@bank')],
    ['bank', (v) => (method() !== 'netbanking' || v ? '' : 'Choose your bank')],
    ['card', (v) => (method() !== 'card' || /^\d{16}$/.test(v.replace(/\s/g, '')) ? '' : 'Enter the 16 digit card number')],
    ['cardname', (v) => (method() !== 'card' || v.trim() ? '' : 'Enter the name on the card')],
    ['exp', (v) => { if (method() !== 'card') return ''; const m = /^(\d{2})\/(\d{2})$/.exec(v); return m && +m[1] >= 1 && +m[1] <= 12 ? '' : 'Use MM/YY'; }],
    ['cvv', (v) => (method() !== 'card' || /^\d{3,4}$/.test(v) ? '' : 'Enter the 3 or 4 digit CVV')],
  ];
  root.addEventListener('change', (e) => {
    const f = e.target.closest?.('[data-field]');
    if (!f) return;
    const n = f.dataset.field;
    if (n === 'gift') field('giftnote').hidden = !f.checked;
    if (n === 'method') for (const p of $$('[data-panel]')) p.hidden = p.dataset.panel !== method();
    if (n === 'ship') render();
  });
  root.addEventListener('input', (e) => { const f = e.target.closest?.('[data-field]'); if (f && 'error' in f && f.error) f.error = ''; });
  $('[data-form]').addEventListener('submit', (e) => {
    e.preventDefault();
    let first = null;
    for (const [n, test] of RULES) { const f = field(n); const msg = test(String(f?.value ?? '')); if (f) f.error = msg; if (msg && !first) first = f; }
    $('[data-problem]').hidden = !first;
    if (first) { first.scrollIntoView({ block: 'center' }); first.focus?.(); return; }
    const done = $('[data-done]');
    done.textContent = `Order placed. ${money(total())} by ${method() === 'upi' ? 'UPI' : method() === 'card' ? `${brand(val('card').replace(/\s/g, '')) || 'card'} ending ${val('card').replace(/\s/g, '').slice(-4)}` : 'net banking'}. A receipt is on its way to ${val('email')}. This is a demo, so nothing was charged.`;
    done.hidden = false;
    $('[data-pay]').hidden = true;
  });
  render();
}
