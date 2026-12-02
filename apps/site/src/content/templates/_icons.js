/* Icon data from Lucide (ISC, (c) Lucide Contributors; https://lucide.dev/license). Generated for the
 * template previews: every und-icon[name] inside a .tpl-* root gets its drawing from this table through the
 * element's `definition` property, so no global registry or SVG string is involved. */
const ICONS = {
  'arrow-right': [["path", { d: "M5 12h14" }], ["path", { d: "m12 5 7 7-7 7" }]],
};

function paint(el) {
  const nodes = ICONS[el.getAttribute('name')];
  if (nodes && el.definition !== nodes) el.definition = nodes;
}

function paintAll(root) {
  for (const el of root.querySelectorAll('und-icon[name]')) paint(el);
}

paintAll(document);
new MutationObserver((records) => {
  for (const r of records) {
    if (r.type === 'attributes') paint(r.target);
    for (const n of r.addedNodes) {
      if (n.nodeType !== 1) continue;
      if (n.localName === 'und-icon') paint(n);
      paintAll(n);
    }
  }
}).observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ['name'] });
