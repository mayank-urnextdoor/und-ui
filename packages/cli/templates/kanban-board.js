/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const root = document.querySelector('.tpl-kanban-board');
if (root) {
  const lanes = [...root.querySelectorAll('[data-lane]')];
  const status = root.querySelector('[data-live]');
  let dragging = null;
  const title = (card) => card.querySelector('.tpl-kanban-board__card-title').textContent;
  const laneName = (lane) => lane.querySelector('h2').textContent;
  const paint = () => {
    for (const lane of lanes) {
      const n = lane.querySelectorAll('[data-card]').length;
      lane.querySelector('[data-count]').textContent = String(n);
      lane.querySelector('[data-empty]').hidden = n > 0;
    }
  };
  // Place a card in a lane before the card at `index` (end when omitted).
  const place = (card, lane, index = Infinity) => {
    const list = lane.querySelector('[data-cards]');
    const sibs = [...list.children].filter((c) => c !== card);
    list.insertBefore(card, sibs[index] ?? null);
    paint();
    status.textContent = `Moved "${title(card)}" to ${laneName(lane)}, position ${[...list.children].indexOf(card) + 1} of ${list.children.length}.`;
  };
  const wire = (card) => {
    card.addEventListener('dragstart', (event) => {
      dragging = card;
      card.dataset.dragging = '';
      event.dataTransfer?.setData('text/plain', title(card));
    });
    card.addEventListener('dragend', () => {
      delete card.dataset.dragging;
      for (const lane of lanes) delete lane.dataset.over;
      dragging = null;
    });
    for (const button of card.querySelectorAll('[data-move]')) {
      button.addEventListener('click', () => {
        const next = lanes[lanes.indexOf(card.closest('[data-lane]')) + Number(button.dataset.move)];
        if (next) place(card, next);
      });
    }
    card.addEventListener('keydown', (event) => {
      if (!event.altKey || event.target !== card) return;
      const lane = card.closest('[data-lane]');
      const list = card.parentElement;
      const at = [...list.children].indexOf(card);
      const step = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key];
      if (!step) return;
      event.preventDefault();
      if (step[0]) {
        const next = lanes[lanes.indexOf(lane) + step[0]];
        if (next) place(card, next, Math.min(at, next.querySelectorAll('[data-card]').length));
      } else if (at + step[1] >= 0 && at + step[1] < list.children.length) {
        place(card, lane, at + step[1]);
      }
      card.focus();
    });
  };
  for (const card of root.querySelectorAll('[data-card]')) wire(card);
  for (const lane of lanes) {
    lane.addEventListener('dragover', (event) => {
      event.preventDefault();
      lane.dataset.over = '';
    });
    lane.addEventListener('dragleave', (event) => {
      if (!lane.contains(event.relatedTarget)) delete lane.dataset.over;
    });
    lane.addEventListener('drop', (event) => {
      event.preventDefault();
      delete lane.dataset.over;
      if (!dragging) return;
      const others = [...lane.querySelectorAll('[data-card]')].filter((c) => c !== dragging);
      const index = others.findIndex((c) => event.clientY < c.getBoundingClientRect().top + c.offsetHeight / 2);
      place(dragging, lane, index < 0 ? Infinity : index);
    });
  }
  let added = 0;
  root.querySelector('[data-add]').addEventListener('click', () => {
    added += 1;
    const card = root.querySelector('[data-card]').cloneNode(true);
    card.querySelector('.tpl-kanban-board__card-title').textContent = `New task ${added}`;
    delete card.dataset.dragging;
    wire(card);
    place(card, lanes[0], 0);
    card.focus();
  });
  root.querySelector('[data-sprint]').addEventListener('change', (event) => {
    status.textContent = `Showing sprint ${event.currentTarget.value} (demo: the same cards are shown).`;
  });
  paint();
}
