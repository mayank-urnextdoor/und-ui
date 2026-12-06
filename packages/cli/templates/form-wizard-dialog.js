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

const root = document.querySelector('.tpl-form-wizard-dialog');
if (root) {
  const dialog = root.querySelector('und-dialog');
  const rules = [
    [
      ['name', (v) => need('Name the report.')(v) || (v.trim().length < 3 ? 'Use at least 3 characters.' : '')],
      ['sections', (v) => (v.length ? '' : 'Choose at least one section.')],
    ],
    [
      [
        'recipients',
        (v) => {
          const list = v.split(/[\s,;]+/).filter(Boolean);
          if (!list.length) return 'Add at least one recipient.';
          const bad = list.find((a) => !emailOk(a));
          return bad ? `"${bad}" is not an email address.` : '';
        },
      ],
      ['time', need('Choose a send time.')],
    ],
    [],
  ];
  const check = createChecker(root, rules);
  const wizard = linear({
    root,
    check,
    panels: [...root.querySelectorAll('[data-step]')],
    stepper: root.querySelector('und-stepper'),
    back: root.querySelector('[data-back]'),
    next: root.querySelector('[data-next]'),
    onShow: (i) => {
      root.querySelector('[data-next]').textContent = i === 2 ? 'Schedule report' : 'Continue';
    },
    finish: () => {
      const li = document.createElement('li');
      const text = document.createElement('div');
      const title = document.createElement('und-text');
      title.setAttribute('block', '');
      title.textContent = check.get('name');
      const detail = document.createElement('und-text');
      detail.setAttribute('block', '');
      detail.setAttribute('size', 'sm');
      detail.setAttribute('tone', 'muted');
      const count = check.get('recipients').split(/[\s,;]+/).filter(Boolean).length;
      detail.textContent = `${check.get('frequency')}, ${check.get('day')} at ${check.get('time')}, ${count} ${count === 1 ? 'recipient' : 'recipients'}`;
      text.append(title, detail);
      const badge = document.createElement('und-badge');
      badge.setAttribute('tone', 'info');
      badge.setAttribute('variant', 'soft');
      badge.setAttribute('size', 'sm');
      badge.textContent = 'New';
      li.append(text, badge);
      root.querySelector('[data-list]').prepend(li);
      dialog.open = false;
      const note = document.createElement('und-toast');
      note.textContent = `Scheduled "${check.get('name')}"`;
      root.querySelector('und-toaster')?.append(note);
      wizard.show(0);
    },
  });
  root.querySelector('[data-cancel]').addEventListener('click', () => {
    dialog.open = false;
  });
}
