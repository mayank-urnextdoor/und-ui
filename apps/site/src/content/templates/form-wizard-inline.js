/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
for (const root of document.querySelectorAll('.tpl-form-wizard-inline')) {
  const sections = [...root.querySelectorAll('details')];
  root.querySelector('[data-next]')?.addEventListener('click', () => {
    const at = sections.findIndex((s) => s.open);
    sections.forEach((s, k) => { s.open = k === at + 1; });
  });
}
