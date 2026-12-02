// ctx.components (specs + CEM merged) and ctx.categories. Read-only inputs: .cache/und-ui.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import YAML from 'yaml';

const REPO = 'https://github.com/mayank-urnextdoor/und-ui';

const CATEGORIES = [
  ['Layout', 'layout', 'Containers and spacing primitives that arrange other components without adding visual noise.'],
  ['Basics', 'basics', 'Everyday building blocks: buttons, links, badges, progress, avatars and cards.'],
  ['Content and feedback', 'content-and-feedback', 'Text, code, lists and the messages that tell people what happened.'],
  ['Forms', 'forms', 'Form-associated inputs and the field wrapper that labels and validates them.'],
  ['Buttons, choices and steps', 'buttons-choices-and-steps', 'Grouped buttons, segmented choices, toolbars, selectable cards and steppers.'],
  ['Overlays and menus', 'overlays-and-menus', 'Dialogs, drawers, popovers, tooltips, menus and toasts that sit above the page.'],
  ['Date and time', 'date-and-time', 'Calendar and date, time and date-time inputs with locale-aware formatting.'],
  ['Navigation', 'navigation', 'Navigation bars, tabs, breadcrumbs, trees and disclosure widgets.'],
  ['Data', 'data', 'Tables and multi-value inputs for working with sets of records.'],
  ['AI chat', 'ai-chat', 'Building blocks for chat interfaces: layout, messages, composer, markdown and citations.'],
];

// Category membership and order come from the README Components section of the und-ui repo,
// snapshotted in component-order.json (regenerate it when components are added).
function readmeOrder(specIds) {
  const order = JSON.parse(readFileSync(new URL('./component-order.json', import.meta.url), 'utf8'));
  return CATEGORIES.map(([label, slug, description]) => ({
    label, slug, description, components: (order[label] || []).filter((id) => specIds.has(id)),
  }));
}

function parseDemos(raw) {
  const out = [];
  const re = /<!--\s*example:\s*(.+?)\s*-->/g;
  const marks = [...raw.matchAll(re)];
  if (!marks.length) return raw.trim() ? [{ title: 'Example', html: raw.trim() }] : [];
  marks.forEach((m, i) => {
    const body = raw.slice(m.index + m[0].length, i + 1 < marks.length ? marks[i + 1].index : undefined).trim();
    if (body) out.push({ title: m[1], html: body });
  });
  return out;
}

export default async (ctx) => {
  const vend = join(ctx.root, '.cache/und-ui');
  const specDir = join(vend, 'specs/components');
  const cem = JSON.parse(readFileSync(join(vend, 'custom-elements.json'), 'utf8'));
  const cdnDir = join(vend, 'core/cdn');

  const byTag = new Map(); // tag -> { decl, modulePath }
  const byModule = new Map(); // modulePath -> [tags]
  for (const m of cem.modules) {
    for (const d of m.declarations || []) {
      if (!d.tagName) continue;
      byTag.set(d.tagName, { decl: d, modulePath: m.path });
      if (!byModule.has(m.path)) byModule.set(m.path, []);
      byModule.get(m.path).push(d.tagName);
    }
  }
  ctx.cemTags = byTag; // tag -> { decl, modulePath } for tests and other builders

  const specs = new Map();
  for (const f of readdirSync(specDir).filter((x) => x.endsWith('.yaml')).sort()) {
    const s = YAML.parse(readFileSync(join(specDir, f), 'utf8'));
    specs.set(s.id, s);
  }

  const cats = readmeOrder(new Set(specs.keys()));
  const catOf = new Map();
  cats.forEach((c) => c.components.forEach((id) => catOf.set(id, c)));

  const components = [];
  for (const [id, s] of specs) {
    const cat = catOf.get(id);
    if (!cat) throw new Error(`10-und: spec "${id}" is not in any README category`);
    const ent = byTag.get(s.tag);
    const decl = ent?.decl;
    const base = ent ? ent.modulePath.split('/').pop().replace(/\.ts$/, '') : null;
    const npmEntry = base && existsSync(join(cdnDir, `${base}.js`)) ? `@und-ui/core/${base}.js` : null;
    const demoFile = join(ctx.root, 'src/content/demos', `${id}.html`);
    components.push({
      id,
      name: s.name,
      tag: s.tag,
      path: `/components/${id}`,
      summary: String(s.summary || '').trim(),
      category: cat.slug,
      categoryLabel: cat.label,
      status: s.status || {},
      apg: s.apg || null,
      anatomy: s.anatomy || [],
      props: Object.entries(s.props || {}).map(([name, p]) => ({
        name,
        attribute: p.attribute ?? null,
        type: p.type || '',
        values: p.values || null,
        default: p.default ?? null,
        description: String(p.description || '').trim(),
        platforms: p.platforms || null,
      })),
      events: s.events || [],
      slots: Object.entries(s.slots || {}).map(([name, description]) => ({ name, description: String(description) })),
      states: s.states || [],
      tokens: s.tokens || {},
      a11y: s.a11y || {},
      platforms: s.platforms || {},
      cssClass: s.platforms?.web?.cssClass || null,
      children: ent ? byModule.get(ent.modulePath).filter((t) => t !== s.tag) : [],
      cem: {
        className: decl?.name || null,
        parts: (decl?.cssParts || []).map((p) => ({ name: p.name, description: p.description || '' })),
        cssProperties: (decl?.cssProperties || []).map((p) => ({ name: p.name, description: p.description || '' })),
        attributes: (decl?.attributes || []).map((a) => a.name),
        module: ent?.modulePath || null,
        npmEntry,
      },
      specUrl: `${REPO}/blob/main/specs/components/${id}.yaml`,
      demos: existsSync(demoFile) ? parseDemos(readFileSync(demoFile, 'utf8')) : [],
    });
  }

  const order = new Map();
  cats.forEach((c, ci) => c.components.forEach((id, i) => order.set(id, ci * 1000 + i)));
  components.sort((a, b) => order.get(a.id) - order.get(b.id));

  ctx.components = components;
  ctx.categories = cats.map((c) => ({ slug: c.slug, label: c.label, description: c.description, components: c.components }));
};
