/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const root = document.querySelector('.tpl-documentation-technical');
if (root) {
  const $ = (s) => root.querySelector(s);
  const GUIDES = [
    ['Getting started', ['Introduction', 'Authentication', 'Pagination']],
    ['Events', ['Set up webhooks', 'Retries and logs', 'Event types']],
    ['Payments', ['Create a payment', 'Refunds', 'UPI collect requests', 'Settlements']],
  ];
  const EVENTS = [['order.created', 'A customer places an order', '5 over 24 h'], ['order.paid', 'The payment is captured', '5 over 24 h'], ['order.shipped', 'A courier picks up the parcel', '3 over 6 h'], ['order.cancelled', 'The order is cancelled', '3 over 6 h'], ['refund.created', 'A refund is raised', '5 over 24 h'], ['refund.failed', 'The bank rejects a refund', '8 over 48 h'], ['settlement.paid', 'A payout reaches your bank', '5 over 24 h']];
  const el = (tag, attrs = {}, ...kids) => { const n = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v === true ? '' : v); n.append(...kids); return n; };
  const toast = (t) => $('und-toaster').append(el('und-toast', {}, t));
  let current = 'Set up webhooks';
  const links = $('[data-links]');
  const filter = $('[data-filter]');
  const renderLinks = () => {
    const q = (filter.value ?? '').trim().toLowerCase();
    links.replaceChildren();
    let any = false;
    for (const [group, names] of GUIDES) {
      const shown = names.filter((n) => !q || n.toLowerCase().includes(q));
      if (!shown.length) continue;
      any = true;
      links.append(el('li', { class: 'tpl-documentation-technical__group' }, group));
      for (const n of shown) { const b = el('button', { type: 'button', 'data-guide': n }, n); if (n === current) b.setAttribute('aria-current', 'page'); links.append(el('li', {}, b)); }
    }
    $('[data-none]').hidden = any;
  };
  renderLinks();
  filter.addEventListener('input', renderLinks);
  const open = (name) => { current = name; renderLinks(); if (name !== 'Set up webhooks') toast(`${name} is not part of this demo.`); };
  links.addEventListener('click', (e) => { const b = e.target.closest('[data-guide]'); if (b) open(b.dataset.guide); });
  root.addEventListener('click', (e) => { const g = e.target.closest('[data-go]'); if (g) { toast(`${g.dataset.go} is not part of this demo.`); return; } const v = e.target.closest('[data-v]'); if (v) { $('[data-vote-note]').textContent = v.dataset.v === 'yes' ? 'Thanks, glad it helped.' : 'Thanks. Tell us what was missing in the feedback form.'; } });

  const body = $('[data-events]');
  const search = $('[data-event-search]');
  const renderEvents = () => {
    const q = (search.value ?? '').trim().toLowerCase();
    body.replaceChildren(...EVENTS.filter(([n, d]) => !q || n.includes(q) || d.toLowerCase().includes(q)).map(([n, d, r]) => el('tr', {}, el('th', { scope: 'row' }, el('und-code', {}, n)), el('td', {}, d), el('td', {}, r))));
    if (!body.children.length) body.append(el('tr', {}, el('td', { colspan: '3' }, 'No event matches.')));
  };
  renderEvents();
  search.addEventListener('input', renderEvents);
}
{
  const outline = document.querySelector('.tpl-documentation-technical und-outline');
  const items = [...document.querySelectorAll('.tpl-documentation-technical__article section > und-heading[id]')].map((h) => ({ id: h.id, label: h.textContent.trim(), level: 2 }));
  if (outline) outline.items = items;
}
