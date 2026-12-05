/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const root = document.querySelector('.tpl-settings-sidebar');
if (root) {
  const toaster = root.querySelector('und-toaster');
  const say = (text) => {
    const note = document.createElement('und-toast');
    note.textContent = text;
    toaster.append(note);
  };

  // Section switching from the sidebar.
  const items = root.querySelectorAll('[data-nav]');
  for (const item of items) {
    item.addEventListener('click', (event) => {
      event.preventDefault();
      for (const other of items) other.current = other === item;
      for (const panel of root.querySelectorAll('[data-panel]')) {
        panel.hidden = panel.dataset.panel !== item.dataset.nav;
      }
      root.querySelector(`[data-panel="${item.dataset.nav}"] und-heading`)?.focus?.();
    });
  }
  for (const item of root.querySelectorAll('[data-demo]')) {
    item.addEventListener('click', (event) => {
      event.preventDefault();
      say(`Demo: ${item.dataset.demo} settings would open here`);
    });
  }

  // Editable rows: one open at a time.
  const close = (row) => {
    row.classList.remove('is-editing');
    row.querySelector('form').hidden = true;
  };
  for (const row of root.querySelectorAll('[data-row]')) {
    const form = row.querySelector('form');
    const value = row.querySelector('[data-value]');
    const input = row.querySelector('[data-input]');
    row.querySelector('[data-edit]').addEventListener('click', (event) => {
      event.preventDefault();
      for (const open of root.querySelectorAll('[data-row].is-editing')) close(open);
      row.classList.add('is-editing');
      form.hidden = false;
      input.focus();
    });
    row.querySelector('[data-cancel]').addEventListener('click', () => close(row));
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const text = input.value || value.dataset.empty || '';
      value.textContent = text;
      close(row);
    });
  }
}
