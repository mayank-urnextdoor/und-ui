/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const root = document.querySelector('.tpl-ai-chat-landing');
if (root) {
  const $ = (s) => root.querySelector(s);
  const SUGGESTIONS = {
    writing: [['Draft a Diwali offer email', 'Warm tone, one clear discount, under 120 words'], ['Rewrite my product page', 'Make it shorter and easier to scan'], ['Reply to an unhappy customer', 'Order delayed by the courier, offer a refund'], ['Summarise this week orders', 'Three bullet points for the Monday huddle']],
    coding: [['Write a GST rounding function', 'Round to the nearest paisa with tests'], ['Explain this SQL query', 'Paste it and I will walk through it'], ['Convert a CSV of orders to JSON', 'Keep the Hindi names intact'], ['Review my React component', 'Look for bugs and accessibility problems']],
    research: [['Explain GST on shipping', 'When it applies and at what rate'], ['Compare UPI and card fees', 'For a small online store'], ['Find reasons for cart abandonment', 'Common causes and quick fixes'], ['Plan a stock check', 'A checklist for a 500 item warehouse']],
    creative: [['Name my chai brand', 'Ten short names that are easy to say'], ['Write a festival poster line', 'For a handloom sale'], ['Tell a bedtime story', 'About a dosa that wanted to fly'], ['Plan a Navratri social calendar', 'Nine days, one post per day']],
  };
  const el = (tag, attrs = {}, ...kids) => { const n = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v === true ? '' : v); n.append(...kids); return n; };
  const composer = $('und-chat-composer');
  const thread = $('[data-thread]');
  const cards = $('[data-cards]');
  const showCards = (cat) => {
    cards.replaceChildren(...SUGGESTIONS[cat].map(([h, d]) => el('li', {}, el('button', { type: 'button', class: 'tpl-ai-chat-landing__card', 'data-prompt': h }, el('strong', {}, h), el('span', {}, d)))));
  };
  showCards('writing');
  $('[data-cats]').addEventListener('und-change', (e) => { const v = e.detail?.value; if (SUGGESTIONS[v]) showCards(v); });
  cards.addEventListener('click', (e) => {
    const b = e.target.closest('[data-prompt]');
    if (!b) return;
    const ta = composer.querySelector('textarea');
    if (ta) { ta.value = b.dataset.prompt; ta.dispatchEvent(new Event('input', { bubbles: true })); ta.focus(); }
  });
  const add = (variant, author, text, streaming) => {
    const m = el('und-chat-message', { variant, author, time: new Date().toISOString() });
    const av = el('und-avatar', { slot: 'avatar', name: author, size: 'sm' });
    if (variant === 'assistant') av.setAttribute('shape', 'square');
    m.append(av);
    if (streaming) m.setAttribute('streaming', ''); else m.text = text;
    thread.append(m);
    return m;
  };
  const go = (state) => {
    root.dataset.state = state;
    $('[data-landing]').hidden = state !== 'landing';
    thread.hidden = state === 'landing';
    $('[data-new]').hidden = state === 'landing';
  };
  composer.addEventListener('und-send', (e) => {
    const value = (e.detail?.value ?? '').trim();
    if (!value) return;
    go('chat');
    add('user', 'Asha Rao', value);
    const deep = $('[data-mode]').value === 'deep';
    const reply = add('assistant', 'Sahayak', '', true);
    const words = (deep ? 'I looked at this from three angles first. Here is a short plan: start with the goal, list what you already have, then pick the smallest step that you can finish today. I can expand any step if you want.' : 'Here is a first pass. Tell me who it is for and how long it should be, and I will refine it.').split(' ');
    let i = 0;
    const tick = () => { if (i < words.length) { reply.appendText((i ? ' ' : '') + words[i++]); setTimeout(tick, 40); } else reply.finish(); };
    setTimeout(tick, deep ? 900 : 400);
  });
  $('[data-new]').addEventListener('click', () => { thread.replaceChildren(); go('landing'); });
  root.addEventListener('und-select', (e) => { $('und-toaster').append(el('und-toast', {}, `${e.detail.value === 'about' ? 'Sahayak, a demo assistant.' : 'This setting is not available in the demo.'}`)); });
}
