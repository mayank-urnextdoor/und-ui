/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const root = document.querySelector('.tpl-shell-top-nav');
if (root) {
  const toaster = root.querySelector('und-toaster');
  for (const button of root.querySelectorAll('[data-toast]')) {
    button.addEventListener('click', () => {
      const note = document.createElement('und-toast');
      note.textContent = button.dataset.toast;
      toaster.append(note);
    });
  }
}
