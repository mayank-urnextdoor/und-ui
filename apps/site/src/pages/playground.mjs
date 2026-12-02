// /playground (editor) and /playground/frame (the sandboxed preview, bare, noindex).
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { html, jsonScript } from '../lib/html.mjs';

const EXAMPLES = [
  {
    id: 'buttons',
    label: 'Buttons',
    html: `<und-stack gap="4">
  <und-stack direction="row" gap="3" wrap>
    <und-button variant="solid">Solid</und-button>
    <und-button variant="soft">Soft</und-button>
    <und-button variant="outline">Outline</und-button>
    <und-button variant="ghost">Ghost</und-button>
  </und-stack>
  <und-stack direction="row" gap="3" wrap>
    <und-button tone="success">Confirm order</und-button>
    <und-button tone="warning">Review</und-button>
    <und-button tone="danger" variant="outline">Delete account</und-button>
    <und-button disabled>Unavailable</und-button>
  </und-stack>
</und-stack>`,
  },
  {
    id: 'form',
    label: 'Form with validation',
    html: `<form>
  <und-stack gap="4">
    <und-text-field label="Full name" name="name" placeholder="Asha Rao" required></und-text-field>
    <und-text-field label="Email" name="email" type="email" placeholder="asha@example.com" description="We send the receipt here." required></und-text-field>
    <und-select label="City" name="city" placeholder="Choose a city" required>
      <select name="city">
        <option value="pune">Pune</option>
        <option value="patna">Patna</option>
        <option value="blr">Bengaluru</option>
      </select>
    </und-select>
    <und-checkbox label="Send me order updates">
      <input type="checkbox" name="updates" aria-label="Send me order updates" />
    </und-checkbox>
    <und-button type="submit">Place order</und-button>
  </und-stack>
</form>`,
  },
  {
    id: 'dialog',
    label: 'Dialog',
    html: `<und-button command="--und-open" commandfor="pg-dialog">Edit address</und-button>
<und-dialog id="pg-dialog" label="Delivery address">
  <span slot="description">Orders ship to this address from tomorrow.</span>
  <und-text-field label="Address line" name="line1" value="12, Koregaon Park Road"></und-text-field>
  <und-text-field label="City" name="city" value="Pune"></und-text-field>
  <und-stack slot="footer" direction="row" gap="2" justify-content="end">
    <und-button variant="ghost" tone="neutral" command="--und-close" commandfor="pg-dialog">Cancel</und-button>
    <und-button command="--und-close" commandfor="pg-dialog">Save address</und-button>
  </und-stack>
</und-dialog>`,
  },
  {
    id: 'tabs',
    label: 'Tabs',
    html: `<und-tabs value="overview" label="Course details">
  <und-tab value="overview">Overview</und-tab>
  <und-tab value="syllabus">Syllabus</und-tab>
  <und-tab value="fees">Fees</und-tab>
  <und-tab-panel value="overview"><p>A 12-week course taught in Pune and online.</p></und-tab-panel>
  <und-tab-panel value="syllabus"><p>Algebra, geometry and statistics.</p></und-tab-panel>
  <und-tab-panel value="fees"><p>Rs 24,000 for the full course.</p></und-tab-panel>
</und-tabs>`,
  },
  {
    id: 'table',
    label: 'Table',
    html: `<und-table striped label="Students">
  <table>
    <caption>Students and scores</caption>
    <thead>
      <tr>
        <th scope="col" aria-sort="ascending"><button type="button">Name</button></th>
        <th scope="col">City</th>
        <th scope="col" aria-sort="none"><button type="button">Score</button></th>
      </tr>
    </thead>
    <tbody>
      <tr><td>Asha Rao</td><td>Pune</td><td>92</td></tr>
      <tr><td>Meera Iyer</td><td>Bengaluru</td><td>88</td></tr>
      <tr><td>Rohan Gupta</td><td>Patna</td><td>76</td></tr>
      <tr><td>Vikram Singh</td><td>Jaipur</td><td>81</td></tr>
    </tbody>
  </table>
</und-table>`,
  },
  {
    id: 'chat',
    label: 'Chat',
    html: `<und-chat-layout label="Support chat">
  <und-text slot="header" weight="semibold">Order #48213</und-text>
  <und-chat-message variant="system" text="Chat started on 2 December"></und-chat-message>
  <und-chat-message variant="user" author="Asha Rao" time="2026-12-02T10:15:00+05:30" status="sent" text="Where is my order? It was due in Pune yesterday."></und-chat-message>
  <und-chat-message variant="assistant" author="Support" time="2026-12-02T10:16:00+05:30" format="plain" text="It left the Pune hub this morning and will reach you by 6 pm today."></und-chat-message>
  <und-chat-composer slot="composer" label="Message" placeholder="Type a reply"></und-chat-composer>
</und-chat-layout>`,
  },
];

const THEMES = ['ujala', 'kesar', 'neem', 'mitti', 'raat', 'sutra'];
const cap = (s) => s[0].toUpperCase() + s.slice(1);

const FAQ = [
  { q: 'Is the UND UI playground safe to paste code into?', a: 'Your markup runs inside a sandboxed iframe with no access to this site. It is also sanitised first: scripts, event handler attributes, iframes, styles and javascript: or data: URLs are removed. Nothing you type is sent to a server.' },
  { q: 'Why do my script tags not run?', a: 'The playground previews markup, not programs. It strips script elements and on* attributes on purpose. Use the UND UI elements and their attributes to build the interface.' },
  { q: 'How do I share what I built?', a: 'Press Share link. The code, theme and mode are packed into the address after the # sign, so the link works without an account and the code never reaches a server.' },
];

// The frame script imports the sanitiser. Published assets get hashed names, so relative
// imports would break: inline the sanitiser into one generated file instead.
function bundleFrame(ctx) {
  const dir = join(ctx.root, 'src/js');
  const sanitize = readFileSync(join(dir, 'playground-sanitize.js'), 'utf8').replace(/^export /gm, '');
  const frame = readFileSync(join(dir, 'playground-frame.js'), 'utf8').replace(/^import .*$/m, '');
  mkdirSync(join(ctx.root, '.cache'), { recursive: true });
  const out = join(ctx.root, '.cache/playground-frame.js');
  writeFileSync(out, `${sanitize}\n${frame}`);
  return ctx.assets.publish(out, 'js');
}

export async function pages(ctx) {
  const frameJs = bundleFrame(ctx);
  const editorJs = ctx.assets.js('playground.js');
  const def = EXAMPLES[0];
  const data = Object.fromEntries(EXAMPLES.map((e) => [e.id, { label: e.label, html: e.html }]));

  const body = html`<article class="pg">
  <header class="pg-head">
    <h1>Playground</h1>
    <p class="pg-lead">Write UND UI markup on the left and see it live on the right. Pick an example, switch theme and mode, then copy the HTML or share a link. Everything runs in your browser.</p>
  </header>

  <p class="pg-note" data-pg-nojs>JavaScript is off, so the live preview is unavailable. The editor below shows the default example; copy it into any page that loads UND UI.</p>

  <div class="pg-controls" data-pg-js hidden>
    <label class="pg-field">Example
      <select data-pg-example>${EXAMPLES.map((e) => html`<option value="${e.id}">${e.label}</option>`)}</select>
    </label>
    <label class="pg-field">Theme
      <select data-pg-theme>${THEMES.map((t) => html`<option value="${t}">${cap(t)}</option>`)}</select>
    </label>
    <label class="pg-field">Mode
      <select data-pg-mode><option value="light">Light</option><option value="dark">Dark</option><option value="system">System</option></select>
    </label>
    <div class="pg-actions">
      <button type="button" class="pg-btn pg-btn--primary" data-pg-run>Run</button>
      <button type="button" class="pg-btn" data-pg-copy>Copy HTML</button>
      <button type="button" class="pg-btn" data-pg-share>Share link</button>
      <button type="button" class="pg-btn" data-pg-reset>Reset</button>
    </div>
  </div>

  <div class="pg-panes">
    <div class="pg-pane">
      <label class="pg-label" for="pg-code">HTML</label>
      <textarea id="pg-code" class="pg-code" data-pg-code spellcheck="false" autocomplete="off" autocapitalize="off" rows="18" aria-describedby="pg-keys">${def.html}</textarea>
      <p class="pg-hint" id="pg-keys" data-pg-js hidden>Ctrl or Cmd with Enter runs. Tab inserts two spaces; press Escape, then Tab, to leave the editor.</p>
    </div>
    <div class="pg-pane" data-pg-js hidden>
      <span class="pg-label" id="pg-preview-label">Preview</span>
      <iframe class="pg-frame" data-pg-frame sandbox="allow-scripts" src="/playground/frame" title="Preview" aria-labelledby="pg-preview-label" loading="eager"></iframe>
    </div>
  </div>
  <p class="pg-status" role="status" aria-live="polite" data-pg-status></p>
  <script type="application/json" id="pg-examples">${jsonScript(data)}</script>

  <section class="pg-more" aria-labelledby="how-it-works">
    <h2 id="how-it-works">How the playground works</h2>
    <p>The preview is a separate page in a sandboxed iframe. Your markup is parsed, stripped of scripts, event handlers, iframes, styles and unsafe URLs, then placed into the frame. The frame cannot read this page, cookies or storage. UND UI elements load on demand, so only the ones you use are fetched.</p>
    <p>Want more than a snippet? See the <a href="/docs/getting-started">getting started guide</a> and the <a href="/components">component list</a>.</p>
  </section>

  <section class="pg-more" aria-labelledby="faq">
    <h2 id="faq">Questions</h2>
    ${FAQ.map((f) => html`<h3>${f.q}</h3><p>${f.a}</p>`)}
  </section>
</article>`;

  const md = `# Playground

Write UND UI markup and see it live at https://ui.urnextdoor.com/playground. Pick an example, switch theme and mode, copy the HTML or share a link. The preview runs in a sandboxed iframe and your markup is sanitised first (scripts, event handlers, iframes, styles and javascript:/data: URLs are removed).

## Default example

\`\`\`html
${def.html}
\`\`\`

## Questions

${FAQ.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n')}
`;

  const frameBody = html`<div class="pg-frame-root" data-frame-root></div>`;

  return [
    {
      path: '/playground',
      file: 'playground.html',
      title: 'Playground',
      description: 'Try UND UI in your browser: edit HTML, run examples, switch theme and mode, copy the code or share a link. Runs in a sandbox, no sign-up.',
      section: 'playground',
      updated: ctx.und.syncedAt,
      breadcrumbs: [{ name: 'Playground', path: '/playground' }],
      sidebar: null,
      toc: [{ id: 'how-it-works', text: 'How the playground works', level: 2 }, { id: 'faq', text: 'Questions', level: 2 }],
      body,
      markdown: md,
      faq: FAQ,
      scripts: [editorJs],
      und: { autoload: true },
    },
    {
      path: '/playground/frame',
      file: 'playground/frame.html',
      title: 'Playground preview',
      description: 'The sandboxed preview frame used by the UND UI playground. It has no content of its own.',
      section: 'playground',
      robots: 'noindex, nofollow',
      bare: true,
      sidebar: null,
      body: frameBody,
      markdown: '',
      scripts: [frameJs],
      und: { autoload: true },
    },
  ];
}
