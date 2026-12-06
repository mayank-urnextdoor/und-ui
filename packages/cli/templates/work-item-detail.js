/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const root = document.querySelector('.tpl-work-item-detail');
if (root) {
  const boxes = [...root.querySelectorAll('[data-sub]')];
  const progress = root.querySelector('[data-progress]');
  for (const box of boxes) {
    box.addEventListener('change', () => {
      progress.value = boxes.filter((item) => item.checked).length;
    });
  }
  const form = root.querySelector('[data-comment]');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const field = form.querySelector('und-textarea');
    const text = (field.value ?? '').trim();
    if (!text) return;
    const item = document.createElement('li');
    const avatar = document.createElement('und-avatar');
    avatar.setAttribute('name', 'Asha Rao');
    avatar.setAttribute('size', 'sm');
    const body = document.createElement('div');
    const author = document.createElement('strong');
    author.textContent = 'Asha Rao';
    const paragraph = document.createElement('p');
    paragraph.textContent = text;
    body.append(author, ' ', 'just now', paragraph);
    item.append(avatar, body);
    root.querySelector('[data-feed]').append(item);
    field.value = '';
  });
}
