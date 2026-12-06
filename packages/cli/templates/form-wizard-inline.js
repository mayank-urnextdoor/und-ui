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

const root = document.querySelector('.tpl-form-wizard-inline');
if (root) {
  const sections = [...root.querySelectorAll('details[data-step]')];
  const back = root.querySelector('[data-back]');
  const next = root.querySelector('[data-next]');
  const alert = root.querySelector('[data-alert]');
  const MEMORY = { lint: 1, unit: 2, build: 3, e2e: 4 };
  const RUNNER = { small: 2, medium: 4, large: 8 };
  const rules = [
    [['repo', need('Choose a repository.')]],
    [
      ['triggers', (v) => (v.length ? '' : 'Pick at least one trigger.')],
      ['checks', (v, get) => {
        if (!v.length) return 'Pick at least one check.';
        const need4 = Math.max(...v.map((k) => MEMORY[k]));
        return need4 > RUNNER[get('runner')] ? `The selected checks need ${need4} GB. Choose a larger runner.` : '';
      }],
    ],
    [],
    [],
    [],
    [],
  ];
  const check = createChecker(root, rules);
  const labelOf = (name, v) => root.querySelector(`[data-field="${name}"] [value="${v}"]`)?.getAttribute('label') ?? v;
  const lines = [
    () => labelOf('repo', check.get('repo')),
    () => `${check.get('triggers').length} triggers, ${check.get('checks').length} checks, ${check.get('runner')} runner`,
    () => 'Connected',
    () => 'Project inspected',
    () => 'Trial run passed',
    () => 'Enabled',
  ];
  let index = 0;
  let timer = 0;
  let trialSeconds = 0;
  const setSummary = (i, text) => {
    sections[i].querySelector('[data-summary]').textContent = text;
  };
  const resetAuto = (from) => {
    clearTimeout(timer);
    sections.forEach((s, i) => {
      if (i < from || !s.hasAttribute('data-auto')) return;
      setSummary(i, 'Runs automatically');
      for (const li of s.querySelectorAll('[data-task]')) {
        li.removeAttribute('data-state');
        li.querySelector('und-status-dot').setAttribute('tone', 'neutral');
      }
    });
  };
  const show = (n) => {
    index = n;
    sections.forEach((s, i) => {
      s.open = i === n;
    });
    root.querySelector('[data-progress]').textContent = `Step ${n + 1} of ${sections.length}`;
    const auto = sections[n].hasAttribute('data-auto');
    back.disabled = n === 0 || auto;
    next.hidden = auto;
    next.textContent = n === sections.length - 1 ? 'Enable pipeline' : 'Continue';
    if (n === sections.length - 1) summarise(root, check);
    if (auto) runAuto(n);
  };
  const runAuto = (n) => {
    const tasks = [...sections[n].querySelectorAll('[data-task]')];
    let k = 0;
    const step = () => {
      if (k > 0) {
        tasks[k - 1].dataset.state = 'done';
        tasks[k - 1].querySelector('und-status-dot').setAttribute('tone', 'success');
      }
      if (k === tasks.length) {
        setSummary(n, lines[n]());
        if (n === 4) trialSeconds = 38 + n;
        root.querySelector('[data-trial]').textContent = String(trialSeconds);
        timer = setTimeout(() => show(n + 1), 500);
        return;
      }
      tasks[k].dataset.state = 'running';
      tasks[k].querySelector('und-status-dot').setAttribute('tone', 'accent');
      k += 1;
      timer = setTimeout(step, 700);
    };
    step();
  };
  const attempt = () => {
    const errors = check.run(index);
    check.paint(index, errors);
    const first = Object.keys(errors)[0];
    alert.hidden = !first;
    if (first) {
      root.querySelector('[data-alert-text]').textContent = errors[first];
      check.el(first)?.focus();
      return false;
    }
    return true;
  };
  next.addEventListener('click', () => {
    if (!attempt()) return;
    setSummary(index, lines[index]());
    if (index === sections.length - 1) {
      for (const s of sections) s.open = false;
      root.querySelector('[data-foot]').hidden = true;
      root.querySelector('[data-done]').hidden = false;
      return;
    }
    show(index + 1);
  });
  back.addEventListener('click', () => {
    alert.hidden = true;
    resetAuto(index - 1);
    show(index - 1);
  });
  // A finished step can be re-entered from its header; everything automatic after it starts again.
  for (const [i, s] of sections.entries()) {
    s.querySelector('summary').addEventListener('click', (e) => {
      e.preventDefault();
      if (i >= index || s.hasAttribute('data-auto')) return;
      clearTimeout(timer);
      resetAuto(i);
      alert.hidden = true;
      show(i);
    });
  }
  root.addEventListener('change', () => {
    if (!alert.hidden) attempt();
  });
  show(0);
}
