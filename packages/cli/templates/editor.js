/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const root = document.querySelector('.tpl-editor');
if (root) {
  const $ = (s) => root.querySelector(s);
  const ALIGN = [['left', 'Left'], ['center', 'Center'], ['right', 'Right']];
  const VARIANT = [['primary', 'Primary'], ['outline', 'Secondary'], ['ghost', 'Ghost']];
  const SIZE = [['sm', 'Small'], ['md', 'Medium'], ['lg', 'Large']];
  // field: [key, label, kind, options?]
  const TYPES = {
    hero: { label: 'Hero', icon: 'layout-template', make: () => ({ heading: 'Handloom for every festival', sub: 'Sarees, stoles and kurtas made by weavers across India.', button: 'Shop the sale', variant: 'primary', size: 'md', align: 'center' }), fields: [['heading', 'Heading', 'text'], ['sub', 'Subheading', 'area'], ['button', 'Button label', 'text'], ['variant', 'Variant', 'select', VARIANT], ['align', 'Alignment', 'select', ALIGN]] },
    features: { label: 'Features', icon: 'star', make: () => ({ heading: 'Why shop with us', a: 'Free delivery above 2,000 INR', b: '7 day easy returns', c: 'Pay by UPI, card or cash', align: 'left' }), fields: [['heading', 'Heading', 'text'], ['a', 'Feature one', 'text'], ['b', 'Feature two', 'text'], ['c', 'Feature three', 'text'], ['align', 'Alignment', 'select', ALIGN]] },
    cards: { label: 'Cards', icon: 'layout-grid', make: () => ({ heading: 'Best sellers', a: 'Kasavu saree', b: 'Cotton kurta', c: 'Brass diya set', align: 'left' }), fields: [['heading', 'Heading', 'text'], ['a', 'Card one', 'text'], ['b', 'Card two', 'text'], ['c', 'Card three', 'text'], ['align', 'Alignment', 'select', ALIGN]] },
    cta: { label: 'CTA', icon: 'megaphone', make: () => ({ heading: 'Sale ends Sunday', sub: 'Extra 10% off with code NABH10.', button: 'Claim the offer', variant: 'primary', size: 'lg', align: 'center' }), fields: [['heading', 'Heading', 'text'], ['sub', 'Description', 'area'], ['button', 'Button label', 'text'], ['variant', 'Variant', 'select', VARIANT], ['size', 'Size', 'select', SIZE], ['align', 'Alignment', 'select', ALIGN]] },
    text: { label: 'Text', icon: 'text', make: () => ({ heading: 'Our story', sub: 'We started in a one-room shop in Kochi and now work with over 200 weavers.', align: 'left' }), fields: [['heading', 'Heading', 'text'], ['sub', 'Description', 'area'], ['align', 'Alignment', 'select', ALIGN]] },
  };
  const el = (tag, attrs = {}, ...kids) => { const n = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v === true ? '' : v); n.append(...kids); return n; };
  const toast = (t) => $('und-toaster').append(el('und-toast', {}, t));
  let blocks = []; let nextId = 1; let selected = null;
  const past = []; const future = [];
  const snap = () => JSON.stringify({ blocks, nextId });
  const commit = () => { past.push(snap()); if (past.length > 50) past.shift(); future.length = 0; };
  const restore = (s) => { const o = JSON.parse(s); blocks = o.blocks; nextId = o.nextId; if (!blocks.some((b) => b.id === selected)) selected = null; render(); };
  const add = (type) => { commit(); const b = { id: nextId++, type, ...TYPES[type].make() }; blocks.push(b); selected = b.id; render(); $('[data-tabs]').value = 'props'; };
  for (const t of ['hero', 'features', 'cards', 'cta', 'text']) { const b = el('und-button', { variant: 'outline', tone: 'neutral', size: 'sm', 'data-add': t }, el('und-icon', { slot: 'icon', name: TYPES[t].icon }), TYPES[t].label); $('[data-palette]').append(el('li', {}, b)); }
  blocks = [{ id: nextId++, type: 'hero', ...TYPES.hero.make() }, { id: nextId++, type: 'features', ...TYPES.features.make() }, { id: nextId++, type: 'cta', ...TYPES.cta.make() }];

  const tool = (name, label, icon, id) => el('und-button', { variant: 'ghost', tone: name === 'delete' ? 'danger' : 'neutral', size: 'sm', 'icon-only': true, label, 'data-tool': name, 'data-id': id }, el('und-icon', { name: icon }));
  const renderCanvas = () => {
    const canvas = $('[data-canvas]');
    canvas.replaceChildren();
    blocks.forEach((b, i) => {
      const box = el('div', { class: 'tpl-editor__block', 'data-type': b.type, 'data-align': b.align, 'data-block': b.id, tabindex: '0', role: 'group', 'aria-label': `${TYPES[b.type].label} block` });
      if (b.id === selected) box.setAttribute('data-selected', '');
      box.append(el('div', { class: 'tpl-editor__tools' }, tool('up', 'Move up', 'arrow-up', b.id), tool('down', 'Move down', 'arrow-down', b.id), tool('delete', 'Delete', 'trash-2', b.id)));
      if (i === 0) box.querySelector('[data-tool=up]').setAttribute('disabled', '');
      box.append(el(b.type === 'hero' ? 'h2' : 'h3', {}, b.heading));
      if (b.sub) box.append(el('p', {}, b.sub));
      if (b.type === 'features' || b.type === 'cards') box.append(el('div', { class: 'tpl-editor__cols' }, ...[b.a, b.b, b.c].map((t) => el('div', { class: b.type === 'cards' ? 'tpl-editor__card' : '' }, b.type === 'features' ? el('und-icon', { name: 'circle-check', size: 'sm' }) : '', el('span', {}, t)))));
      if (b.button) box.append(el('und-button', { variant: b.variant, size: b.size ?? 'md', tone: 'primary', tabindex: '-1' }, b.button));
      canvas.append(box);
    });
    $('[data-empty]').hidden = blocks.length > 0;
    $('[data-undo]').toggleAttribute('data-off', past.length === 0); $('[data-redo]').toggleAttribute('data-off', future.length === 0);
  };
  const render = () => { renderCanvas(); renderProps(); };
  const renderProps = () => {
    const form = $('[data-props]');
    const b = blocks.find((x) => x.id === selected);
    $('[data-none]').hidden = Boolean(b); form.hidden = !b;
    form.replaceChildren();
    if (!b) return;
    for (const [key, label, kind, options] of TYPES[b.type].fields) {
      let f;
      if (kind === 'select') { const sel = el('select'); for (const [v, l] of options) { const o = el('option', { value: v }, l); if (b[key] === v) o.selected = true; sel.append(o); } f = el('und-select', { label, size: 'sm', 'data-key': key }, sel); }
      else f = el(kind === 'area' ? 'und-textarea' : 'und-text-field', { label, size: 'sm', rows: '3', 'data-key': key, value: b[key] ?? '' });
      form.append(f);
    }
  };
  let typing = false;
  $('[data-props]').addEventListener('input', (e) => {
    const f = e.target.closest('[data-key]'); const b = blocks.find((x) => x.id === selected);
    if (!f || !b || f.localName === 'und-select') return;
    if (!typing) { commit(); typing = true; }
    b[f.dataset.key] = f.value ?? '';
    renderCanvas();
  });
  $('[data-props]').addEventListener('change', (e) => {
    typing = false;
    const f = e.target.closest('[data-key]'); const b = blocks.find((x) => x.id === selected);
    if (!f || !b) return;
    if (f.localName === 'und-select' && b[f.dataset.key] !== f.value) { commit(); b[f.dataset.key] = f.value; render(); }
  });
  root.addEventListener('click', (e) => {
    const a = e.target.closest('[data-add]'); if (a) { add(a.dataset.add); return; }
    const t = e.target.closest('[data-tool]');
    if (t) {
      const i = blocks.findIndex((b) => b.id === Number(t.dataset.id));
      commit();
      if (t.dataset.tool === 'delete') { blocks.splice(i, 1); selected = null; }
      else { const j = t.dataset.tool === 'up' ? i - 1 : i + 1; if (j < 0 || j >= blocks.length) { past.pop(); return; } [blocks[i], blocks[j]] = [blocks[j], blocks[i]]; }
      render(); return;
    }
    const box = e.target.closest('[data-block]');
    if (box && !$('[data-canvas]').hasAttribute('data-preview')) { selected = Number(box.dataset.block); render(); $('[data-tabs]').value = 'props'; }
  });
  root.addEventListener('keydown', (e) => { const box = e.target.closest?.('[data-block]'); if (box && (e.key === 'Enter' || e.key === ' ') && e.target === box) { e.preventDefault(); selected = Number(box.dataset.block); render(); $(`[data-block="${selected}"]`)?.focus(); } });
  $('[data-undo]').addEventListener('click', () => { if (!past.length) return; future.push(snap()); restore(past.pop()); });
  $('[data-redo]').addEventListener('click', () => { if (!future.length) return; past.push(snap()); restore(future.pop()); });
  $('[data-viewport]').addEventListener('und-change', (e) => { const v = e.detail.value[0]; if (v) $('[data-canvas]').setAttribute('data-viewport-size', v); });
  $('[data-preview]').addEventListener('change', (e) => { $('[data-canvas]').toggleAttribute('data-preview', e.target.checked ?? $('[data-preview]').checked); });
  $('[data-publish]').addEventListener('click', () => {
    if (!blocks.length) { toast('Add at least one block before publishing.'); return; }
    const s = $('[data-pubstate]'); s.textContent = 'Published'; s.setAttribute('tone', 'success');
    toast(`${$('[data-page-title]').value || 'Your page'} is published with ${blocks.length} blocks.`);
  });
  render();
}
