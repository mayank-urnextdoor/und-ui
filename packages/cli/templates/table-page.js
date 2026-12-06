/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const root = document.querySelector('.tpl-table-page');
if (root) {
  const $ = (s) => root.querySelector(s);
  const inr = (n) => `${Math.round(n).toLocaleString('en-IN')} INR`;
  // [item, category, basis, qty, unit, rate]
  const LINES = [
    ['Compute, 4 vCPU nodes', 'Compute', 'Usage', 2160, 'hours', 4.2],
    ['Compute, GPU burst', 'Compute', 'Usage', 96, 'hours', 38],
    ['Managed Kubernetes control plane', 'Compute', 'Fixed', 1, 'month', 6500],
    ['Object storage', 'Storage', 'Usage', 4200, 'GB', 1.9],
    ['Block storage, SSD', 'Storage', 'Usage', 1800, 'GB', 6.4],
    ['Backups and snapshots', 'Storage', 'Usage', 2600, 'GB', 1.1],
    ['Outbound data transfer', 'Network', 'Usage', 3100, 'GB', 5.6],
    ['Load balancer', 'Network', 'Fixed', 2, 'units', 1450],
    ['Static IP addresses', 'Network', 'Fixed', 5, 'units', 240],
    ['Business support plan', 'Support', 'Fixed', 1, 'month', 9900],
    ['Premium onboarding', 'Support', 'Fixed', 1, 'one-off', 12000],
    ['Monitoring and alerts', 'Compute', 'Usage', 5400000, 'events', 0.0012],
  ].map(([item, cat, basis, qty, unit, rate], i) => ({ id: i, item, cat, basis, qty, unit, rate, amount: Math.round(qty * rate), disputed: false }));
  const CATS = ['All', 'Compute', 'Storage', 'Network', 'Support'];
  const body = $('[data-body]');
  const el = (tag, attrs = {}, ...kids) => { const n = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v === true ? '' : v); n.append(...kids); return n; };
  const toaster = $('und-toaster');
  const toast = (text) => { const n = el('und-toast', {}, text); toaster.append(n); };
  const grand = LINES.reduce((s, l) => s + l.amount, 0);
  for (const c of CATS) $('[data-cat]').append(el('und-segmented-control-item', { value: c.toLowerCase(), label: c }));
  const rows = LINES.map((l) => {
    const tr = el('tr', { 'data-id': l.id });
    const name = el('th', { scope: 'row', 'data-sort-value': l.item }, l.item);
    const calc = `${l.qty.toLocaleString('en-IN')} ${l.unit} x ${l.rate} INR`;
    tr.append(name, el('td', {}, l.cat), el('td', {}, el('und-badge', { size: 'sm', variant: 'soft', tone: l.basis === 'Fixed' ? 'neutral' : 'info' }, l.basis)),
      el('td', {}, calc),
      el('td', { 'data-sort-value': String(l.amount) }, el('span', { class: 'tpl-table-page__share' }, el('und-progress', { value: String(Math.round((l.amount / grand) * 1000) / 10), label: `${l.item} share of invoice`, size: 'sm' }), `${((l.amount / grand) * 100).toFixed(1)}%`)),
      el('td', { 'data-numeric': true, 'data-sort-value': String(l.amount), 'data-amount': true }, inr(l.amount)),
      el('td', {}, el('und-more-menu', { 'trigger-label': `Actions for ${l.item}` }, el('und-menu-item', { value: 'dispute' }, 'Dispute this line'), el('und-menu-item', { value: 'copy' }, 'Copy line details'))));
    body.append(tr);
    return tr;
  });
  const state = () => ({ q: ($('[data-search]').value ?? '').trim().toLowerCase(), cat: $('[data-cat]').value || 'all', basis: $('[data-basis]').value });
  const render = () => {
    const { q, cat, basis } = state();
    let sub = 0; let shown = 0;
    LINES.forEach((l, i) => {
      const on = (!q || l.item.toLowerCase().includes(q)) && (cat === 'all' || l.cat.toLowerCase() === cat) && (!basis || l.basis === basis);
      rows[i].toggleAttribute('data-hidden', !on);
      if (on) { sub += l.amount; shown++; }
    });
    const filtered = Boolean(q) || cat !== 'all' || Boolean(basis);
    $('[data-partial]').hidden = !filtered || shown === 0;
    $('[data-empty]').hidden = shown > 0; $('und-table').hidden = shown === 0;
    $('[data-t="sub"]').textContent = inr(sub);
    $('[data-t="gst"]').textContent = inr(sub * 0.18);
    $('[data-t="total"]').textContent = inr(sub * 1.18) + (filtered ? ' (partial)' : '');
  };
  $('[data-search]').addEventListener('input', render);
  $('[data-cat]').addEventListener('change', render);
  $('[data-basis]').addEventListener('change', render);
  root.addEventListener('click', (e) => {
    if (e.target.closest('[data-clear]')) { $('[data-search]').value = ''; $('[data-cat]').value = 'all'; $('[data-basis]').value = ''; render(); return; }
    const n = e.target.closest('[data-note]'); if (n) toast(n.dataset.note);
  });
  const dialog = $('[data-dialog]');
  let target = null;
  body.addEventListener('und-select', (e) => {
    const l = LINES[Number(e.target.closest('tr').dataset.id)];
    if (e.detail.value === 'copy') { navigator.clipboard?.writeText(`${l.item}: ${inr(l.amount)}`).then(() => toast('Copied'), () => toast('Could not copy')); return; }
    target = l; $('[data-dispute-item]').textContent = `${l.item}, ${inr(l.amount)}`;
    dialog.querySelector('[data-f=reason]').value = ''; dialog.querySelector('[data-f=reason]').error = ''; dialog.open = true;
  });
  $('[data-cancel]').addEventListener('click', () => { dialog.open = false; });
  $('[data-submit]').addEventListener('click', () => {
    const r = dialog.querySelector('[data-f=reason]');
    if (!r.value) { r.error = 'Choose a reason'; return; }
    dialog.open = false;
    const cell = rows[target.id].querySelector('th');
    if (!target.disputed) { target.disputed = true; cell.append(' ', el('und-badge', { size: 'sm', variant: 'soft', tone: 'warning' }, 'Disputed')); }
    toast('Dispute submitted. We reply within 2 working days.');
  });
  render();
}
