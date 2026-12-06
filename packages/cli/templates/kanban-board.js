/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const root = document.querySelector('.tpl-kanban-board');
if (root) {
  const lanes = [...root.querySelectorAll('[data-lane]')];
  const status = root.querySelector('[data-status]');
  let dragging = null;
  const count = () => {
    for (const lane of lanes) lane.querySelector('[data-count]').textContent = String(lane.querySelectorAll('[data-card]').length);
  };
  const move = (card, lane) => {
    lane.querySelector('[data-cards]').append(card);
    count();
    status.textContent = `Moved "${card.querySelector('.tpl-kanban-board__card-title').textContent}" to ${lane.querySelector('h2').textContent}.`;
  };
  const wire = (card) => {
    card.addEventListener('dragstart', () => {
      dragging = card;
      card.dataset.dragging = '';
    });
    card.addEventListener('dragend', () => {
      delete card.dataset.dragging;
      for (const lane of lanes) delete lane.dataset.over;
      dragging = null;
    });
    for (const button of card.querySelectorAll('[data-move]')) {
      button.addEventListener('click', () => {
        const index = lanes.indexOf(card.closest('[data-lane]')) + Number(button.dataset.move);
        if (lanes[index]) move(card, lanes[index]);
      });
    }
  };
  for (const card of root.querySelectorAll('[data-card]')) wire(card);
  for (const lane of lanes) {
    lane.addEventListener('dragover', (event) => {
      event.preventDefault();
      lane.dataset.over = '';
    });
    lane.addEventListener('dragleave', () => delete lane.dataset.over);
    lane.addEventListener('drop', (event) => {
      event.preventDefault();
      delete lane.dataset.over;
      if (dragging) move(dragging, lane);
    });
  }
  let added = 0;
  root.querySelector('[data-add]').addEventListener('click', () => {
    added += 1;
    const card = root.querySelector('[data-card]').cloneNode(true);
    card.querySelector('.tpl-kanban-board__card-title').textContent = `New task ${added}`;
    delete card.dataset.dragging;
    wire(card);
    move(card, lanes[0]);
  });
}
