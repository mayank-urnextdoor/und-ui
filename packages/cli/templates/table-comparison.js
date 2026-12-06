/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const root = document.querySelector('.tpl-table-comparison');
if (root) {
  for (const box of root.querySelectorAll('[data-toggle]')) {
    box.addEventListener('change', () => {
      for (const cell of root.querySelectorAll('[data-plan]')) {
        if (cell.dataset.plan === box.dataset.toggle) cell.hidden = !box.checked;
      }
    });
  }
  const best = root.querySelector('[data-best]');
  best.addEventListener('change', () => root.toggleAttribute('data-marking', best.checked));
}
