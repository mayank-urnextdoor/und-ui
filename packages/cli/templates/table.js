/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const root = document.querySelector('.tpl-table');
if (root) {
  const table = root.querySelector('und-table');
  const note = root.querySelector('[data-note]');
  for (const button of root.querySelectorAll('[data-bulk]')) {
    button.addEventListener('click', () => {
      const checked = [...root.querySelectorAll('input[data-select-row]:checked')];
      if (button.dataset.bulk === 'delete') {
        for (const box of checked) box.closest('tr').remove();
        table.querySelector('input[data-select-all]').checked = false;
        note.textContent = `Deleted ${checked.length} orders (demo).`;
      } else {
        note.textContent = `Exported ${checked.length} orders (demo).`;
      }
    });
  }
}
