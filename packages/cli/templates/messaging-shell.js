/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const root = document.querySelector('.tpl-messaging-shell');
if (root) {
  const body = root.querySelector('.tpl-messaging-shell__body');
  const stream = root.querySelector('.tpl-messaging-shell__stream');

  // Sending appends a new message from the signed-in user.
  root.querySelector('[data-composer]').addEventListener('und-send', (event) => {
    const message = document.createElement('und-chat-message');
    message.variant = 'user';
    message.author = 'Ravi Menon';
    message.format = 'plain';
    message.time = new Date();
    message.text = event.detail.value;
    stream.insertBefore(message, root.querySelector('[data-composer]'));
  });

  root.querySelector('[data-thread-composer]').addEventListener('und-send', (event) => {
    const item = document.createElement('li');
    item.className = 'tpl-messaging-shell__reply';
    const avatar = document.createElement('und-avatar');
    avatar.name = 'Ravi Menon';
    avatar.size = 'xs';
    const wrap = document.createElement('div');
    const meta = document.createElement('p');
    const who = document.createElement('strong');
    who.textContent = 'Ravi Menon';
    const when = document.createElement('und-timestamp');
    when.datetime = new Date();
    when.format = 'time';
    meta.append(who, ' ', when);
    const text = document.createElement('p');
    text.textContent = event.detail.value;
    wrap.append(meta, text);
    item.append(avatar, wrap);
    root.querySelector('[data-replies]').append(item);
  });

  root.querySelector('[data-close-thread]').addEventListener('click', () => body.classList.add('is-thread-closed'));
  root.querySelector('[data-open-thread]').addEventListener('click', () => body.classList.remove('is-thread-closed'));

  // Conversations: each keeps its own message elements; switching swaps them into the stream.
  const composer = root.querySelector('[data-composer]');
  const header = root.querySelector('.tpl-messaging-shell__channel');
  const make = (author, text, mine) => {
    const message = document.createElement('und-chat-message');
    message.variant = mine ? 'user' : 'assistant';
    message.author = author;
    message.format = 'plain';
    message.text = text;
    if (!mine) {
      const avatar = document.createElement('und-avatar');
      avatar.slot = 'avatar';
      avatar.name = author;
      avatar.size = 'sm';
      message.append(avatar);
    }
    return message;
  };
  const SEED = {
    'frontend-guild': ['Channel', 'Frontend practice, reviews and pairing', [['Sana Qureshi', 'Reminder: the accessibility review is on Thursday, bring your focus-order notes.'], ['Dev Malhotra', 'I will demo the new table keyboard model.']]],
    releases: ['Channel', 'What shipped, what is next', [['Meera Iyer', 'v0.3.0 release candidate is tagged. Please test the CLI on a clean machine.'], ['Ravi Menon', 'Tested on Windows and macOS, both fine.', true]]],
    random: ['Channel', 'Everything else', [['Dev Malhotra', 'Anyone tried the new chai place near the office?']]],
    'dm-meera': ['Online', '', [['Meera Iyer', 'Do you have a minute to look at the token migration notes?']]],
    'dm-dev': ['Busy', '', [['Dev Malhotra', 'Heads down on the table work until three, ping me after.']]],
    'dm-sana': ['Offline', '', [['Sana Qureshi', 'Out until Monday, the drift report is in the wiki.']]],
  };
  const convs = { 'design-systems': { title: 'design-systems', topic: header.querySelector('und-text').textContent, channel: true, nodes: [...stream.querySelectorAll('und-chat-message')] } };
  for (const [id, [topic, desc, msgs]] of Object.entries(SEED)) {
    const item = root.querySelector(`[data-conv="${id}"]`);
    const title = [...item.childNodes].find((n) => n.nodeType === 3 && n.textContent.trim())?.textContent.trim() ?? id;
    convs[id] = { title, topic: desc || topic, channel: id.indexOf('dm-') !== 0, nodes: msgs.map(([who, text, mine]) => make(who, text, mine)) };
  }
  let active = 'design-systems';
  const open = (id) => {
    const item = root.querySelector(`[data-conv="${id}"]`);
    const was = convs[active];
    was.nodes = [...stream.querySelectorAll('und-chat-message')];
    for (const node of was.nodes) node.remove();
    active = id;
    const conv = convs[id];
    for (const node of conv.nodes) stream.insertBefore(node, composer);
    for (const other of root.querySelectorAll('[data-conv]')) other.current = other === item;
    item.querySelector('und-badge')?.remove();
    header.querySelector('und-heading').textContent = conv.title;
    header.querySelector('und-text').textContent = conv.topic;
    header.querySelector('und-icon').setAttribute('name', conv.channel ? 'hash' : 'circle-user');
    const label = conv.channel ? `Message #${conv.title}` : `Message ${conv.title}`;
    composer.setAttribute('label', label);
    composer.setAttribute('placeholder', label);
    stream.setAttribute('label', `${conv.channel ? '#' : ''}${conv.title} messages`);
    body.classList.toggle('is-thread-closed', id !== 'design-systems' || body.classList.contains('is-thread-closed'));
  };
  for (const item of root.querySelectorAll('[data-conv]')) {
    item.addEventListener('click', (event) => {
      event.preventDefault();
      if (item.dataset.conv !== active) open(item.dataset.conv);
    });
  }
  // The thread belongs to the first channel; its reopen button comes back with the messages.
  root.querySelector('[data-open-thread]').addEventListener('click', () => body.classList.remove('is-thread-closed'));

  // Jump to filters the sidebar.
  const jump = root.querySelector('[data-jump]');
  jump.addEventListener('input', () => {
    const q = (jump.value ?? '').trim().toLowerCase();
    for (const item of root.querySelectorAll('[data-conv]')) item.hidden = !item.textContent.toLowerCase().includes(q);
  });
}
