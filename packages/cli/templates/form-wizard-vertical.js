/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const emailOk = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(s).trim());
const NOTE_ONLY = new Set(['und-checkbox', 'und-switch', 'und-file-input']);
const read = (el) => {
  if (!el) return '';
  if (el.localName === 'und-checkbox' || el.localName === 'und-switch') return el.checked;
  if (el.localName === 'und-file-input') return el.files.length;
  return el.value ?? '';
};
const empty = (v) => v === '' || v === null || v === undefined || v === false || v === 0 || (Array.isArray(v) && v.length === 0);
const need = (message) => (v) => (empty(typeof v === 'string' ? v.trim() : v) ? message : '');

function createChecker(root, rules) {
  const el = (name) => root.querySelector(`[data-field="${name}"]`);
  const get = (name) => read(el(name));
  const run = (step) => {
    const out = {};
    for (const [name, test] of rules[step]) {
      if (out[name]) continue;
      const message = test(get(name), get);
      if (message) out[name] = message;
    }
    return out;
  };
  const paint = (step, errors) => {
    for (const [name] of rules[step]) {
      const target = el(name);
      const message = errors[name] ?? '';
      if (target && !NOTE_ONLY.has(target.localName)) target.error = message;
      const note = root.querySelector(`[data-error-for="${name}"]`);
      if (note) {
        note.textContent = message;
        note.hidden = !message;
      }
    }
  };
  return { el, get, run, paint };
}

// Writes each [data-sum="field"] with a readable value of that field.
function summarise(root, check) {
  for (const out of root.querySelectorAll('[data-sum]')) {
    const name = out.dataset.sum;
    const target = check.el(name);
    let v = check.get(name);
    if (target?.localName === 'und-radio-group') v = target.querySelector(`und-radio[value="${v}"]`)?.getAttribute('label') ?? v;
    if (Array.isArray(v)) v = v.length ? v.map((x) => target?.querySelector(`[value="${x}"]`)?.getAttribute('label') ?? x).join(', ') : 'None';
    if (typeof v === 'boolean') v = v ? 'Yes' : 'No';
    out.textContent = String(v).trim() || 'Not provided';
  }
}
function linear({ root, check, panels, stepper, back, next, skip, onShow, finish, optional = [] }) {
  const steps = stepper ? [...stepper.querySelectorAll('und-step')] : [];
  const attempted = new Set();
  let index = 0;
  const refresh = () => {
    panels.forEach((_, i) => {
      const errors = attempted.has(i) ? check.run(i) : {};
      check.paint(i, errors);
      if (steps[i]) steps[i].status = Object.keys(errors).length ? 'error' : undefined;
    });
  };
  const show = (n) => {
    index = Math.max(0, Math.min(panels.length - 1, n));
    panels.forEach((p, k) => {
      p.hidden = k !== index;
    });
    if (stepper) stepper.current = index;
    if (back) back.disabled = index === 0;
    if (skip) skip.hidden = !optional.includes(index);
    if (index === panels.length - 1) summarise(root, check);
    onShow?.(index);
  };
  const advance = () => {
    attempted.add(index);
    refresh();
    const problems = Object.keys(check.run(index));
    if (problems.length) {
      check.el(problems[0])?.focus();
      return false;
    }
    if (index === panels.length - 1) finish();
    else show(index + 1);
    return true;
  };
  back?.addEventListener('click', () => show(index - 1));
  next?.addEventListener('click', advance);
  skip?.addEventListener('click', () => {
    attempted.delete(index);
    refresh();
    show(index + 1);
  });
  stepper?.addEventListener('und-step-select', (e) => {
    e.preventDefault();
    const target = e.detail.index;
    if (target === undefined || target === index) return;
    if (target < index) return show(target);
    while (index < target) if (!advance()) return;
  });
  root.addEventListener('input', refresh);
  root.addEventListener('change', refresh);
  show(0);
  return { show, advance, get index() { return index; } };
}

const root = document.querySelector('.tpl-form-wizard-vertical');
if (root) {
  const PAN = /^[A-Z]{5}\d{4}[A-Z]$/;
  const GSTIN = /^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;
  const rules = [
    [
      ['name', need('Enter the registered company name.')],
      ['gstin', (v) => need('Enter the GSTIN.')(v) || (GSTIN.test(v.trim().toUpperCase()) ? '' : 'A GSTIN has 15 characters, for example 29ABCDE1234F1Z5.')],
      ['pan', (v, get) => {
        const p = v.trim().toUpperCase();
        if (!p) return 'Enter the PAN.';
        if (!PAN.test(p)) return 'A PAN is 5 letters, 4 digits and 1 letter, for example ABCDE1234F.';
        const g = get('gstin').trim().toUpperCase();
        return GSTIN.test(g) && g.slice(2, 12) !== p ? 'This PAN does not match the one inside the GSTIN.' : '';
      }],
      ['year', (v) => (/^\d{4}$/.test(v.trim()) && Number(v) >= 1950 && Number(v) <= new Date().getFullYear() ? '' : 'Enter a year between 1950 and this year.')],
    ],
    [
      ['contact', need('Enter the contact person.')],
      ['phone', (v) => need('Enter a mobile number.')(v) || (/^[6-9]\d{9}$/.test(v.replace(/[\s-]/g, '').replace(/^\+?91/, '')) ? '' : 'Enter a 10-digit Indian mobile number.')],
      ['email', (v) => need('Enter an email address.')(v) || (emailOk(v) ? '' : 'Enter a valid email address.')],
      ['address', need('Enter the registered address.')],
      ['city', need('Enter the city.')],
      ['state', need('Choose a state.')],
      ['pin', (v) => need('Enter the PIN code.')(v) || (/^[1-9]\d{5}$/.test(v.trim()) ? '' : 'A PIN code has 6 digits and does not start with 0.')],
    ],
    [
      ['gstdoc', need('Upload the GST registration certificate.')],
      ['pandoc', need('Upload the PAN card.')],
      ['current', need('Confirm the documents are current.')],
    ],
    [
      ['holder', need('Enter the account holder name.')],
      ['account', (v) => need('Enter the account number.')(v) || (/^\d{9,18}$/.test(v.trim()) ? '' : 'An account number has 9 to 18 digits.')],
      ['account2', (v, get) => need('Re-enter the account number.')(v) || (v.trim() === get('account').trim() ? '' : 'The account numbers do not match.')],
      ['ifsc', (v) => need('Enter the IFSC.')(v) || (/^[A-Z]{4}0[A-Z0-9]{6}$/.test(v.trim().toUpperCase()) ? '' : 'An IFSC has 11 characters: 4 letters, a zero, then 6 letters or digits.')],
    ],
    [['terms', need('Agree to the vendor terms to submit.')]],
  ];
  const check = createChecker(root, rules);
  const guides = [...root.querySelectorAll('[data-guide]')];
  linear({
    root,
    check,
    panels: [...root.querySelectorAll('[data-step]')],
    stepper: root.querySelector('und-stepper'),
    back: root.querySelector('[data-back]'),
    next: root.querySelector('[data-next]'),
    onShow: (i) => {
      guides.forEach((g, k) => {
        g.hidden = k !== i;
      });
      root.querySelector('[data-next]').textContent = i === 4 ? 'Submit application' : 'Continue';
    },
    finish: () => {
      for (const p of root.querySelectorAll('[data-step]')) p.hidden = true;
      root.querySelector('[data-foot]').hidden = true;
      root.querySelector('[data-done]').hidden = false;
      root.querySelector('[data-done-text]').textContent = `${check.get('name')} is in the queue. The verification team replies within two working days.`;
    },
  });
}
