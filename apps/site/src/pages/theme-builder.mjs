// /themes/builder: make a theme from one brand colour. The page JS (src/js/theme-builder.js) uses
// the official generator from @und-ui/tokens when the build staged it (/und/<v>/tokens/generate/),
// and its own small OKLCH generator otherwise. Preview, contrast report, copy and download.
import { html } from '../lib/html.mjs';
import { codeBlock } from '../views/partials/code.mjs';

const NEUTRALS = [
  ['gray', 'Gray'], ['neutral', 'Neutral'], ['sage', 'Sage'], ['sand', 'Sand'], ['warm', 'Warm'], ['midnight', 'Midnight'],
];
const TYPEFACES = [
  ['inter', 'Inter (default)'], ['anek', 'Anek Latin'], ['serif', 'Serif'], ['system', 'System UI'],
];
const SAMPLE = `/* mybrand.css: load after base.css, then set <html data-und-theme="mybrand"> */
:where([data-und-theme="mybrand"]) {
  --und-scale-accent-9: #0b7a75;
  /* ...the full scale, light and dark, is generated on this page */
}`;

const FAQ = [
  { q: 'What does the theme builder output?', a: 'One CSS file. It sets the accent scale (12 steps plus translucent steps, for light and dark), points the neutral scale at one of the built-in neutrals, and sets corner radius, typeface and density. Load it after base.css and set data-und-theme to your theme name.' },
  { q: 'Does my brand colour pass contrast checks?', a: 'The builder checks text on the solid accent and accent text on the canvas against WCAG 2.2 AA (4.5:1) in light and dark, and nudges the solid step lighter or darker when it fails. The report on the page lists each pair.' },
  { q: 'Is anything sent to a server?', a: 'No. The theme is generated in your browser and nothing is stored or uploaded.' },
];

export async function pages(ctx) {
  const js = ctx.assets.js('theme-builder.js');
  const gen = ctx.und.files?.generator || null;
  const showcase = html`<div class="tb-show">
    <und-stack gap="4">
      <und-stack direction="row" gap="3" wrap>
        <und-button>Primary</und-button>
        <und-button variant="soft">Soft</und-button>
        <und-button variant="outline">Outline</und-button>
        <und-button variant="ghost">Ghost</und-button>
        <und-button variant="link">Link</und-button>
      </und-stack>
      <und-stack direction="row" gap="2" wrap>
        <und-badge variant="solid" tone="primary">New</und-badge>
        <und-badge tone="primary">Beta</und-badge>
        <und-badge tone="success">Paid</und-badge>
        <und-badge tone="warning">Pending</und-badge>
        <und-badge tone="danger">Failed</und-badge>
      </und-stack>
      <und-card variant="outlined">
        <span slot="heading">Create an account</span>
        <und-stack gap="4">
          <und-text-field label="Full name" name="tb-name" placeholder="Ravi Menon"></und-text-field>
          <und-text-field label="Email" name="tb-email" type="email" placeholder="ravi@example.com" description="We never share it."></und-text-field>
          <und-switch label="Send me product news" name="tb-news" default-checked></und-switch>
          <und-checkbox label="I agree to the terms"><input type="checkbox" name="tb-terms" aria-label="I agree to the terms"></und-checkbox>
          <und-button>Create account</und-button>
        </und-stack>
      </und-card>
      <und-tabs value="a" label="Plan">
        <und-tab value="a">Monthly</und-tab>
        <und-tab value="b">Yearly</und-tab>
        <und-tab-panel value="a"><p>₹499 a month, cancel any time.</p></und-tab-panel>
        <und-tab-panel value="b"><p>₹4,990 a year, two months free.</p></und-tab-panel>
      </und-tabs>
      <und-progress value="58" label="Profile complete"></und-progress>
      <und-alert tone="info"><span slot="title">Heads up</span>Your trial ends in 3 days.</und-alert>
    </und-stack>
  </div>`;

  const body = html`<article class="tb" data-tb data-und-base="${ctx.undUrl('')}"${gen ? html` data-generator="${ctx.undUrl(gen)}"` : ''}>
  <header class="page-hero">
    <h1>Theme builder</h1>
    <p class="page-hero__lead">Make an UND UI theme from your brand colour. Pick a colour, a neutral, corners, type and density, check the contrast report, then copy or download the CSS. Everything runs in your browser.</p>
  </header>
  <p class="tb-nojs" data-tb-nojs>The builder needs JavaScript. Without it, use the CLI: <code>npx @und-ui/cli theme create mybrand --accent "#0b7a75"</code>, or start from the sample below.</p>
  <div class="tb-grid" data-tb-ui hidden>
    <form class="tb-form card-surface" data-tb-form aria-labelledby="tb-settings">
      <h2 id="tb-settings" class="tb-h">Settings</h2>
      <label class="tb-field">Theme name
        <input class="field-input" name="name" value="mybrand" pattern="[a-z][a-z0-9-]{0,30}" maxlength="31" autocomplete="off" spellcheck="false" aria-describedby="tb-name-hint">
        <span class="tb-hint" id="tb-name-hint">Lowercase letters, digits and dashes.</span>
      </label>
      <div class="tb-field">
        <label for="tb-accent">Brand colour</label>
        <div class="tb-color">
          <input type="color" id="tb-accent-picker" value="#0b7a75" aria-label="Pick the brand colour">
          <input class="field-input" id="tb-accent" name="accent" value="#0b7a75" maxlength="7" autocomplete="off" spellcheck="false">
        </div>
        <div class="tb-presets" role="group" aria-label="Sample colours">${['#504fec', '#0b7a75', '#d9480f', '#c2255c', '#2b8a3e', '#1c7ed6', '#7048e8', '#212529'].map((c) => html`<button type="button" class="tb-preset" data-tb-preset="${c}" aria-label="Use ${c}" title="${c}"><span class="tb-preset__sw" data-sw="${c}"></span></button>`)}</div>
      </div>
      <label class="tb-field">Neutral
        <select class="field-select" name="neutral">${NEUTRALS.map(([v, l]) => html`<option value="${v}">${l}</option>`)}</select>
      </label>
      <label class="tb-field">Corners <output name="radiusOut" for="tb-radius">1</output>
        <input type="range" id="tb-radius" name="radius" min="0" max="2" step="0.25" value="1">
      </label>
      <label class="tb-field">Typeface
        <select class="field-select" name="typeface">${TYPEFACES.map(([v, l]) => html`<option value="${v}">${l}</option>`)}</select>
      </label>
      <fieldset class="tb-field tb-fieldset">
        <legend>Density</legend>
        <label><input type="radio" name="density" value="default" checked> Default</label>
        <label><input type="radio" name="density" value="compact"> Compact</label>
      </fieldset>
      <p class="tb-hint" data-tb-engine></p>
    </form>
    <section class="tb-preview card-surface" aria-labelledby="tb-preview-h">
      <div class="tb-preview__bar">
        <h2 id="tb-preview-h" class="tb-h">Preview</h2>
        <div class="seg" role="group" aria-label="Preview mode">
          <button type="button" class="seg__btn" data-tb-mode="light" aria-pressed="true">Light</button>
          <button type="button" class="seg__btn" data-tb-mode="dark" aria-pressed="false">Dark</button>
        </div>
      </div>
      <div class="tb-stage" data-tb-stage data-und-theme="mybrand" data-und-mode="light">${showcase}</div>
      <h3 class="tb-h tb-h--sm">Accent scale</h3>
      <ol class="tb-scale" data-tb-scale aria-label="Generated accent scale, steps 1 to 12"></ol>
      <h3 class="tb-h tb-h--sm">Contrast</h3>
      <ul class="tb-report" data-tb-report></ul>
    </section>
  </div>
  <section class="tb-out" aria-labelledby="tb-css">
    <div class="tb-out__bar">
      <h2 id="tb-css">Your theme CSS</h2>
      <div class="tb-out__actions" data-tb-ui hidden>
        <button type="button" class="btn btn--quiet" data-tb-copy>Copy CSS</button>
        <button type="button" class="btn" data-tb-download>Download</button>
      </div>
    </div>
    <p>Load it after <code>base.css</code>, then set <code>data-und-theme</code> on your <code>html</code> element: <code>&lt;html data-und-theme="<span data-tb-name>mybrand</span>"&gt;</code></p>
    <div data-tb-code>${codeBlock(SAMPLE, 'css', { title: 'mybrand.css' })}</div>
    <p class="sr-only" role="status" data-tb-status></p>
  </section>
  <section class="th-section" aria-labelledby="faq">
    <h2 id="faq">Questions</h2>
    ${FAQ.map((f) => html`<h3>${f.q}</h3><p>${f.a}</p>`)}
  </section>
</article>`;

  return [{
    path: '/themes/builder',
    file: 'themes/builder.html',
    title: 'Theme builder',
    description: 'Build an UND UI theme from your brand colour: accent and neutral scales for light and dark, corners, type, density and a contrast report.',
    section: 'themes',
    updated: ctx.und.syncedAt,
    breadcrumbs: [{ name: 'Themes', path: '/themes' }, { name: 'Theme builder', path: '/themes/builder' }],
    sidebar: null,
    body,
    markdown: `# Theme builder\n\nBuild an UND UI theme from your brand colour at ${ctx.site.baseUrl}/themes/builder. It generates the accent scale for light and dark, maps a neutral, sets corners, typeface and density, checks WCAG AA contrast and outputs one CSS file. From the terminal: \`npx @und-ui/cli theme create mybrand --accent "#0b7a75"\`.\n\n${FAQ.map((f) => `## ${f.q}\n\n${f.a}`).join('\n\n')}\n`,
    faq: FAQ,
    scripts: [js],
    und: { autoload: true },
  }];
}
