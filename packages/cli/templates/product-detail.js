/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const root = document.querySelector('.tpl-product-detail');
if (root) {
  const hero = root.querySelector('[data-hero]');
  const thumbs = root.querySelectorAll('.tpl-product-detail__thumb');
  for (const thumb of thumbs) {
    thumb.addEventListener('click', () => {
      for (const other of thumbs) other.setAttribute('aria-pressed', String(other === thumb));
      hero.dataset.variant = thumb.dataset.variant;
    });
  }
  // The glaze picker recolours the illustration.
  root.querySelector('[data-glaze]').addEventListener('change', (event) => {
    root.dataset.glaze = event.target.value;
  });
  const toaster = root.querySelector('und-toaster');
  for (const button of root.querySelectorAll('[data-toast]')) {
    button.addEventListener('click', () => {
      const note = document.createElement('und-toast');
      note.textContent = button.dataset.toast;
      toaster.append(note);
    });
  }
}
