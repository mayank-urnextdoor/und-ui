/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const root = document.querySelector('.tpl-table-inbox');
if (root) {
  const rows = [...root.querySelectorAll('[data-body] tr')];
  const reader = root.querySelector('.tpl-table-inbox__reader');
  const composer = root.querySelector('[data-composer]');
  const sent = root.querySelector('[data-sent]');
  for (const row of rows) {
    const button = row.querySelector('button');
    button.addEventListener('click', () => {
      for (const other of rows) other.querySelector('button').setAttribute('aria-pressed', String(other === row));
      row.removeAttribute('data-unread');
      for (const key of ['subject', 'from', 'when', 'body']) reader.querySelector(`[data-${key}]`).textContent = row.dataset[key];
      composer.hidden = true;
      sent.textContent = '';
    });
  }
  root.querySelector('[data-reply]').addEventListener('click', () => {
    composer.hidden = false;
    composer.querySelector('und-textarea').focus();
  });
  root.querySelector('[data-cancel]').addEventListener('click', () => {
    composer.hidden = true;
  });
  composer.addEventListener('submit', (event) => {
    event.preventDefault();
    composer.hidden = true;
    sent.textContent = 'Reply sent (demo).';
  });
}
