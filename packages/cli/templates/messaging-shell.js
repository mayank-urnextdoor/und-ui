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

  for (const item of root.querySelectorAll('[data-conv]')) {
    item.addEventListener('click', (event) => event.preventDefault());
  }
}
