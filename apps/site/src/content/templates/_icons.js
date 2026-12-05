/* Icon data from Lucide (ISC, (c) Lucide Contributors; https://lucide.dev/license). Generated for the
 * template previews: every und-icon[name] inside a .tpl-* root gets its drawing from this table through the
 * element's `definition` property, so no global registry or SVG string is involved. */
const ICONS = {
  'arrow-right': [["path", { d: "M5 12h14" }], ["path", { d: "m12 5 7 7-7 7" }]],
  'sparkles': [["path", { d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" }], ["path", { d: "M20 3v4" }], ["path", { d: "M22 5h-4" }], ["path", { d: "M4 17v2" }], ["path", { d: "M5 18H3" }]],
  'clock': [["circle", { cx: "12", cy: "12", r: "10" }], ["polyline", { points: "12 6 12 12 16 14" }]],
  'shield-check': [["path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" }], ["path", { d: "m9 12 2 2 4-4" }]],
  'folder': [["path", { d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" }]],
  'file': [["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }]],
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
