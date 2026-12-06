/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const root = document.querySelector('.tpl-documentation-design');
if (root) {
  const outline = root.querySelector('und-outline');
  outline.items = [...root.querySelectorAll('und-heading[level="2"][id]')].map((h) => ({ id: h.id, label: h.textContent.trim(), level: 2 }));
  const toaster = document.createElement('und-toaster');
  root.append(toaster);
  const toast = (text) => { const n = document.createElement('und-toast'); n.textContent = text; toaster.append(n); };
  // Each swatch becomes a button that copies its token name.
  for (const li of root.querySelectorAll('.tpl-documentation-design__swatches li')) {
    const name = li.textContent.trim();
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'tpl-documentation-design__copy';
    button.setAttribute('aria-label', `Copy the token name ${name}`);
    button.append(...li.childNodes);
    li.append(button);
    button.addEventListener('click', () => {
      const token = `--und-color-${name.toLowerCase().replace(/\s+/g, '-')}`;
      navigator.clipboard?.writeText(token).then(() => toast(`Copied ${token}`), () => toast('Could not copy the token'));
    });
  }
}
