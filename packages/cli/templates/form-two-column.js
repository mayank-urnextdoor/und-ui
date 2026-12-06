/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const root = document.querySelector('.tpl-form-two-column');
if (root) {
  const form = root.querySelector('form');
  const done = root.querySelector('[data-done]');
  const problem = root.querySelector('[data-problem]');
  const submit = form.querySelector('und-button[type="submit"]');
  const fields = [...form.querySelectorAll('und-text-field, und-textarea, und-select')];
  const check = (f) => {
    const v = String(f.value ?? '').trim();
    if (f.hasAttribute('required') && !v) return 'This field is required';
    if (v && f.getAttribute('type') === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'Enter a valid email address';
    if (v && f.getAttribute('type') === 'tel' && !/^(\+91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}$/.test(v)) return 'Enter a valid Indian mobile number';
    return '';
  };
  form.addEventListener('input', (e) => { const f = e.target.closest?.('und-text-field, und-textarea, und-select'); if (f && f.error) f.error = ''; });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let first = null;
    for (const f of fields) { const msg = check(f); f.error = msg; if (msg && !first) first = f; }
    problem.hidden = !first;
    if (first) { first.scrollIntoView({ block: 'center' }); first.focus?.(); return; }
    submit.loading = true;
    setTimeout(() => {
      submit.loading = false;
      const name = String(fields[0].value ?? '').trim().split(' ')[0] || 'there';
      root.querySelector('[data-done-text]').textContent = `Thank you, ${name}. A member of the team will reply to ${String(fields[1].value).trim()} within one working day.`;
      form.hidden = true;
      done.hidden = false;
    }, 900);
  });
  root.querySelector('[data-again]').addEventListener('click', () => {
    form.reset();
    for (const f of fields) { f.value = ''; f.error = ''; }
    form.hidden = false;
    done.hidden = true;
  });
}
