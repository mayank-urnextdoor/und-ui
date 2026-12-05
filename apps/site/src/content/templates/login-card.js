/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const root = document.querySelector('.tpl-login-card');
if (root) {
  const form = root.querySelector('form');
  const password = root.querySelector('[data-password]');
  const forgot = root.querySelector('[data-forgot]');
  const submit = root.querySelector('und-button[type="submit"]');
  const toaster = root.querySelector('und-toaster');
  const fail = () => {
    password.error = 'Incorrect password. Try again.';
    forgot.hidden = false;
  };
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = root.querySelector('und-text-field[type="email"]').value;
    if (!email || !password.value) { fail(); return; }
    submit.loading = true;
    setTimeout(() => { submit.loading = false; fail(); }, 1500);
  });
  password.addEventListener('input', () => { password.error = ''; forgot.hidden = true; });
  for (const button of root.querySelectorAll('[data-provider]')) {
    button.addEventListener('click', () => {
      const note = document.createElement('und-toast');
      note.textContent = `Demo: ${button.dataset.provider} sign-in would start here`;
      toaster?.append(note);
    });
  }
}
