/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const root = document.querySelector('.tpl-library');
if (root) {
  const items = [...root.querySelectorAll('[data-item]')];
  const search = root.querySelector('[data-search]');
  const topic = root.querySelector('[data-topic]');
  const empty = root.querySelector('[data-empty]');
  const live = root.querySelector('[data-live]');
  const apply = () => {
    const query = (search.value ?? '').trim().toLowerCase();
    let shown = 0;
    for (const item of items) {
      const match = (topic.value === 'All' || item.dataset.topic === topic.value) && item.dataset.name.toLowerCase().includes(query);
      item.hidden = !match;
      if (match) shown += 1;
    }
    empty.hidden = shown > 0;
    live.textContent = `${shown} ${shown === 1 ? 'topic' : 'topics'} shown`;
  };
  search.addEventListener('input', apply);
  topic.addEventListener('change', apply);
  root.querySelector('[data-clear]').addEventListener('click', () => {
    search.value = '';
    topic.value = 'All';
    apply();
  });
}
