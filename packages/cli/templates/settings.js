/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const root = document.querySelector('.tpl-settings');
if (root) {
  const toaster = root.querySelector('und-toaster');
  const say = (text) => {
    const note = document.createElement('und-toast');
    note.textContent = text;
    toaster.append(note);
  };
  for (const form of root.querySelectorAll('form[data-save]')) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const next = form.querySelector('[data-new]');
      if (next) {
        const again = form.querySelector('[data-confirm]');
        next.error = next.value.length < 8 ? 'Use at least 8 characters.' : '';
        again.error = next.value !== again.value ? 'The passwords do not match.' : '';
        if (next.error || again.error) return;
      }
      say(form.dataset.save);
    });
  }
  for (const item of root.querySelectorAll('[data-section]')) {
    item.addEventListener('click', (event) => {
      event.preventDefault();
      say(`Demo: ${item.dataset.section} settings would open here`);
    });
  }
  // Picking a search result moves focus to that setting.
  root.querySelector('[data-search]').addEventListener('change', (event) => {
    const field = root.querySelector(`[data-key="${CSS.escape(event.target.value)}"]`);
    if (field) {
      field.scrollIntoView({ block: 'center' });
      field.focus();
    }
  });
}
