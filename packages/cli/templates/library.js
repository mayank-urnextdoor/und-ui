/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const root = document.querySelector('.tpl-library');
if (root) {
  const groups = [...root.querySelectorAll('[data-group]')];
  const search = root.querySelector('[data-search]');
  const topic = root.querySelector('[data-topic]');
  const sort = root.querySelector('[data-sort]');
  const empty = root.querySelector('[data-empty]');
  const live = root.querySelector('[data-live]');
  const order = {
    az: (a, b) => a.dataset.name.localeCompare(b.dataset.name),
    za: (a, b) => b.dataset.name.localeCompare(a.dataset.name),
    new: (a, b) => Number(b.dataset.id) - Number(a.dataset.id),
  };
  const apply = () => {
    const query = (search.value ?? '').trim().toLowerCase();
    const all = (topic.value || 'All') === 'All';
    let shown = 0;
    for (const group of groups) {
      const list = group.querySelector('ul');
      const items = [...list.children].sort(order[sort.value] || order.az);
      list.append(...items);
      let count = 0;
      for (const item of items) {
        const match = (all || item.dataset.topic === topic.value) && (item.dataset.name + ' ' + item.textContent).toLowerCase().includes(query);
        item.hidden = !match;
        if (match) count += 1;
      }
      group.hidden = count === 0;
      group.querySelector('[data-title]').hidden = !all;
      shown += count;
    }
    empty.hidden = shown > 0;
    live.textContent = `${shown} ${shown === 1 ? 'topic' : 'topics'} shown`;
  };
  search.addEventListener('input', apply);
  topic.addEventListener('change', apply);
  sort.addEventListener('change', apply);
  root.querySelector('[data-clear]').addEventListener('click', () => {
    search.value = '';
    topic.value = 'All';
    apply();
  });
  apply();
}
