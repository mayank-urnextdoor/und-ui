// /themes: a theme explorer like the Astryx docsite. A list of every theme the tokens package ships
// on the left, one live showcase on the right that restyles per theme, "Use this theme" and
// "Try in Playground". Below: each theme's details and how to make your own.
import { html } from '../lib/html.mjs';
import { codeBlock } from '../views/partials/code.mjs';
import { icons } from '../views/partials/icons.mjs';

const FAQ = [
  { q: 'How do I switch themes in UND UI?', a: 'Set data-und-theme on the html element, for example data-und-theme="kesar". Load the theme file after base.css (tokens/css/themes/kesar.css). Nabh, the default, is built into base.css and needs no extra file.' },
  { q: 'Can I use two themes on one page?', a: 'Yes. Any element with data-und-theme, data-und-mode or data-und-contrast starts its own scope, and attributes it does not set are inherited from the level above. The showcase on this page works that way.' },
  { q: 'Is there a dark theme?', a: 'Every theme has a dark mode chosen with data-und-mode, except dark-only themes such as Raat. Without the attribute the mode follows prefers-color-scheme.' },
  { q: 'How do I make my own theme?', a: 'Open the theme builder, pick a brand colour, neutral, corners and type, check the contrast report and download the CSS. Or write a data-und-theme selector by hand and override the semantic tokens you care about.' },
];

// The showcase: one small product page built only from UND UI elements. No photos: the
// "product shots" are token-coloured panels, so every theme repaints them.
const SHOWCASE = html`<div class="th-show">
  <div class="th-show__nav">
    <span class="th-show__logo" aria-hidden="true"></span>
    <und-tabs value="shop" label="Store sections" class="th-show__tabs">
      <und-tab value="shop">Shop</und-tab>
      <und-tab value="new">New in</und-tab>
      <und-tab value="stories">Stories</und-tab>
    </und-tabs>
    <und-button size="sm">Sign in</und-button>
  </div>
  <div class="th-show__hero">
    <p class="th-show__eyebrow">Monsoon collection</p>
    <h3 class="th-show__h">Little joys, every day</h3>
    <p class="th-show__p">Hand-finished goods from small workshops in Jaipur, Kochi and Shillong. Free delivery over ₹999.</p>
    <und-stack direction="row" gap="3" wrap justify="center">
      <und-button>Shop the collection</und-button>
      <und-button variant="soft">Read the stories</und-button>
    </und-stack>
  </div>
  <div class="th-show__grid">
    ${[['Brass lamp', '₹2,450', 'New'], ['Cotton throw', '₹1,299', 'Bestseller'], ['Clay cups, set of 4', '₹899', '']].map(([n, p, b], i) => html`<und-card variant="outlined" class="th-show__card">
      <span class="th-show__shot th-show__shot--${i + 1}" aria-hidden="true"></span>
      <span slot="heading">${n}</span>
      <und-stack direction="row" gap="2" align-items="center"><strong>${p}</strong>${b ? html`<und-badge tone="${i ? 'success' : 'primary'}">${b}</und-badge>` : ''}</und-stack>
    </und-card>`)}
  </div>
  <div class="th-show__row">
    <und-card variant="outlined" class="th-show__form">
      <span slot="heading">Get early access</span>
      <und-stack gap="4">
        <und-text-field label="Email" name="th-email" type="email" placeholder="asha@example.com"></und-text-field>
        <und-switch label="Send me the weekly letter" name="th-letter" default-checked></und-switch>
        <und-button>Join the list</und-button>
      </und-stack>
    </und-card>
    <und-stack gap="4" class="th-show__side">
      <und-alert tone="info"><span slot="title">Delivery update</span>Orders to Pune and Patna arrive in 2 days.</und-alert>
      <und-progress value="72" label="Monsoon sale stock left"></und-progress>
      <und-stack direction="row" gap="2" wrap>
        <und-badge tone="success">In stock</und-badge>
        <und-badge tone="warning">Few left</und-badge>
        <und-badge tone="danger">Sold out</und-badge>
        <und-badge variant="solid" tone="primary">Free delivery</und-badge>
      </und-stack>
      <und-stack direction="row" gap="2" wrap>
        <und-button variant="outline" tone="neutral">Wishlist</und-button>
        <und-button variant="ghost">Help</und-button>
      </und-stack>
    </und-stack>
  </div>
</div>`;

export async function pages(ctx) {
  const themes = ctx.themes;
  const jsUrl = ctx.assets.js('themes.js');
  const base = ctx.undUrl('tokens/css/themes/');
  const n = themes.length;
  const first = themes[0];
  // The theme-showcase template (when present) is the live page, as on the Astryx docsite.
  const showcaseTpl = (ctx.templates || []).find((t) => t.slug === 'theme-showcase');

  const tiles = themes.map((t, i) => html`<li><button type="button" class="th-tile th-tile--${t.id}" data-th-pick="${t.id}" data-th-name="${t.name}" data-th-dark="${t.darkOnly ? '1' : ''}" aria-pressed="${i === 0 ? 'true' : 'false'}">
      <span class="th-tile__dot" aria-hidden="true"></span><span class="th-tile__name">${t.name}</span>${t.darkOnly ? html`<span class="th-tile__tag">Dark</span>` : ''}
    </button></li>`);

  const details = themes.map((t) => html`<li class="th-card" id="${t.id}">
      <div class="th-swatches" role="img" aria-label="${t.name} colours: accent ${t.colors.accent}, accent tint ${t.colors.soft}, canvas ${t.colors.canvas}, text ${t.colors.ink}">
        <span class="th-sw th-tile--${t.id}"><span class="th-tile__dot"></span></span>
      </div>
      <h3 class="th-card__name">${t.name}</h3>
      <p>${t.summary}</p>
      <p class="th-card__meta">Accent <code>${t.colors.accent}</code>. ${t.darkOnly ? 'Dark only' : 'Light and dark'}.</p>
      ${codeBlock(t.file ? `<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@und-ui/tokens@${ctx.und.version}/dist/css/themes/${t.id}.css">\n<html data-und-theme="${t.id}">` : `<html data-und-theme="${t.id}">`, 'html')}
      <p><a href="/playground?theme=${t.id}">Try ${t.name} in the playground</a></p>
    </li>`);

  const body = html`<article class="th">
  <div class="th-explorer" data-th-explorer data-und-base="${base}">
    <aside class="th-side card-surface" aria-labelledby="themes-title">
      <div class="th-side__head">
        <h1 id="themes-title">Themes</h1>
        <button type="button" class="icon-btn js-only" data-th-mode aria-pressed="false" aria-label="Dark showcase" title="Dark showcase">${icons.moon}</button>
      </div>
      <p class="th-side__lead">UND UI ships ${n} themes. Nabh, the default, is built in; every other theme is one CSS file. A theme changes colour, corners, type, density and motion in one step, and every component follows. <a href="/docs/theming">How theming works</a></p>
      <div class="th-side__actions">
        <button type="button" class="btn th-side__btn js-only" data-th-use>Use this theme</button>
        <a class="btn btn--quiet th-side__btn" data-th-try href="/playground?theme=${first.id}">Try in Playground</a>
        <a class="btn btn--quiet th-side__btn" href="/themes/builder">Build your own</a>
      </div>
      <p class="sr-only" role="status" data-th-status></p>
      <h2 class="th-side__h">All themes</h2>
      <ul class="th-tiles" role="list">${tiles}</ul>
    </aside>
    <section class="th-stage card-surface" aria-labelledby="showcase-title">
      <h2 id="showcase-title" class="sr-only">Live showcase</h2>
      <p class="th-stage__label"><span data-th-current>${first.name}</span> theme, live. These are real UND UI elements.</p>
      ${showcaseTpl
        ? html`<iframe class="th-stage__frame" data-th-stage data-th-frame data-und-theme="${first.id}" data-und-mode="light" src="${showcaseTpl.framePath}?theme=${first.id}&amp;mode=light" title="Theme showcase: a sample shop page built from UND UI components"></iframe>`
        : html`<div class="th-stage__canvas" data-th-stage data-und-theme="${first.id}" data-und-mode="light">${SHOWCASE}</div>`}
    </section>
  </div>

  <section aria-labelledby="all-themes" class="th-section">
    <h2 id="all-themes">Every theme</h2>
    <ul class="th-cards">${details}</ul>
  </section>

  <section aria-labelledby="make-your-own-theme" class="th-section">
    <h2 id="make-your-own-theme">Make your own theme</h2>
    <p>The <a href="/themes/builder">theme builder</a> makes a full theme from one brand colour: it generates the accent and neutral scales for light and dark, checks text contrast and gives you a CSS file. The CLI does the same from the terminal: <code>npx @und-ui/cli theme create mybrand --accent "#0b7a75"</code>.</p>
    <p>Other attributes you can set next to the theme: <code>data-und-mode</code> (light, dark, system), <code>data-und-contrast</code> (more) and <code>data-und-density</code> (compact, comfortable, touch).</p>
  </section>

  <section aria-labelledby="faq" class="th-section">
    <h2 id="faq">Questions</h2>
    ${FAQ.map((f) => html`<h3>${f.q}</h3><p>${f.a}</p>`)}
  </section>
</article>`;

  const md = `# Themes

UND UI ships ${n} themes: ${themes.map((t) => t.name).join(', ')}. Pick one with \`data-und-theme\` on your \`html\` element and load its CSS file after base.css (Nabh, the default, is built in). A theme changes colour, corner radius, type, density and motion in one step.

## Every theme

${themes.map((t) => `- **${t.name}**: ${t.summary} Accent ${t.colors.accent}. ${t.darkOnly ? 'Dark only' : 'Light and dark'}. Use: \`<html data-und-theme="${t.id}">\``).join('\n')}

Other attributes: \`data-und-mode\` (light, dark, system), \`data-und-contrast\` (more), \`data-und-density\` (comfortable, compact, touch).

## Make your own theme

Use the theme builder at ${ctx.site.baseUrl}/themes/builder or \`npx @und-ui/cli theme create mybrand --accent "#0b7a75"\`.

## Questions

${FAQ.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n')}
`;

  return [
    {
      path: '/themes',
      file: 'themes.html',
      title: 'Themes',
      description: `${n} UND UI themes, from Nabh to ${themes[n - 1].name}. See each one restyle a live page, use it on this site, try it in the playground or build your own.`.slice(0, 155),
      section: 'themes',
      updated: ctx.und.syncedAt,
      breadcrumbs: [{ name: 'Themes', path: '/themes' }],
      sidebar: null,
      body,
      markdown: md,
      faq: FAQ,
      scripts: [jsUrl],
      und: { autoload: true },
    },
  ];
}
