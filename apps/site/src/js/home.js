// Home page: theme chips re-theme the mini app. DOM APIs only.
const section = document.querySelector('[data-home-themes]');
const app = section && section.querySelector('[data-home-app]');
if (section && app) {
  const base = section.getAttribute('data-themes-base') || '';
  const loaded = new Set(['ujala']);
  const chips = section.querySelectorAll('[data-home-theme]');
  const label = section.querySelector('[data-home-theme-label]');
  const load = (name) => {
    if (loaded.has(name)) return;
    loaded.add(name);
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = base + name + '.css';
    document.head.append(link);
  };
  const apply = (chip) => {
    const name = chip.getAttribute('data-home-theme');
    load(name);
    app.setAttribute('data-und-theme', name);
    app.setAttribute('data-und-mode', name === 'raat' ? 'dark' : 'light');
    for (const c of chips) c.setAttribute('aria-pressed', String(c === chip));
    if (label) label.textContent = chip.textContent + ' theme';
  };
  for (const chip of chips) {
    const warm = () => load(chip.getAttribute('data-home-theme'));
    chip.addEventListener('pointerenter', warm, { once: true });
    chip.addEventListener('focus', warm, { once: true });
    chip.addEventListener('click', () => apply(chip));
  }
}
