/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
for (const root of document.querySelectorAll('.tpl-form-wizard-dialog')) {
  const panels = [...root.querySelectorAll('[data-step]')];
  const stepper = root.querySelector('und-stepper');
  const back = root.querySelector('[data-back]');
  const next = root.querySelector('[data-next]');
  let index = 0;
  const show = (n) => {
    index = Math.max(0, Math.min(panels.length - 1, n));
    panels.forEach((p, k) => { p.hidden = k !== index; });
    if (stepper) stepper.current = index;
    if (back) back.disabled = index === 0;
    if (next) next.textContent = index === panels.length - 1 ? 'Create project' : 'Continue';
  };
  back?.addEventListener('click', () => show(index - 1));
  next?.addEventListener('click', () => show(index + 1));
  stepper?.addEventListener('und-step-select', (e) => { e.preventDefault(); show(e.detail.index ?? index); });
  show(0);
}
