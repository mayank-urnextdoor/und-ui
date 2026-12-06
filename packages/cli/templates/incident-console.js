/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const NEXT = { investigating: 'mitigated', mitigated: 'resolved' };
const LABEL = { investigating: 'Investigating', mitigated: 'Mitigated', resolved: 'Resolved' };
const ACTION = { investigating: 'Mark as mitigated', mitigated: 'Mark as resolved' };

const root = document.querySelector('.tpl-incident-console');
if (root) {
  const rows = [...root.querySelectorAll('[data-incident]')];
  const groups = root.querySelectorAll('[data-group]');
  const empty = root.querySelector('[data-empty]');
  const search = root.querySelector('[data-search]');
  const filter = root.querySelector('[data-filter]');
  const pane = root.querySelector('.tpl-incident-console__inspector');
  const advance = pane.querySelector('[data-advance]');
  let selected = rows[0];

  const show = (row) => {
    selected = row;
    for (const other of rows) other.setAttribute('aria-pressed', String(other === row));
    pane.querySelector('[data-title]').textContent = row.querySelector('.tpl-incident-console__row-title').textContent;
    const severity = pane.querySelector('[data-severity]');
    severity.textContent = row.dataset.sev;
    severity.tone = row.dataset.tone;
    pane.querySelector('[data-state]').textContent = LABEL[row.dataset.status];
    for (const key of ['service', 'commander', 'started', 'impact']) {
      pane.querySelector(`und-metadata-item[data-${key}]`).textContent = row.dataset[key];
    }
    advance.hidden = !NEXT[row.dataset.status];
    advance.textContent = ACTION[row.dataset.status] ?? '';
  };

  const apply = () => {
    const query = (search.value ?? '').trim().toLowerCase();
    const status = filter.value;
    for (const row of rows) {
      const match = row.textContent.toLowerCase().includes(query) && (status === 'all' || row.dataset.status === status);
      row.parentElement.hidden = !match;
    }
    for (const group of groups) group.hidden = !group.querySelector('li:not([hidden])');
    empty.hidden = [...groups].some((group) => !group.hidden);
  };

  for (const row of rows) row.addEventListener('click', () => show(row));
  search.addEventListener('input', apply);
  filter.addEventListener('change', apply);
  advance.addEventListener('click', () => {
    const next = NEXT[selected.dataset.status];
    if (!next) return;
    selected.dataset.status = next;
    root.querySelector(`[data-group="${next}"] ul`).append(selected.parentElement);
    const li = document.createElement('li');
    const a = document.createElement('und-text');
    a.setAttribute('size', 'sm'); a.setAttribute('weight', 'medium'); a.setAttribute('block', '');
    a.textContent = `Marked as ${LABEL[next].toLowerCase()}`;
    const b = document.createElement('und-text');
    b.setAttribute('size', 'xs'); b.setAttribute('tone', 'muted');
    b.textContent = `${new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false })} · ${selected.dataset.service}`;
    li.append(a, b);
    pane.querySelector('.tpl-incident-console__timeline').append(li);
    show(selected);
    apply();
  });

  const toaster = root.querySelector('und-toaster');
  for (const button of root.querySelectorAll('[data-toast]')) {
    button.addEventListener('click', () => {
      const note = document.createElement('und-toast');
      note.textContent = button.dataset.toast;
      toaster.append(note);
    });
  }
}
