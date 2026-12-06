/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const root = document.querySelector('.tpl-theme-showcase');
if (root) {
  let bag = 0;
  const badge = root.querySelector('[data-bag]');
  for (const button of root.querySelectorAll('[data-add]')) {
    button.addEventListener('click', () => {
      bag += 1;
      badge.textContent = `${bag} in bag`;
    });
  }
  root.querySelector('[data-news]').addEventListener('submit', (event) => {
    event.preventDefault();
    root.querySelector('[data-news-status]').textContent = 'Thanks, check your inbox for the code (demo).';
  });
}
