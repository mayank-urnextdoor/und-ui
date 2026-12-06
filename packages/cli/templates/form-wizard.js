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

const root = document.querySelector('.tpl-form-wizard');
if (root) {
  const PRICE = { starter: 0, growth: 799, scale: 1499 };
  const ADDON = { sso: 4000, audit: 1500, support: 2500 };
  const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
  const rules = [
    [
      ['name', (v) => need('Enter a workspace name.')(v) || (v.trim().length < 3 ? 'Use at least 3 characters.' : '')],
      ['slug', (v) => need('Enter a URL.')(v) || (/^[a-z0-9-]{3,30}$/.test(v) ? '' : 'Use 3 to 30 lowercase letters, digits or hyphens.')],
      ['region', need('Choose a region.')],
    ],
    [
      [
        'emails',
        (v) => {
          const list = v.split(/[\s,;]+/).filter(Boolean);
          const bad = list.find((a) => !emailOk(a));
          if (bad) return `"${bad}" is not an email address.`;
          return list.length > 10 ? 'Add at most 10 addresses.' : '';
        },
      ],
    ],
    [
      ['plan', need('Choose a plan.')],
      ['seats', (v, get) => (!v || v < 1 ? 'Enter at least 1 seat.' : get('plan') === 'starter' && v > 5 ? 'Starter includes up to 5 seats. Choose Growth for more.' : '')],
      ['gstin', (v) => (!v.trim() || /^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(v.trim()) ? '' : 'Enter a valid 15-character GSTIN, or leave it empty.')],
    ],
    [['terms', need('Accept the terms to create the workspace.')]],
  ];
  const check = createChecker(root, rules);
  const total = () => {
    const seats = Number(check.get('seats')) || 0;
    const addons = check.el('addons').value.reduce((n, k) => n + (ADDON[k] ?? 0), 0);
    return PRICE[check.get('plan')] * seats + addons;
  };
  // Keep the URL in step with the name until the person edits the URL themselves.
  let slugTouched = false;
  check.el('slug').addEventListener('input', () => {
    slugTouched = true;
  });
  check.el('name').addEventListener('input', () => {
    if (!slugTouched) check.el('slug').value = check.get('name').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  });
  linear({
    root,
    check,
    panels: [...root.querySelectorAll('[data-step]')],
    stepper: root.querySelector('und-stepper'),
    back: root.querySelector('[data-back]'),
    next: root.querySelector('[data-next]'),
    skip: root.querySelector('[data-skip]'),
    optional: [1],
    onShow: (i) => {
      root.querySelector('[data-next]').textContent = i === 3 ? 'Create workspace' : 'Continue';
      if (i === 3) root.querySelector('[data-total]').textContent = `${inr.format(total())} a month`;
    },
    finish: () => {
      for (const p of root.querySelectorAll('[data-step]')) p.hidden = true;
      root.querySelector('[data-done]').hidden = false;
      root.querySelector('[data-done-text]').textContent = `${check.get('name')} is ready at terrace.app/${check.get('slug')}.`;
      root.querySelector('[data-foot]').hidden = true;
    },
  });
}
