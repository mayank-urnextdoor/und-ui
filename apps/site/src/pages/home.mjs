// Home page: "/". Hero with floating live cards, themes showcase, components, agents, stacks, speed, FAQ.
import { loadPosts } from './blog.mjs';
import { html } from '../lib/html.mjs';
import { codeBlock } from '../views/partials/code.mjs';
import { brandMark } from '../views/partials/icons.mjs';

const FAQ = [
  { q: 'Is UND UI free?', a: 'Yes. UND UI is open source under the MIT licence, free for personal and commercial use. The source is on GitHub at mayank-urnextdoor/und-ui.' },
  { q: 'Does it work with my framework?', a: 'Yes. The components are standard web components, so they work in any framework or with none. Generated wrappers exist for React, Vue, Angular, Svelte and Solid, and a Tailwind CSS v4 preset is included.' },
  { q: 'Can I use it without JavaScript, for PHP, Django or Rails?', a: 'Partly. The CSS-only layer, @und-ui/css, gives plain HTML the same look through .und-* classes, so PHP, Django, Rails and static sites can use it. The und-* elements themselves need JavaScript, and overlays, menus and the chat kit have no CSS-only twin.' },
  { q: 'Is there native mobile support?', a: 'Yes, as previews. Flutter, SwiftUI, Jetpack Compose and React Native have real native components, not web views. Each has 5 to 8 components today: 8 for Flutter and 5 each for the others.' },
  { q: 'How accessible is it?', a: 'The target is WCAG 2.2 AA. Automated axe and keyboard tests run in Chromium, Firefox and WebKit, and every documented colour pair is checked for contrast. There has been no manual screen reader pass yet, so test your own flows.' },
  { q: 'Is it ready for production, and does it load only what I use?', a: 'It is v0.2.0 and experimental, so APIs may still change between minor versions. It loads only what you use: the CDN autoloader is under 2 kB gzipped, the shared runtime is about 10.45 kB gzipped, and each element loads on demand.' },
];

const STATS = [
  ['10.45 kB', 'shared runtime, min + gzip, loaded once'],
  ['< 2 kB', 'CDN autoloader, min + gzip'],
  ['138 kB', 'CI budget for all.js, every element at once'],
  ['3', 'browser engines tested: Chromium, Firefox, WebKit'],
  ['22', 'theme, mode and contrast contexts checked for contrast'],
  ['10', 'token output formats, from CSS to Swift, Kotlin and Dart'],
];


const cdnSnippet = `<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@und-ui/tokens@0.2.0/dist/css/base.css" />
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@und-ui/css@0.2.0/dist/undefined.css" />
<script type="module" src="https://cdn.jsdelivr.net/npm/@und-ui/core@0.2.0/dist/cdn/autoloader.js"></script>

<und-button variant="solid" tone="primary">Hello</und-button>`;
const swiftSnippet = `.package(url: "https://github.com/mayank-urnextdoor/und-ui", from: "0.1.0"),
// in your target's dependencies:
.product(name: "UndUI", package: "und-ui")`;
const composeSnippet = `// settings.gradle.kts, in dependencyResolutionManagement { repositories { ... } }
exclusiveContent {
    forRepository { maven("https://jitpack.io") }
    filter { includeGroup("com.github.mayank-urnextdoor.und-ui") }
}

// app/build.gradle.kts
implementation("com.github.mayank-urnextdoor.und-ui:und-ui-compose:android-v0.2.0")`;
const reactSnippet = `import { UndButton } from '@und-ui/react';

export function Save() {
  return <UndButton variant="solid" tone="primary">Save</UndButton>;
}`;
const promptSnippet = `Read https://ui.urnextdoor.com/llms.txt, then build a checkout form
with UND UI: text fields for name and PIN code, a UPI/card
segmented control, and a "Pay ₹1,499" button. Use only elements that
exist in custom-elements.json.`;

export async function pages(ctx) {
  const v = ctx.und.version;
  // One source of truth for "components": the documented components (one page each, see ctx.components).
  const nComp = ctx.components.length;
  const base = ctx.undUrl('tokens/css/themes/');
  const description = `UND UI is an open-source design system: ${nComp} web components, plus React, Vue and Angular wrappers, CSS-only HTML, and native Flutter and SwiftUI.`;

  const sample = (name, body) => html`<div class="home-sample"><div class="home-sample__live">${body}</div><p class="home-sample__name">${name}</p></div>`;

  const hero = html`
<section class="home-hero" aria-labelledby="home-title">
  <div class="home-hero__glow home-hero__glow--a" aria-hidden="true"></div>
  <div class="home-hero__glow home-hero__glow--b" aria-hidden="true"></div>
  <div class="home-hero__glow home-hero__glow--c" aria-hidden="true"></div>
  <div class="home-float home-float--l1">
    <und-card variant="elevated">
      <span slot="media" class="home-ph" role="img" aria-label="Product photo placeholder"></span>
      <span slot="heading">Cotton kurta</span>
      <und-stack gap="1"><und-text size="sm" tone="muted">Jaipur block print</und-text><und-text weight="bold">₹1,499</und-text></und-stack>
      <span slot="footer"><und-button size="sm" tone="primary" full-width>Add to cart</und-button></span>
    </und-card>
  </div>
  <div class="home-float home-float--l2">
    <und-chat-composer label="Message" placeholder="How can I help?" name="home-hero-msg"></und-chat-composer>
  </div>
  <div class="home-float home-float--r1">
    <und-card variant="elevated">
      <und-stack direction="row" gap="3" align-items="center">
        <und-avatar name="Asha Rao" status="online" status-label="Online"></und-avatar>
        <und-stack gap="1">
          <und-text weight="semibold">Asha Rao</und-text>
          <und-text size="sm" tone="muted">Points 7/8</und-text>
        </und-stack>
      </und-stack>
      <und-progress value="87" max="100" label="Points collected" value-text="7 of 8"></und-progress>
    </und-card>
  </div>
  <div class="home-float home-float--r2">
    <und-badge variant="solid" tone="warning">Limited time</und-badge>
  </div>
  <div class="home-hero__inner">
    <p class="home-hero__brand">${brandMark}</p>
    <h1 id="home-title" class="home-wordmark">UND UI</h1>
    <p class="home-tagline">An open-source design system <strong>for every stack</strong>, built for people and agents.</p>
    <p class="home-cta">
      <a class="home-btn home-btn--solid" href="/docs/getting-started">Get started</a>
      <a class="home-btn home-btn--soft" href="/components">Browse components</a>
    </p>
    <p class="home-status">v${v} · ${nComp} web components · MIT</p>
    <p class="home-dots" aria-hidden="true"><span class="is-on"></span><span></span><span></span></p>
  </div>
</section>`;

  const intro = html`
<section class="home-sheet home-intro" aria-labelledby="home-intro-h">
  <p class="home-answer">UND UI is an open-source design system with ${nComp} accessible web components, a CSS-only layer, wrappers for React, Vue, Angular, Svelte and Solid, and native previews for Flutter, SwiftUI, Jetpack Compose and React Native, all built from one set of design tokens.</p>
  <h2 id="home-intro-h" class="home-h2">Start anywhere. Change anything. Ship faster.</h2>
  <ul class="home-three">
    <li><h3>Start anywhere</h3><p>Paste three lines from a CDN into one HTML file, or install from npm, pub.dev, Swift Package Manager or JitPack.</p></li>
    <li><h3>Change anything</h3><p>Six themes and light and dark modes come from tokens. Swap a theme with one attribute, or edit the tokens.</p></li>
    <li><h3>Ship faster</h3><p>Real inputs, labels and errors stay in the light DOM, so forms behave like native ones. You load only the elements a page uses.</p></li>
  </ul>
</section>`;

  const THEMES = (ctx.themes || [{ id: 'nabh', name: 'Nabh' }]).slice(0, 8).map((t) => [t.id, t.name]);
  const chips = THEMES.map(([id, name], i) => html`<button type="button" class="home-chip" data-home-theme="${id}" aria-pressed="${i === 0 ? 'true' : 'false'}">${name}</button>`);

  const themes = html`
<section class="home-sheet" id="themes" aria-labelledby="home-themes-h" data-home-themes data-themes-base="${base}">
  <h2 id="home-themes-h" class="home-h2">Themes that fit your brand</h2>
  <p class="home-lead">${ctx.themes.length} themes with light and dark modes, all from one token source. Pick one and the app below re-themes live. Raat is dark only. <span class="home-muted" data-home-theme-label>Ujala theme</span></p>
  <div class="home-chips" role="group" aria-label="Choose a theme">${chips}</div>
  <div class="home-app" data-home-app data-und-theme="nabh" data-und-mode="light">
    <div class="home-app__bar">
      <strong class="home-app__logo">Bazaar</strong>
      <und-stack direction="row" gap="2" align-items="center">
        <und-text size="sm" tone="muted">Pune</und-text>
        <und-avatar name="Asha Rao" size="sm"></und-avatar>
      </und-stack>
    </div>
    <div class="home-app__grid">
      <div class="home-app__col">
        <und-card variant="outlined"><span slot="heading">Revenue today</span><und-text size="lg" weight="bold">₹48,260</und-text><und-badge tone="success">+12% vs last week</und-badge></und-card>
        <und-card variant="outlined"><span slot="heading">Orders</span><und-text size="lg" weight="bold">184</und-text><und-progress value="72" label="Dispatched" value-text="72 percent"></und-progress></und-card>
      </div>
      <div class="home-app__col">
        <und-card variant="elevated"><span slot="heading">Cotton kurta</span><und-stack gap="1"><und-text tone="muted" size="sm">Jaipur block print</und-text><und-text weight="bold">₹1,499</und-text></und-stack><span slot="footer"><und-button size="sm" full-width>Add to cart</und-button></span></und-card>
        <und-card variant="elevated"><span slot="heading">Brass diya set</span><und-stack gap="1"><und-text tone="muted" size="sm">Moradabad</und-text><und-text weight="bold">₹799</und-text></und-stack><span slot="footer"><und-button size="sm" variant="outline" full-width>Add to cart</und-button></span></und-card>
      </div>
      <div class="home-app__col">
        <und-text-field label="Full name" name="home-name" placeholder="Asha Rao"></und-text-field>
        <und-text-field label="PIN code" name="home-pin" placeholder="411001" maxlength="6"></und-text-field>
        <und-switch label="Save this address" name="home-save" default-checked></und-switch>
        <und-button full-width tone="primary">Pay ₹1,499</und-button>
      </div>
      <div class="home-app__col">
        <und-chat-message variant="user" author="Asha Rao" text="Where is my order?"></und-chat-message>
        <und-chat-message variant="assistant" author="Support" format="plain" text="It left Jaipur today and reaches Pune on Friday."></und-chat-message>
      </div>
      <div class="home-app__col home-app__wide">
        <und-table label="Inventory" density="compact">
          <table>
            <caption>Inventory</caption>
            <thead><tr><th scope="col">Item</th><th scope="col">Stock</th><th scope="col">Status</th></tr></thead>
            <tbody>
              <tr><td>Cotton kurta</td><td>42</td><td>In stock</td></tr>
              <tr><td>Brass diya set</td><td>6</td><td>Low</td></tr>
              <tr><td>Jute bag</td><td>0</td><td>Sold out</td></tr>
            </tbody>
          </table>
        </und-table>
      </div>
    </div>
  </div>
  <p class="home-more"><a href="/themes">See all themes <span aria-hidden="true">→</span></a></p>
</section>`;

  const comps = html`
<section class="home-sheet" aria-labelledby="home-comp-h">
  <h2 id="home-comp-h" class="home-h2">Over ${Math.floor(nComp / 10) * 10} components</h2>
  <p class="home-lead">Layout, forms, overlays, date and time, navigation, tables and an AI chat kit. Every one below is live.</p>
  <div class="home-samples">
    ${sample('Button', html`<und-stack direction="row" gap="2" wrap><und-button>Solid</und-button><und-button variant="outline">Outline</und-button></und-stack>`)}
    ${sample('Text field', html`<und-text-field label="Email" type="email" name="home-email" placeholder="asha@example.com"></und-text-field>`)}
    ${sample('Switch', html`<und-switch label="WhatsApp updates" name="home-wa"></und-switch>`)}
    ${sample('Checkbox', html`<und-checkbox label="Gift wrap" description="Adds ₹99 to your order"><input type="checkbox" name="home-gift" aria-label="Gift wrap" /></und-checkbox>`)}
    ${sample('Slider', html`<und-slider label="Budget (₹)" value="40000" min="0" max="100000" step="5000"></und-slider>`)}
    ${sample('Progress', html`<und-progress value="64" label="Uploading admit card"></und-progress>`)}
    ${sample('Alert', html`<und-alert tone="success"><span slot="title">Payment received</span>We received ₹1,499.</und-alert>`)}
    ${sample('Badges', html`<und-stack direction="row" gap="2" wrap><und-badge tone="success">Paid</und-badge><und-badge tone="warning">Pending</und-badge><und-badge tone="danger">Failed</und-badge></und-stack>`)}
    ${sample('Avatar', html`<und-stack direction="row" gap="2"><und-avatar name="Asha Rao"></und-avatar><und-avatar name="Rohan Mehta" status="online" status-label="Online"></und-avatar><und-avatar name="राहुल शर्मा"></und-avatar></und-stack>`)}
    ${sample('Segmented control', html`<und-segmented-control label="View" name="home-view" value="list"><und-segmented-control-item value="list" label="List"></und-segmented-control-item><und-segmented-control-item value="grid" label="Grid"></und-segmented-control-item></und-segmented-control>`)}
    ${sample('Status dot', html`<und-stack gap="2"><und-status-dot tone="success">Online</und-status-dot><und-status-dot tone="warning">Away</und-status-dot></und-stack>`)}
    ${sample('Tabs', html`<und-tabs value="overview" label="Course details"><und-tab value="overview">Overview</und-tab><und-tab value="syllabus">Syllabus</und-tab><und-tab-panel value="overview"><p>A 12-week course in Pune.</p></und-tab-panel><und-tab-panel value="syllabus"><p>Algebra and statistics.</p></und-tab-panel></und-tabs>`)}
  </div>
  <p class="home-more"><a href="/components">Explore all ${nComp} components <span aria-hidden="true">→</span></a></p>
</section>`;

  const agents = html`
<section class="home-sheet" aria-labelledby="home-agent-h">
  <h2 id="home-agent-h" class="home-h2">A design system your agent can use</h2>
  <p class="home-lead">This site publishes its docs in forms an AI agent can read. Point a coding agent at these files and it can write valid UND UI code.</p>
  <div class="home-agent">
    <ul class="home-files">
      <li><a href="/llms.txt"><code>/llms.txt</code></a><span>an index of every page</span></li>
      <li><a href="/llms-full.txt"><code>/llms-full.txt</code></a><span>the full docs in one file</span></li>
      <li><a href="/docs/getting-started.md"><code>/docs/getting-started.md</code></a><span>every page also has a .md twin</span></li>
      <li><a href="${ctx.undUrl('custom-elements.json')}"><code>custom-elements.json</code></a><span>every element, attribute, slot and event</span></li>
    </ul>
    <div class="home-term">${codeBlock(promptSnippet, 'text', { title: 'Prompt for a coding agent' })}</div>
  </div>
</section>`;

  const stacks = html`
<section class="home-sheet" aria-labelledby="home-stack-h">
  <h2 id="home-stack-h" class="home-h2">Works in every stack</h2>
  <p class="home-lead">Web components for any framework or none, a CSS-only layer for PHP, Django and Rails, wrappers for React, Vue, Angular, Svelte and Solid, and native previews for Flutter, SwiftUI, Jetpack Compose and React Native.</p>
  <div class="home-stacks">
    <div><h3 class="home-stacks__label">Web</h3>${codeBlock(cdnSnippet, 'html', { title: 'CDN, no build step' })}${codeBlock('npm install @und-ui/core @und-ui/css @und-ui/tokens', 'sh', { title: 'npm' })}${codeBlock(reactSnippet, 'tsx', { title: 'React 19 (npm install @und-ui/react)' })}</div>
    <div><h3 class="home-stacks__label">Native</h3>${codeBlock('flutter pub add und_ui', 'sh', { title: 'Flutter (preview, 8 widgets)' })}${codeBlock(swiftSnippet, 'swift', { title: 'SwiftUI (preview, 5 components)' })}${codeBlock(composeSnippet, 'kotlin', { title: 'Jetpack Compose (preview, 5 components)' })}</div>
  </div>
  <p class="home-more"><a href="/docs/getting-started">Read the install guide <span aria-hidden="true">→</span></a></p>
</section>`;

  const speed = html`
<section class="home-sheet" aria-labelledby="home-speed-h">
  <h2 id="home-speed-h" class="home-h2">Design for speed</h2>
  <p class="home-lead">You load only what you use. Importing one component never pulls in the others, and CI fails if it does.</p>
  <dl class="home-stats">${STATS.map(([big, small]) => html`<div class="home-stat"><dt>${big}</dt><dd>${small}</dd></div>`)}</dl>
</section>`;

  const news = html`
<section class="home-sheet" aria-labelledby="home-news-h">
  <h2 id="home-news-h" class="home-h2">Latest</h2>
  <div class="home-news">
    <und-card variant="outlined" href="/changelog" heading-level="3">
      <span slot="heading">v${v}: 77 new elements and load-only-what-you-use</span>
      v0.2.0 adds 77 elements to the 41 of v0.1.0 and a CDN autoloader. It is still experimental.
    </und-card>
    ${loadPosts(ctx.root).slice(0, 2).map((p) => html`<und-card variant="outlined" href="${p.path}" heading-level="3">
      <span slot="heading">${p.title}</span>
      ${p.description}
    </und-card>`)}
    <p class="home-more"><a href="/blog">Read the blog <span aria-hidden="true">→</span></a> · <a href="/changelog">Read the changelog <span aria-hidden="true">→</span></a> · <a href="https://github.com/mayank-urnextdoor/und-ui/releases">GitHub releases <span aria-hidden="true">→</span></a></p>
  </div>
</section>`;

  const faq = html`
<section class="home-sheet" aria-labelledby="home-faq-h">
  <h2 id="home-faq-h" class="home-h2">Questions</h2>
  <div class="home-faq">${FAQ.map((f) => html`<details><summary>${f.q}</summary><p>${f.a}</p></details>`)}</div>
</section>`;

  // Templates: a few live thumbnails (lazy iframes of the template frames) and the count.
  const tpls = ctx.templates || [];
  const picked = ['dashboard', 'login-card', 'theme-showcase', 'kanban-board', 'settings-sidebar', 'centered-hero']
    .map((s) => tpls.find((t) => t.slug === s)).filter(Boolean);
  const tplShow = (picked.length >= 3 ? picked : tpls).slice(0, 6);
  const templatesSec = tpls.length ? html`
<section class="home-sheet" aria-labelledby="home-tpl-h">
  <h2 id="home-tpl-h" class="home-h2">${tpls.length} page templates</h2>
  <p class="home-lead">Dashboards, sign-in screens, settings, tables and marketing pages, built only from UND UI elements. Preview any of them in every theme, then copy the code.</p>
  <ul class="tpl-grid home-tpls">${tplShow.map((t) => html`<li class="tpl-card"><a class="tpl-card__link" href="${t.path}"><span class="tpl-thumb" inert aria-hidden="true"><iframe class="tpl-thumb__frame" data-src="${t.framePath}?mode=light&amp;thumb=1" title="" tabindex="-1" loading="lazy"></iframe></span><span class="tpl-card__body"><span class="tpl-card__title">${t.title}</span><span class="tpl-card__cat">${t.category}</span></span></a></li>`)}</ul>
  <p class="home-more"><a href="/templates">Browse all templates <span aria-hidden="true">→</span></a></p>
</section>` : '';

  const cliSnippet = [
    'npx @und-ui/cli init --components button,dialog --theme kesar',
    'npx @und-ui/cli add tabs',
    'npx @und-ui/cli template add login-card src/pages',
    'npx @und-ui/cli theme create mybrand --accent "#0b7a75"',
    'npx @und-ui/cli doctor',
  ].join('\n');
  const cli = html`
<section class="home-sheet" aria-labelledby="home-cli-h">
  <h2 id="home-cli-h" class="home-h2">Set up from the terminal</h2>
  <p class="home-lead">The <code>und</code> command detects your stack and writes the setup, prints imports for the components you use, shows docs offline, copies templates and creates themes. Every command has JSON output for agents.</p>
  <div class="home-term">${codeBlock(cliSnippet, 'sh', { title: 'Terminal' })}</div>
  <p class="home-more"><a href="/docs/cli">Read the CLI guide <span aria-hidden="true">→</span></a></p>
</section>`;

  const body = html`<div class="home">${hero}${intro}${themes}${comps}${templatesSec}${cli}${agents}${stacks}${speed}${news}${faq}</div>`;

  const fence = (lang, code) => '```' + lang + '\n' + code + '\n```';
  const markdown = `# UND UI

An open-source design system for every stack, built for people and agents.

UND UI is an open-source design system with ${nComp} accessible web components, a CSS-only layer, wrappers for React, Vue, Angular, Svelte and Solid, and native previews for Flutter, SwiftUI, Jetpack Compose and React Native, all built from one set of design tokens.

v${v} · ${nComp} web components · MIT

- [Get started](/docs/getting-started)
- [Browse components](/components)
- [Themes](/themes)
- [Changelog](/changelog)
- [GitHub](https://github.com/mayank-urnextdoor/und-ui)

## Start anywhere. Change anything. Ship faster.

- Start anywhere: paste three lines from a CDN into one HTML file, or install from npm, pub.dev, Swift Package Manager or JitPack.
- Change anything: ${ctx.themes.length} themes (${ctx.themes.map((t) => t.name).join(", ")}) and light and dark modes come from tokens.
- Ship faster: real inputs, labels and errors stay in the light DOM, and you load only the elements a page uses.

## Works in every stack

CDN, no build step:

${fence('html', cdnSnippet)}

npm:

${fence('sh', 'npm install @und-ui/core @und-ui/css @und-ui/tokens')}

React:

${fence('tsx', reactSnippet)}

Flutter (preview):

${fence('sh', 'flutter pub add und_ui')}

SwiftUI (preview):

${fence('swift', swiftSnippet)}

Jetpack Compose (preview):

${fence('kotlin', composeSnippet)}

## A design system your agent can use

- [/llms.txt](/llms.txt): an index of every page
- [/llms-full.txt](/llms-full.txt): the full docs in one file
- [/docs/getting-started.md](/docs/getting-started.md): every page also has a .md twin
- custom-elements.json: every element, attribute, slot and event

## Design for speed

${STATS.map(([b, s]) => `- ${b}: ${s}`).join('\n')}

## Questions

${FAQ.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n')}
`;

  return [{
    path: '/',
    file: 'index.html',
    fullTitle: 'UND UI: open-source design system for every stack',
    title: 'UND UI',
    description,
    section: 'home',
    sidebar: null,
    breadcrumbs: [{ name: 'Home', path: '/' }],
    updated: ctx.und.syncedAt,
    body,
    markdown,
    faq: FAQ,
    scripts: [ctx.assets.js('home.js'), ctx.assets.js('thumbs.js')],
  }];
}
