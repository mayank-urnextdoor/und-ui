/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
for (const root of document.querySelectorAll('.tpl-file-explorer')) {
  const cols = [...root.querySelectorAll('[data-cols] > ul')];
  const title = root.querySelector('[data-title]');
  const info = root.querySelector('[data-info]');
  const crumb = root.querySelector('[data-crumb]');
  const open = (item) => {
    const list = item.closest('ul');
    const at = cols.indexOf(list);
    for (const it of list.children) it.setAttribute('aria-selected', String(it === item));
    cols.forEach((col, k) => { if (k > at) col.hidden = true; });
    const child = item.dataset.children && root.querySelector('#' + item.dataset.children);
    if (child) child.hidden = false;
    title.textContent = item.dataset.name;
    info.textContent = item.dataset.meta;
    crumb.textContent = item.dataset.name;
  };
  root.addEventListener('click', (e) => { const it = e.target.closest('[role="option"]'); if (it) open(it); });
  root.addEventListener('keydown', (e) => {
    const it = e.target.closest('[role="option"]');
    if (!it) return;
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(it); }
    if (e.key === 'ArrowDown' && it.nextElementSibling) { e.preventDefault(); it.nextElementSibling.focus(); }
    if (e.key === 'ArrowUp' && it.previousElementSibling) { e.preventDefault(); it.previousElementSibling.focus(); }
  });
  root.querySelector('[data-density]')?.addEventListener('change', (e) => {
    root.dataset.density = e.target.value || 'list';
  });
}
