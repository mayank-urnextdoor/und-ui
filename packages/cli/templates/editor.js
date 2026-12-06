/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
for (const root of document.querySelectorAll('.tpl-editor')) {
  const canvas = root.querySelector('[data-canvas]');
  const field = root.querySelector('[data-prop="text"]');
  const tabs = root.querySelector('und-tabs');
  const selected = () => canvas.querySelector('[data-selected]');
  const label = (block) => block.firstElementChild;
  const select = (block) => {
    for (const b of canvas.children) b.toggleAttribute('data-selected', b === block);
    if (block && field) field.value = label(block).textContent;
  };
  canvas.addEventListener('click', (e) => {
    const block = e.target.closest('[data-kind]');
    if (!block) return;
    select(block);
    if (tabs) tabs.value = 'props';
  });
  canvas.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const block = e.target.closest('[data-kind]');
    if (block) { e.preventDefault(); select(block); }
  });
  root.addEventListener('click', (e) => {
    const target = e.target.closest('[data-add],[data-move],[data-remove]');
    if (!target) return;
    const cur = selected();
    if (target.dataset.add) {
      const tpl = root.querySelector('template[data-tpl="' + target.dataset.add + '"]');
      const node = tpl.content.firstElementChild.cloneNode(true);
      canvas.append(node);
      select(node);
    } else if (cur && target.dataset.move === 'up' && cur.previousElementSibling) {
      cur.previousElementSibling.before(cur);
    } else if (cur && target.dataset.move === 'down' && cur.nextElementSibling) {
      cur.nextElementSibling.after(cur);
    } else if (cur && target.hasAttribute('data-remove')) {
      const next = cur.nextElementSibling || cur.previousElementSibling;
      cur.remove();
      select(next);
    }
  });
  field?.addEventListener('input', () => {
    const cur = selected();
    if (cur) label(cur).textContent = field.value;
  });
}
