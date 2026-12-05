// /components and /components/<id> (one page per spec). Data: ctx.components, ctx.categories.
import { html, raw } from '../lib/html.mjs';
import { codeBlock } from '../views/partials/code.mjs';

const PLATFORM_NAMES = [
  ['web', 'Web components'],
  ['css', 'CSS only'],
  ['flutter', 'Flutter'],
  ['swiftui', 'SwiftUI'],
  ['compose', 'Jetpack Compose'],
  ['react-native', 'React Native'],
];
const STATUS_LABEL = { experimental: 'Experimental', planned: 'Planned', 'n/a': 'Not applicable' };
const statusLabel = (s) => STATUS_LABEL[s] || String(s || 'Unknown');

const fmt = (v) => (v === null || v === undefined || v === '' ? null : typeof v === 'string' ? v : JSON.stringify(v));
const pascal = (tag) => tag.replace(/(^|-)([a-z0-9])/g, (_, __, c) => c.toUpperCase());
const NONE = 'none';

function table(headers, rows, caption) {
  return html`<div class="table-wrap"><table>${caption ? html`<caption class="sr-only">${caption}</caption>` : ''}<thead><tr>${headers.map((h) => html`<th scope="col">${h}</th>`)}</tr></thead><tbody>${rows.map((r) => html`<tr>${r.map((c, i) => (i === 0 ? html`<th scope="row">${c}</th>` : html`<td>${c}</td>`))}</tr>`)}</tbody></table></div>`;
}
const mdTable = (headers, rows) =>
  [`| ${headers.join(' | ')} |`, `| ${headers.map(() => '---').join(' | ')} |`, ...rows.map((r) => `| ${r.map((c) => String(c).replace(/\|/g, '\\|').replace(/\n/g, ' ')).join(' | ')} |`)].join('\n');

const code = (s) => html`<code>${s}</code>`;
const mdc = (s) => '`' + s + '`';

function description(c) {
  const suffix = ' Accessible web component for React, Vue, Angular and HTML.';
  let d = c.summary;
  if (d.length + suffix.length <= 155) d += suffix;
  else if (d.length > 155) d = d.slice(0, 152).replace(/\s+\S*$/, '') + '...';
  if (d.length < 70) d += ' Props, events, keyboard support and examples for UND UI.';
  return d.slice(0, 155);
}

function faqFor(c) {
  const out = [];
  const kb = c.a11y.keyboard || [];
  if (kb.length) {
    const list = kb.map((k) => `${k.key}: ${String(k.action).replace(/\.$/, '')}`).join('. ');
    out.push({ q: `How do I use the ${c.name} component with a keyboard?`, a: `${list}.` });
  } else {
    out.push({ q: `Does the ${c.name} component need keyboard handling?`, a: `The ${c.name} component defines no keyboard interaction of its own. ${c.a11y.role ? `It exposes ${c.a11y.role}. ` : ''}Any focusable content you place inside it keeps its normal keyboard behaviour.` });
  }
  if (c.a11y.name || c.a11y.role) {
    out.push({
      q: `What accessible name and role does ${c.tag} expose?`,
      a: `${c.a11y.role ? `Role: ${c.a11y.role}. ` : ''}${c.a11y.name ? `Accessible name: ${String(c.a11y.name).replace(/\.$/, '')}.` : ''}`.trim(),
    });
  }
  const hasProp = (n) => c.props.some((p) => p.name === n);
  if (hasProp('open')) {
    const ev = c.events.find((e) => /open-change|toggle|open/.test(e.name));
    out.push({
      q: `How do I open and close ${c.tag}?`,
      a: `Set the open attribute or property to true or false${ev ? `, and listen for the ${ev.name} event to react to the user opening or closing it` : ''}. Setting the property from code does not fire the change event.`,
    });
  } else if (hasProp('name') && hasProp('value')) {
    out.push({
      q: `Does ${c.tag} work inside a form?`,
      a: `It has name and value attributes, so you can set its field name and initial value like a native control. See the API table for the full list of props${c.events.length ? ` and the ${c.events[0].name} event` : ''}.`,
    });
  } else if (c.props.length) {
    const p = c.props[0];
    out.push({ q: `Which props does ${c.tag} have?`, a: `It has ${c.props.length} ${c.props.length === 1 ? 'prop' : 'props'}, starting with ${p.attribute || p.name}: ${p.description.replace(/\.$/, '')}. The API table lists all of them.` });
  }
  const native = PLATFORM_NAMES.slice(2).filter(([k]) => c.status[k] === 'experimental').map(([, n]) => n);
  out.push({
    q: `Is the ${c.name} component available for Flutter, SwiftUI, Compose and React Native?`,
    a: native.length
      ? `Not everywhere yet. In UND UI 0.2.0 it is experimental on ${native.join(', ')}; the other native platforms are planned or not applicable.`
      : `Not yet. In UND UI 0.2.0 the native Flutter, SwiftUI, Compose and React Native versions are ${[...new Set(PLATFORM_NAMES.slice(2).map(([k]) => statusLabel(c.status[k]).toLowerCase()))].join(' or ')}. The web component is experimental and works in React, Vue, Angular and plain HTML.`,
  });
  return out.slice(0, 4);
}

function related(c, ctx) {
  const cat = ctx.categories.find((x) => x.slug === c.category);
  const ids = cat.components;
  const i = ids.indexOf(c.id);
  const by = new Map(ctx.components.map((x) => [x.id, x]));
  const picked = ids
    .filter((id) => id !== c.id)
    .sort((a, b) => Math.abs(ids.indexOf(a) - i) - Math.abs(ids.indexOf(b) - i) || ids.indexOf(a) - ids.indexOf(b))
    .slice(0, 6);
  return picked.sort((a, b) => ids.indexOf(a) - ids.indexOf(b)).map((id) => by.get(id));
}

function usage(c, ctx) {
  const v = ctx.und.version;
  const cdn = `<script type="module" src="https://cdn.jsdelivr.net/npm/@und-ui/core@${v}/dist/cdn/autoloader.js"></script>\n\n<${c.tag}></${c.tag}>`;
  const cls = c.cem.className || pascal(c.tag);
  const npm = c.cem.npmEntry ? `import '${c.cem.npmEntry}';\n` : null;
  const react = `import { ${cls} } from '@und-ui/react';\n\nexport function Example() {\n  return <${cls} />;\n}`;
  const vue = `<script setup>\nimport { ${cls} } from '@und-ui/vue';\n</script>\n\n<template>\n  <${cls} />\n</template>`;
  const angular = `import { ${cls} } from '@und-ui/angular';\n\n// add ${cls} to the imports of your standalone component`;
  const cssOnly = c.cssClass ? `<div class="${c.cssClass.replace(/^\./, '')}">...</div>` : null;
  return { cdn, npm, react, vue, angular, cssOnly, cls };
}

function a11yFactsOf(a) {
  const f = [];
  if (a.role) f.push(['Role', a.role]);
  if (a.name) f.push(['Accessible name', a.name]);
  if (a.description) f.push(['Description', a.description]);
  if (a.announce) f.push(['Announcements', Array.isArray(a.announce) ? a.announce.join(' ') : a.announce]);
  if (a.minTarget) f.push(['Minimum target size', typeof a.minTarget === 'string' ? a.minTarget : JSON.stringify(a.minTarget)]);
  return f;
}

function mdFor(c, ctx, u, faq, rel, demos) {
  const L = [];
  L.push(`# ${c.name}`, '', `${c.summary} Status: ${statusLabel(c.status.web)} (UND UI ${ctx.und.version}).`, '', `Element: ${mdc('<' + c.tag + '>')}. Category: ${c.categoryLabel}. Updated ${ctx.und.syncedAt}.`, '');
  L.push('## Examples', '');
  for (const d of demos) L.push(`### ${d.title}`, '', '```html', d.html, '```', '');
  L.push('## Usage', '', 'CDN, no build step:', '', '```html', u.cdn, '```', '');
  if (u.npm) L.push('npm (register only this element):', '', '```js', u.npm.trim(), '```', '');
  L.push('React:', '', '```tsx', u.react, '```', '', 'Vue:', '', '```vue', u.vue, '```', '', 'Angular:', '', '```ts', u.angular, '```', '');
  if (u.cssOnly) L.push(`CSS only (class from @und-ui/css): ${mdc(c.cssClass)}`, '', '```html', u.cssOnly, '```', '');
  L.push('Native platforms:', '', ...PLATFORM_NAMES.slice(2).map(([k, n]) => `- ${n} (${statusLabel(c.status[k]).toLowerCase()}): ${c.platforms[k]?.mapping || 'no mapping yet'}`), '');
  L.push('## API', '');
  if (c.props.length) L.push(mdTable(['Attribute', 'Property', 'Type', 'Default', 'Description'], c.props.map((p) => [p.attribute ? mdc(p.attribute) : 'property only', mdc(p.name), p.values ? p.values.join(' | ') : p.type, fmt(p.default) ?? NONE, p.description])), '');
  else L.push('No props.', '');
  if (c.events.length) L.push('Events:', '', mdTable(['Event', 'Detail', 'Description'], c.events.map((e) => [mdc(e.name), e.detail ? mdc(e.detail) : NONE, e.description || ''])), '');
  if (c.slots.length) L.push('Slots:', '', mdTable(['Slot', 'Description'], c.slots.map((s) => [mdc(s.name), s.description])), '');
  if (c.cem.parts.length) L.push('CSS parts:', '', mdTable(['Part', 'Description'], c.cem.parts.map((p) => [mdc(p.name), p.description])), '');
  if (c.cem.cssProperties.length) L.push('CSS custom properties:', '', mdTable(['Property', 'Description'], c.cem.cssProperties.map((p) => [mdc(p.name), p.description])), '');
  if (c.children.length) L.push(`Child elements: ${c.children.map((t) => mdc(t)).join(', ')}.`, '');
  L.push('## Accessibility', '');
  for (const [k, v] of a11yFactsOf(c.a11y)) L.push(`- ${k}: ${v}`);
  for (const n of c.a11y.notes || []) L.push(`- ${n}`);
  if (c.apg) L.push(`- ARIA Authoring Practices pattern: ${c.apg}`);
  L.push('');
  if ((c.a11y.keyboard || []).length) L.push(mdTable(['Key', 'Action'], c.a11y.keyboard.map((k) => [k.key, k.action])), '');
  else L.push('No keyboard interaction of its own.', '');
  const tk = Object.entries(c.tokens);
  if (tk.length) L.push('## Design tokens', '', mdTable(['Part', 'Token'], tk.map(([k, v]) => [mdc(k), mdc(String(v))])), '');
  L.push('## Platform support', '', mdTable(['Platform', 'Status', 'Mapping'], PLATFORM_NAMES.map(([k, n]) => [n, statusLabel(c.status[k]), k === 'web' ? `${mdc('<' + c.tag + '>')}${c.platforms.web?.notes ? ' ' + c.platforms.web.notes : ''}` : k === 'css' ? (c.cssClass ? mdc(c.cssClass) : NONE) : c.platforms[k]?.mapping || NONE])), '');
  L.push('## FAQ', '');
  for (const f of faq) L.push(`### ${f.q}`, '', f.a, '');
  L.push('## Related', '', ...rel.map((r) => `- [${r.name}](${ctx.site.baseUrl}${r.path}): ${r.summary}`), '', `[View the spec on GitHub](${c.specUrl})`, '');
  return L.join('\n');
}

function componentPage(c, ctx) {
  const demos = c.demos.length ? c.demos : [{ title: 'Example', html: `<${c.tag}></${c.tag}>` }];
  const u = usage(c, ctx);
  const faq = faqFor(c);
  const rel = related(c, ctx);
  const a = c.a11y;
  const tk = Object.entries(c.tokens);
  const toc = [{ id: 'examples', text: 'Examples', level: 2 }, { id: 'usage', text: 'Usage', level: 2 }, { id: 'api', text: 'API', level: 2 }, { id: 'accessibility', text: 'Accessibility', level: 2 }];
  if (tk.length) toc.push({ id: 'design-tokens', text: 'Design tokens', level: 2 });
  toc.push({ id: 'platform-support', text: 'Platform support', level: 2 }, { id: 'faq', text: 'FAQ', level: 2 }, { id: 'related', text: 'Related', level: 2 });

  const apiBlocks = [];
  apiBlocks.push(c.props.length
    ? html`<h3 id="props">Properties and attributes</h3>${table(['Attribute', 'Property', 'Type', 'Default', 'Description'], c.props.map((p) => [
      p.attribute ? code(p.attribute) : html`<span class="comp-muted">property only</span>`,
      code(p.name),
      p.values ? html`${p.values.map((x, i) => html`${i ? ' | ' : ''}${code(x)}`)}` : p.type,
      fmt(p.default) === null ? html`<span class="comp-muted">${NONE}</span>` : code(fmt(p.default)),
      html`${p.description}${p.platforms ? html` <span class="comp-muted">(${p.platforms.join(', ')} only)</span>` : ''}`,
    ]), `${c.name} properties`)}`
    : html`<h3 id="props">Properties and attributes</h3><p>${c.name} has no props.</p>`);
  if (c.events.length) apiBlocks.push(html`<h3 id="events">Events</h3>${table(['Event', 'Detail', 'Description'], c.events.map((e) => [code(e.name), e.detail ? code(e.detail) : html`<span class="comp-muted">${NONE}</span>`, `${e.description || ''}${e.cancelable ? ' Cancelable.' : ''}`]), `${c.name} events`)}`);
  if (c.slots.length) apiBlocks.push(html`<h3 id="slots">Slots</h3>${table(['Slot', 'Description'], c.slots.map((s) => [code(s.name), s.description]), `${c.name} slots`)}`);
  if (c.cem.parts.length) apiBlocks.push(html`<h3 id="css-parts">CSS parts</h3>${table(['Part', 'Description'], c.cem.parts.map((p) => [code(`::part(${p.name})`), p.description]), `${c.name} CSS parts`)}`);
  if (c.cem.cssProperties.length) apiBlocks.push(html`<h3 id="css-properties">CSS custom properties</h3>${table(['Property', 'Description'], c.cem.cssProperties.map((p) => [code(p.name), p.description]), `${c.name} CSS custom properties`)}`);
  if (c.children.length) apiBlocks.push(html`<h3 id="child-elements">Child elements</h3><p>Used together with ${c.children.map((t, i) => html`${i ? ', ' : ''}${code(t)}`)}.</p>`);
  if (c.anatomy.length) apiBlocks.push(html`<h3 id="anatomy">Anatomy</h3><p>${c.anatomy.map((t, i) => html`${i ? ', ' : ''}${code(t)}`)}.</p>`);

  const facts = a11yFactsOf(a);
  const desc = description(c);

  const body = html`
<header class="comp-head">
  <p class="comp-eyebrow">${c.categoryLabel}</p>
  <h1>${c.name} <span class="status-pill status-pill--${String(c.status.web).replace(/[^a-z]/g, '')}">${statusLabel(c.status.web)}</span></h1>
  <p class="comp-lead">${c.summary}</p>
  <p class="comp-meta">Element ${code('<' + c.tag + '>')}. UND UI ${ctx.und.version}. Updated <time datetime="${ctx.und.syncedAt}">${ctx.und.syncedAt}</time>.</p>
</header>

<h2 id="examples">Examples</h2>
${demos.map((d) => html`<section class="demo"><h3>${d.title}</h3><div class="demo__stage" role="group" tabindex="0" aria-label="Live example: ${d.title}">${raw(d.html)}</div>${codeBlock(d.html, 'html')}</section>`)}

<h2 id="usage">Usage</h2>
<h3 id="usage-cdn">CDN, no build step</h3>
<p>The autoloader loads only the elements that appear on the page.</p>
${codeBlock(u.cdn, 'html')}
${u.npm ? html`<h3 id="usage-npm">npm</h3><p>Register just this element from ${code('@und-ui/core')}.</p>${codeBlock(u.npm, 'js')}` : ''}
<h3 id="usage-react">React</h3>
${codeBlock(u.react, 'tsx')}
<h3 id="usage-vue">Vue</h3>
${codeBlock(u.vue, 'html')}
<h3 id="usage-angular">Angular</h3>
${codeBlock(u.angular, 'ts')}
${u.cssOnly ? html`<h3 id="usage-css">CSS only</h3><p>Without JavaScript, the ${code('@und-ui/css')} package styles a native element with the ${code(c.cssClass)} class.</p>${codeBlock(u.cssOnly, 'html')}` : ''}
<h3 id="usage-native">Flutter, SwiftUI, Compose and React Native</h3>
<ul>${PLATFORM_NAMES.slice(2).map(([k, n]) => html`<li><strong>${n}</strong> (${statusLabel(c.status[k]).toLowerCase()}): ${c.platforms[k]?.mapping || 'no mapping yet'}</li>`)}</ul>

<h2 id="api">API</h2>
${apiBlocks}

<h2 id="accessibility">Accessibility</h2>
${facts.length ? html`<ul>${facts.map(([k, v]) => html`<li><strong>${k}:</strong> ${v}</li>`)}</ul>` : ''}
<h3 id="keyboard">Keyboard</h3>
${(a.keyboard || []).length ? table(['Key', 'Action'], a.keyboard.map((k) => [code(k.key), k.action]), `${c.name} keyboard interaction`) : html`<p>${c.name} has no keyboard interaction of its own.</p>`}
${(a.notes || []).length ? html`<h3 id="a11y-notes">Notes</h3><ul>${a.notes.map((n) => html`<li>${n}</li>`)}</ul>` : ''}
${c.apg ? html`<p>Follows the <a href="${c.apg}" rel="noopener">ARIA Authoring Practices pattern</a>. UND UI 0.2.0 is experimental and has not had a manual screen reader pass.</p>` : html`<p>UND UI 0.2.0 is experimental and has not had a manual screen reader pass.</p>`}

${tk.length ? html`<h2 id="design-tokens">Design tokens</h2><p>Each part reads these ${code('--und-*')} tokens, so a theme can restyle it.</p>${table(['Part', 'Token'], tk.map(([k, v]) => [code(k), code(String(v))]), `${c.name} design tokens`)}` : ''}

<h2 id="platform-support">Platform support</h2>
${table(['Platform', 'Status', 'Mapping'], PLATFORM_NAMES.map(([k, n]) => [n, statusLabel(c.status[k]), k === 'web' ? html`${code('<' + c.tag + '>')}${c.platforms.web?.notes ? html` ${c.platforms.web.notes}` : ''}` : k === 'css' ? (c.cssClass ? code(c.cssClass) : NONE) : c.platforms[k]?.mapping || NONE]), `${c.name} platform support`)}

<h2 id="faq">FAQ</h2>
<div class="comp-faq">${faq.map((f) => html`<h3>${f.q}</h3><p>${f.a}</p>`)}</div>

<h2 id="related">Related</h2>
<ul class="comp-related">${rel.map((r) => html`<li><a href="${r.path}">${r.name}</a>: ${r.summary}</li>`)}</ul>
<p><a class="comp-spec-link" href="${c.specUrl}" rel="noopener">View the spec on GitHub</a></p>`;

  return {
    path: c.path,
    file: `components/${c.id}.html`,
    title: `${c.name} component`.slice(0, 50),
    description: desc,
    section: 'components',
    updated: ctx.und.syncedAt,
    breadcrumbs: [{ name: 'Components', path: '/components' }, { name: c.name, path: c.path }],
    sidebar: 'components',
    toc,
    body,
    markdown: mdFor(c, ctx, u, faq, rel, demos),
    faq,
    scripts: [],
    jsonld: [{
      '@type': 'TechArticle',
      headline: `${c.name} component`,
      description: desc,
      dateModified: ctx.und.syncedAt,
      url: ctx.site.baseUrl + c.path,
      isPartOf: { '@id': ctx.site.baseUrl + '/#website' },
      about: { '@id': ctx.site.baseUrl + '/#software' },
    }],
  };
}

function indexPage(ctx, filterJs) {
  const n = ctx.components.length;
  const by = new Map(ctx.components.map((c) => [c.id, c]));
  const nCats = ctx.categories.length;
  const body = html`
<header class="comp-head">
  <h1>Components</h1>
  <p class="comp-lead">UND UI has ${n} web components in ${nCats} categories. Every component has live examples, an API table, keyboard and accessibility notes, design tokens and the status of its Flutter, SwiftUI, Compose and React Native versions. The web components are experimental in version ${ctx.und.version}.</p>
</header>
<div class="comp-filter" data-comp-filter hidden>
  <label for="comp-filter-input">Filter components</label>
  <input id="comp-filter-input" type="search" autocomplete="off" placeholder="Try dialog, table or date">
  <p class="comp-filter__status" role="status" data-comp-status></p>
</div>
${ctx.categories.map((cat) => html`<section class="comp-cat" data-comp-cat aria-labelledby="cat-${cat.slug}">
  <h2 id="cat-${cat.slug}">${cat.label} <span class="comp-count">${cat.components.length}</span></h2>
  <p>${cat.description}</p>
  <ul class="comp-grid">${cat.components.map((id) => by.get(id)).map((c) => html`<li class="comp-card" data-comp-card data-name="${(c.name + ' ' + c.tag + ' ' + c.summary).toLowerCase()}">${c.demos.length ? html`<div class="comp-card__preview" inert aria-hidden="true"><div class="comp-card__scale">${raw(c.demos[0].html)}</div></div>` : html`<div class="comp-card__preview comp-card__preview--empty" aria-hidden="true"><code>&lt;${c.tag}&gt;</code></div>`}<a class="comp-card__link" href="${c.path}"><span class="comp-card__name">${c.name}</span><span class="comp-card__tag">${c.tag}</span><span class="comp-card__sum">${c.summary}</span></a></li>`)}</ul>
</section>`)}
<p class="comp-empty" data-comp-empty hidden>No component matches that search.</p>`;
  const md = ['# Components', '', `UND UI has ${n} web components in ${nCats} categories.`, '',
    ...ctx.categories.flatMap((cat) => [`## ${cat.label}`, '', cat.description, '', ...cat.components.map((id) => by.get(id)).map((c) => `- [${c.name}](${ctx.site.baseUrl}${c.path}): ${c.summary}`), ''])].join('\n');
  return {
    path: '/components',
    file: 'components.html',
    title: 'Components',
    description: `Browse all ${n} UND UI web components in ${nCats} categories, with live examples, API tables, keyboard support and accessibility notes.`,
    section: 'components',
    updated: ctx.und.syncedAt,
    breadcrumbs: [{ name: 'Components', path: '/components' }],
    sidebar: 'components',
    body,
    markdown: md,
    scripts: [filterJs],
    jsonld: [{
      '@type': 'ItemList',
      name: 'UND UI components',
      numberOfItems: n,
      itemListElement: ctx.components.map((c, i) => ({ '@type': 'ListItem', position: i + 1, url: ctx.site.baseUrl + c.path, name: c.name })),
    }],
  };
}

export async function pages(ctx) {
  const filterJs = ctx.assets.js('components-filter.js');
  return [indexPage(ctx, filterJs), ...ctx.components.map((c) => componentPage(c, ctx))];
}
