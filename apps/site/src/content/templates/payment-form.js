/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const root = document.querySelector('.tpl-payment-form');
if (root) {
  const money = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
  const SUBTOTAL = 3498;
  const delivery = root.querySelector('[data-delivery]');
  const set = (name, text) => {
    root.querySelector(`[data-${name}]`).textContent = text;
  };
  const update = () => {
    const shipping = delivery.value === 'express' ? 149 : 0;
    const total = SUBTOTAL + shipping;
    set('subtotal', money.format(SUBTOTAL));
    set('shipping', shipping ? money.format(shipping) : 'Free');
    set('gst', money.format(Math.round(total * 0.05 / 1.05)));
    set('total', money.format(total));
    root.querySelector('[data-pay]').textContent = `Pay ${money.format(total)}`;
  };
  delivery.addEventListener('change', update);
  root.querySelector('form').addEventListener('submit', (event) => {
    event.preventDefault();
    set('status', 'Order placed. This is a demo, so nothing was charged.');
  });
}
