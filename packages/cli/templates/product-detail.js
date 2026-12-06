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
  const say = (text) => {
    const note = document.createElement('und-toast');
    note.textContent = text;
    toaster.append(note);
  };
  root.querySelector('[data-add]').addEventListener('click', () => {
    const qty = Math.max(1, Number(root.querySelector('.tpl-product-detail__qty').value) || 1);
    const label = (control) => control.querySelector(`und-segmented-control-item[value="${control.value}"]`)?.getAttribute('label') ?? control.value;
    say(`Added ${qty} x Khurja Mug & Plate Set (${label(root.querySelector('[data-glaze]'))}, ${label(root.querySelector('[data-finish]'))}) to your cart (demo)`);
  });
  for (const button of root.querySelectorAll('[data-toast]')) {
    button.addEventListener('click', () => {
      say(button.dataset.toast);
    });
  }
}
