/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
for (const root of document.querySelectorAll('.tpl-canvas-editor')) {
  const buttons = [...root.querySelectorAll('[data-layer]')];
  const objects = [...root.querySelectorAll('[data-obj]')];
  const frame = root.querySelector('[data-frame]');
  const name = root.querySelector('[data-prop="name"]');
  const select = (btn) => {
    for (const b of buttons) b.setAttribute('aria-pressed', String(b === btn));
    for (const o of objects) o.toggleAttribute('data-active', o.dataset.obj === btn.dataset.layer);
    if (name) name.value = btn.textContent;
  };
  for (const b of buttons) b.addEventListener('click', () => select(b));
  select(buttons[0]);
  name?.addEventListener('input', () => {
    const on = buttons.find((b) => b.getAttribute('aria-pressed') === 'true');
    if (on) on.textContent = name.value;
  });
  root.querySelector('[data-zoom]')?.addEventListener('input', (e) => {
    const v = Number(e.target.value);
    frame.style.setProperty('--tpl-zoom', String(v / 100));
  });
  root.querySelector('[data-opacity]')?.addEventListener('input', (e) => {
    const on = objects.find((o) => o.hasAttribute('data-active'));
    const v = Number(e.target.value);
    if (on) on.style.setProperty('opacity', String(v / 100));
  });
}
