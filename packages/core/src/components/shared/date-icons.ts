/**
 * Decorative 24-grid stroke glyphs of the date and time fields (Lucide, ISC
 * licence): `calendar` and `clock`. Built with the DOM API, never from a string.
 */
const SVG = 'http://www.w3.org/2000/svg';

const SHAPES = {
  calendar: [
    ['path', { d: 'M8 2v4M16 2v4M3 10h18' }],
    ['rect', { x: '3', y: '4', width: '18', height: '18', rx: '2' }],
  ],
  clock: [
    ['circle', { cx: '12', cy: '12', r: '10' }],
    ['path', { d: 'M12 6v6l4 2' }],
  ],
} as const;

export function createDateIcon(kind: keyof typeof SHAPES): SVGElement {
  const svg = document.createElementNS(SVG, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  for (const [tag, attributes] of SHAPES[kind]) {
    const shape = document.createElementNS(SVG, tag);
    for (const [name, value] of Object.entries(attributes)) shape.setAttribute(name, value);
    svg.append(shape);
  }
  return svg;
}
