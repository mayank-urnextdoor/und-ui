/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const root = document.querySelector('.tpl-login-split');
if (root) {
  const form = root.querySelector('[data-form]');
  const password = root.querySelector('[data-password]');
  const forgot = root.querySelector('[data-forgot]');
  const submit = form.querySelector('und-button[type="submit"]');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!root.querySelector('[data-email]').value || !password.value) {
      password.error = 'Incorrect password. Try again.';
      forgot.hidden = false;
      return;
    }
    submit.loading = true;
    setTimeout(() => {
      submit.loading = false;
      form.hidden = true;
      root.querySelector('[data-signup]').hidden = true;
      root.querySelector('[data-success]').hidden = false;
    }, 1500);
  });
  password.addEventListener('input', () => {
    password.error = '';
    forgot.hidden = true;
  });
  for (const button of root.querySelectorAll('[data-provider]')) {
    button.addEventListener('click', () => {
      const note = document.createElement('und-toast');
      note.textContent = `Demo: ${button.dataset.provider} sign-in would start here`;
      root.querySelector('und-toaster').append(note);
    });
  }
}
