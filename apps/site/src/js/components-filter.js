// Progressive enhancement for /components: reveal the filter box and hide non-matching cards.
const box = document.querySelector('[data-comp-filter]');
if (box) {
  const input = box.querySelector('input');
  const status = box.querySelector('[data-comp-status]');
  const empty = document.querySelector('[data-comp-empty]');
  const cats = [...document.querySelectorAll('[data-comp-cat]')];
  box.hidden = false;
  const run = () => {
    const q = input.value.trim().toLowerCase();
    let shown = 0;
    for (const cat of cats) {
      let n = 0;
      for (const card of cat.querySelectorAll('[data-comp-card]')) {
        const hit = !q || card.dataset.name.includes(q);
        card.hidden = !hit;
        if (hit) n++;
      }
      cat.hidden = n === 0;
      shown += n;
    }
    if (empty) empty.hidden = shown > 0;
    status.textContent = q ? `${shown} ${shown === 1 ? 'component' : 'components'} found` : '';
  };
  input.addEventListener('input', run);
}
