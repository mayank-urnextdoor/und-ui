/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const PROVIDERS = {
  'sharma-textiles.in': 'Google Workspace',
  'bharatpay.co.in': 'Microsoft Entra ID',
  'dakshin-logistics.com': 'Okta',
};
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const root = document.querySelector('.tpl-login-sso');
if (root) {
  const steps = root.querySelectorAll('[data-step]');
  const email = root.querySelector('[data-email]');
  const password = root.querySelector('[data-password]');
  const forgot = root.querySelector('[data-forgot]');
  const show = (name) => {
    for (const step of steps) step.hidden = step.dataset.step !== name;
  };
  email.addEventListener('input', () => {
    const valid = EMAIL.test(email.value);
    for (const button of root.querySelectorAll('[data-continue]')) button.disabled = !valid;
  });
  const next = () => {
    if (!EMAIL.test(email.value)) return;
    const provider = PROVIDERS[email.value.split('@')[1].toLowerCase()];
    for (const node of root.querySelectorAll('[data-email-echo]')) node.textContent = email.value;
    if (provider) {
      for (const node of root.querySelectorAll('[data-provider-name]')) node.textContent = provider;
      root.querySelector('[data-provider-avatar]').name = provider;
      show('sso');
    } else {
      show('password');
    }
  };
  root.querySelector('[data-step="email"]').addEventListener('submit', (event) => {
    event.preventDefault();
    next();
  });
  root.querySelector('[data-sso]').addEventListener('click', next);
  for (const back of root.querySelectorAll('[data-back]')) {
    back.addEventListener('click', () => {
      password.error = '';
      forgot.hidden = true;
      show('email');
    });
  }
  root.querySelector('[data-redirect]').addEventListener('click', (event) => {
    event.currentTarget.loading = true;
  });
  root.querySelector('[data-step="password"]').addEventListener('submit', (event) => {
    event.preventDefault();
    const submit = event.currentTarget.querySelector('und-button[type="submit"]');
    const fail = () => {
      password.error = 'Incorrect password. Try again.';
      forgot.hidden = false;
    };
    if (!password.value) {
      fail();
      return;
    }
    submit.loading = true;
    setTimeout(() => {
      submit.loading = false;
      fail();
    }, 1500);
  });
  password.addEventListener('input', () => {
    password.error = '';
    forgot.hidden = true;
  });
}
