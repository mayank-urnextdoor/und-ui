/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const root = document.querySelector('.tpl-login');
if (root) {
  const form = root.querySelector('form');
  const error = root.querySelector('[data-error]');
  const submit = root.querySelector('und-button[type="submit"]');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = root.querySelector('[data-email]').value;
    const password = root.querySelector('[data-password]').value;
    error.hidden = Boolean(email && password);
    if (!error.hidden) return;
    submit.loading = true;
    setTimeout(() => {
      submit.loading = false;
    }, 1500);
  });
}
