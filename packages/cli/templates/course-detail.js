/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const root = document.querySelector('.tpl-course-detail');
if (root) {
  const $ = (s) => root.querySelector(s);
  const toast = (text) => {
    const n = document.createElement('und-toast');
    n.textContent = text;
    $('und-toaster').append(n);
  };
  const start = new Date(2026, 2, 2);
  const finish = (pace) => {
    const weeks = Math.max(1, Math.ceil(42 / pace));
    const d = new Date(start);
    d.setDate(d.getDate() + weeks * 7);
    return `At ${pace} h/week: ${weeks} ${weeks === 1 ? 'week' : 'weeks'}, finish around ${d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}`;
  };
  const pace = $('[data-pace]');
  const paint = () => { $('[data-finish]').textContent = finish(Number(pace.value) || 7); };
  pace.addEventListener('input', paint);
  pace.addEventListener('change', paint);
  paint();
  $('[data-mode]').addEventListener('change', (e) => {
    const cohort = e.currentTarget.value === 'cohort';
    $('[data-self]').hidden = cohort;
    $('[data-cohort]').hidden = !cohort;
  });
  $('[data-enrol]').addEventListener('click', () => toast(`Demo: enrolment would start here (${$('[data-mode]').value === 'cohort' ? 'cohort' : 'self-paced'})`));
  $('[data-free]').addEventListener('click', () => toast('Demo: lesson one would play here'));
  for (const b of root.querySelectorAll('[data-helpful]')) {
    b.addEventListener('click', () => {
      const on = b.toggleAttribute('data-voted');
      b.querySelector('span').textContent = `Helpful (${Number(b.dataset.count) + (on ? 1 : 0)})`;
      b.setAttribute('aria-pressed', String(on));
    });
  }
}
