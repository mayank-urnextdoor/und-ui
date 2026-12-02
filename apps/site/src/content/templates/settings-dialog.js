/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
// The search catalog: settings stay findable by the words people reach for.
const CATALOG = [
  ['Display name', 'The name shown on your posts and comments', 'profile', 'circle-user'],
  ['Two-factor authentication', 'Require a second step when signing in', 'security', 'key-round'],
  ['Active sessions', 'Devices currently signed in to this account', 'security', 'monitor'],
  ['Plan', 'Your current subscription and seat count', 'billing', 'credit-card'],
  ['Color theme', 'Light, dark, or follow the system', 'appearance', 'paintbrush'],
  ['Interface density', 'How much breathing room rows and lists get', 'appearance', 'paintbrush'],
  ['Email notifications', 'Mentions, comments and the weekly digest', 'notifications', 'mail'],
  ['Quiet hours', 'Hold desktop notifications until the morning', 'notifications', 'clock'],
  ['Keyboard shortcuts', 'Rebind a shortcut, or switch one off', 'shortcuts', 'keyboard'],
  ['Time zone', 'Used for scheduling and timestamps', 'language', 'globe'],
  ['Read receipts', 'Let people see when you have read a message', 'privacy', 'shield'],
  ['Export my data', 'Download everything this account holds', 'privacy', 'download'],
  ['Connected apps', 'Calendar, storage and chat integrations', 'integrations', 'blocks'],
  ['API access', 'Personal access tokens and webhooks', 'developer', 'code'],
];

const root = document.querySelector('.tpl-settings-dialog');
if (root) {
  const links = root.querySelectorAll('[data-panel-link]');
  const search = root.querySelector('[data-search]');
  const sections = root.querySelector('[data-sections]');
  const results = root.querySelector('[data-results]');
  const list = root.querySelector('[data-result-list]');
  const empty = root.querySelector('[data-results-empty]');
  const pane = root.querySelector('.tpl-settings-dialog__pane');

  const select = (id) => {
    for (const link of links) link.current = link.dataset.panelLink === id;
    for (const panel of root.querySelectorAll('[data-panel]')) panel.hidden = panel.dataset.panel !== id;
    pane.scrollTop = 0;
  };
  for (const link of links) link.addEventListener('click', () => select(link.dataset.panelLink));

  const render = () => {
    const query = search.value.trim().toLowerCase();
    sections.hidden = Boolean(query);
    results.hidden = !query;
    list.replaceChildren();
    if (!query) return;
    const hits = CATALOG.filter(([title, description]) => `${title} ${description}`.toLowerCase().includes(query));
    empty.hidden = hits.length > 0;
    for (const [title, description, panel, icon] of hits) {
      const item = document.createElement('li');
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'tpl-settings-dialog__result';
      const glyph = document.createElement('und-icon');
      glyph.setAttribute('name', icon);
      const name = document.createElement('span');
      name.textContent = title;
      const hint = document.createElement('small');
      hint.textContent = description;
      button.append(glyph, name, hint);
      button.addEventListener('click', () => {
        search.value = '';
        render();
        select(panel);
      });
      item.append(button);
      list.append(item);
    }
  };
  search.addEventListener('input', render);
}
