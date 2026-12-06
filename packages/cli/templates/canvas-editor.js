/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const root = document.querySelector('.tpl-canvas-editor');
if (root) {
  const frame = root.querySelector('[data-frame]');
  const tree = root.querySelector('[data-layers]');
  const frameItem = tree.querySelector('und-tree-item[value="frame"]');
  const toaster = root.querySelector('und-toaster');
  const PROPS = ['x', 'y', 'w', 'rot', 'opacity', 'blur', 'radius', 'size', 'weight', 'align'];
  const FILL = { ink: 'ink', terracotta: 'terracotta', saffron: 'saffron', sage: 'sage', blue: 'blue', paper: 'paper' };
  const model = new Map(); // id -> { el, item, kind, name, text, fill, visible, locked, exists, props }
  let selected = null;
  let zoom = 1;
  let counter = 0;
  const past = [];
  const future = [];

  const toast = (text) => {
    const note = document.createElement('und-toast');
    note.textContent = text;
    toaster?.append(note);
  };
  const num = (el, name) => Number.parseFloat(getComputedStyle(el).getPropertyValue(`--${name}`)) || 0;

  const register = (el, item, name) => {
    const props = {};
    for (const p of PROPS) props[p] = num(el, p);
    props.align = getComputedStyle(el).getPropertyValue('--align').trim() || 'center';
    model.set(el.dataset.obj, { el, item, kind: el.dataset.kind, name, text: el.textContent, fill: el.dataset.fill ?? '', visible: true, locked: false, exists: true, props });
  };
  for (const el of frame.querySelectorAll('[data-obj]')) {
    const item = tree.querySelector(`und-tree-item[value="${el.dataset.obj}"]`);
    register(el, item, item.querySelector('[data-label]').textContent);
  }

  const render = (o) => {
    const { el, props } = o;
    for (const p of PROPS) el.style.setProperty(`--${p}`, String(props[p]));
    el.toggleAttribute('data-hidden', !o.visible || !o.exists);
    el.toggleAttribute('data-locked', o.locked);
    if (o.fill) el.dataset.fill = o.fill;
    else el.removeAttribute('data-fill');
    if (o.kind === 'text') el.textContent = o.text;
    o.item.querySelector('[data-label]').textContent = o.name;
    o.item.hidden = !o.exists;
  };
  const snapshot = () => JSON.stringify([...model].map(([id, o]) => [id, o.name, o.text, o.fill, o.visible, o.locked, o.exists, o.props]));
  const restore = (json) => {
    for (const [id, name, text, fill, visible, locked, exists, props] of JSON.parse(json)) Object.assign(model.get(id), { name, text, fill, visible, locked, exists, props });
    for (const o of model.values()) render(o);
    if (selected && !model.get(selected).exists) select(null);
    else sync();
  };
  const commit = (label) => {
    past.push(snapshot());
    if (past.length > 80) past.shift();
    future.length = 0;
    root.querySelector('[data-history]').textContent = label;
  };
  const undo = () => {
    if (!past.length) return;
    future.push(snapshot());
    restore(past.pop());
    root.querySelector('[data-history]').textContent = 'Undone';
  };
  const redo = () => {
    if (!future.length) return;
    past.push(snapshot());
    restore(future.pop());
    root.querySelector('[data-history]').textContent = 'Redone';
  };

  const field = (name) => root.querySelector(`[data-prop="${name}"]`);
  const sync = () => {
    const o = selected && model.get(selected);
    for (const m of model.values()) m.el.toggleAttribute('data-active', m === o);
    root.querySelector('[data-selection]').textContent = o ? `${o.name} selected (${o.kind})` : 'Nothing selected';
    root.querySelector('[data-kindlabel]').textContent = o ? `${o.kind.toUpperCase()} LAYER` : 'NO SELECTION';
    for (const f of root.querySelectorAll('[data-prop]')) f.disabled = !o;
    root.querySelector('[data-text-only]').hidden = !o || o.kind !== 'text';
    for (const b of root.querySelectorAll('[data-swatch]')) b.setAttribute('aria-pressed', String(!!o && o.fill === b.dataset.swatch));
    if (!o) return;
    field('name').value = o.name;
    field('visible').checked = o.visible;
    field('locked').checked = o.locked;
    for (const p of ['x', 'y', 'w']) field(p).value = Math.round(o.props[p] * 10) / 10;
    for (const p of ['rot', 'opacity', 'blur', 'radius', 'size']) field(p).value = o.props[p];
    field('weight').querySelector('select').value = String(o.props.weight);
    field('align').value = o.props.align;
    field('text').value = o.text;
    tree.querySelectorAll('und-tree-item').forEach((i) => {
      i.selected = i.getAttribute('value') === selected;
    });
  };
  const select = (id) => {
    selected = id;
    sync();
  };

  tree.addEventListener('und-select', (e) => {
    const id = e.detail.value[0];
    selected = id && id !== 'frame' ? id : null;
    sync();
  });
  // Dragging moves a layer in percent of the artboard, whatever the zoom.
  const startDrag = (e, o) => {
    const rect = frame.getBoundingClientRect();
    const before = snapshot();
    const start = { x: e.clientX, y: e.clientY, px: o.props.x, py: o.props.y };
    let moved = false;
    const move = (ev) => {
      moved = true;
      o.props.x = start.px + ((ev.clientX - start.x) / rect.width) * 100;
      o.props.y = start.py + ((ev.clientY - start.y) / rect.height) * 100;
      render(o);
      field('x').value = Math.round(o.props.x * 10) / 10;
      field('y').value = Math.round(o.props.y * 10) / 10;
    };
    const up = () => {
      removeEventListener('pointermove', move);
      removeEventListener('pointerup', up);
      if (moved) {
        past.push(before);
        future.length = 0;
        root.querySelector('[data-history]').textContent = `Moved ${o.name}`;
      }
    };
    addEventListener('pointermove', move);
    addEventListener('pointerup', up);
  };
  const bind = (id, o) => {
    o.el.addEventListener('pointerdown', (e) => {
      select(id);
      if (!o.locked) startDrag(e, o);
    });
  };
  for (const [id, o] of model) bind(id, o);

  // Inspector fields write to the selected layer.
  const edit = (apply, label) => {
    const o = selected && model.get(selected);
    if (!o) return;
    commit(label);
    apply(o);
    render(o);
  };
  for (const p of ['x', 'y', 'w', 'rot', 'opacity', 'blur', 'radius', 'size']) {
    field(p).addEventListener('change', () => edit((o) => { o.props[p] = Number(field(p).value) || 0; }, `Changed ${p}`));
    field(p).addEventListener('input', () => {
      const o = selected && model.get(selected);
      if (o) { o.props[p] = Number(field(p).value) || 0; render(o); }
    });
  }
  field('name').addEventListener('change', () => edit((o) => { o.name = field('name').value || o.name; }, 'Renamed layer'));
  field('text').addEventListener('change', () => edit((o) => { o.text = field('text').value; }, 'Edited text'));
  field('text').addEventListener('input', () => { const o = selected && model.get(selected); if (o) { o.text = field('text').value; render(o); } });
  field('weight').addEventListener('change', () => edit((o) => { o.props.weight = Number(field('weight').querySelector('select').value); }, 'Changed weight'));
  field('align').addEventListener('change', () => edit((o) => { o.props.align = field('align').value; }, 'Changed alignment'));
  field('visible').addEventListener('change', () => edit((o) => { o.visible = field('visible').checked; }, 'Toggled visibility'));
  field('locked').addEventListener('change', () => edit((o) => { o.locked = field('locked').checked; }, 'Toggled lock'));
  for (const b of root.querySelectorAll('[data-swatch]')) b.addEventListener('click', () => { edit((o) => { o.fill = FILL[b.dataset.swatch]; }, 'Changed fill'); sync(); });

  // Adding, duplicating and deleting layers.
  const add = (kind, preset) => {
    counter += 1;
    const id = `new${counter}`;
    const el = document.createElement('div');
    el.className = 'tpl-canvas-editor__art';
    el.dataset.obj = id;
    el.dataset.kind = kind;
    frame.append(el);
    const item = document.createElement('und-tree-item');
    item.setAttribute('value', id);
    const icon = document.createElement('und-icon');
    icon.slot = 'icon';
    icon.setAttribute('name', kind === 'text' ? 'type' : 'square');
    const label = document.createElement('span');
    label.dataset.label = '';
    item.append(icon, label);
    frameItem.prepend(item);
    el.style.setProperty('--x', '20');
    el.style.setProperty('--y', '40');
    el.style.setProperty('--w', kind === 'text' ? '60' : '30');
    register(el, item, preset.name);
    const o = model.get(id);
    Object.assign(o, { text: preset.text ?? '', fill: preset.fill });
    Object.assign(o.props, { x: 20, y: 40, w: kind === 'text' ? 60 : 30, size: preset.size ?? 6, weight: preset.weight ?? 600, radius: preset.radius ?? 0 });
    bind(id, o);
    o.exists = false;
    commit(`Added ${preset.name}`);
    o.exists = true;
    render(o);
    select(id);
  };
  const PRESETS = {
    heading: ['text', { name: 'Heading', text: 'New heading', size: 7, weight: 700, fill: 'paper' }],
    body: ['text', { name: 'Body text', text: 'Write something here', size: 3.6, weight: 400, fill: 'paper' }],
    circle: ['shape', { name: 'Circle', fill: 'sage', radius: 50 }],
    rect: ['shape', { name: 'Rectangle', fill: 'blue', radius: 4 }],
    ring: ['shape', { name: 'Ring', fill: 'terracotta', radius: 50 }],
  };
  for (const b of root.querySelectorAll('[data-add]')) b.addEventListener('click', () => add(...PRESETS[b.dataset.add]));
  const duplicate = () => {
    const o = selected && model.get(selected);
    if (!o) return;
    add(o.kind, { name: `${o.name} copy`, text: o.text, fill: o.fill, size: o.props.size, weight: o.props.weight, radius: o.props.radius });
    const copy = model.get(selected);
    Object.assign(copy.props, o.props, { x: o.props.x + 4, y: o.props.y + 4 });
    render(copy);
  };
  const remove = () => {
    const o = selected && model.get(selected);
    if (!o) return;
    commit(`Deleted ${o.name}`);
    o.exists = false;
    render(o);
    select(null);
  };
  const order = (dir) => {
    const o = selected && model.get(selected);
    if (!o) return;
    const sib = dir > 0 ? o.el.nextElementSibling : o.el.previousElementSibling;
    if (!sib) return;
    if (dir > 0) sib.after(o.el);
    else sib.before(o.el);
    root.querySelector('[data-history]').textContent = dir > 0 ? 'Brought forward' : 'Sent backward';
  };

  // Zoom.
  const setZoom = (z) => {
    zoom = Math.min(2, Math.max(0.4, Math.round(z * 10) / 10));
    frame.style.setProperty('--tpl-zoom', String(zoom));
    root.querySelector('[data-zoomlabel]').textContent = `${Math.round(zoom * 100)}%`;
  };
  const ACTIONS = {
    undo, redo, duplicate, delete: remove, forward: () => order(1), backward: () => order(-1),
    'add-text': () => add(...PRESETS.heading), 'add-shape': () => add(...PRESETS.rect),
    'zoom-in': () => setZoom(zoom + 0.1), 'zoom-out': () => setZoom(zoom - 0.1), fit: () => setZoom(1), 'zoom-100': () => setZoom(1),
    export: () => toast(`Demo: exporting ${field('format').querySelector('select').value} at ${field('scale').querySelector('select').value}`),
    save: () => toast('Demo: a copy would be saved'), new: () => toast('Demo: a new poster would open'), 'dup-doc': () => toast('Demo: the document would be duplicated'),
    help: () => toast('Arrow keys nudge, Delete removes, Ctrl+Z undoes'), about: () => toast('Studio, a UND UI canvas template'),
  };
  for (const b of root.querySelectorAll('[data-act]')) b.addEventListener('click', () => ACTIONS[b.dataset.act]());
  for (const b of root.querySelectorAll('[data-export]')) b.addEventListener('click', ACTIONS.export);
  root.querySelector('.tpl-canvas-editor__bar').addEventListener('und-select', (e) => ACTIONS[e.detail.value]?.());

  // Keyboard: arrows nudge, Delete removes, Ctrl+Z and Ctrl+Y undo and redo.
  root.addEventListener('keydown', (e) => {
    if (e.target.closest('input, textarea, select, und-text-field, und-textarea, und-number-input, und-select, und-slider')) return;
    const mod = e.ctrlKey || e.metaKey;
    if (mod && e.key.toLowerCase() === 'z') { e.preventDefault(); (e.shiftKey ? redo : undo)(); return; }
    if (mod && e.key.toLowerCase() === 'y') { e.preventDefault(); redo(); return; }
    const o = selected && model.get(selected);
    if (!o) return;
    if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); remove(); return; }
    const step = e.shiftKey ? 5 : 1;
    const move = { ArrowLeft: ['x', -step], ArrowRight: ['x', step], ArrowUp: ['y', -step], ArrowDown: ['y', step] }[e.key];
    if (move && !o.locked) {
      e.preventDefault();
      commit(`Nudged ${o.name}`);
      o.props[move[0]] += move[1];
      render(o);
      sync();
    }
  });
  frame.setAttribute('tabindex', '0');
  frame.setAttribute('aria-label', 'Artboard. Arrow keys move the selected layer.');
  select('headline');
}
