/**
 * The icon registry behind `und-icon`.
 *
 * An icon is data, never markup: path data, a list of `[tag, attributes]`
 * nodes (the shape of Lucide's `iconNode`), or both with a `viewBox`. The
 * element builds the SVG with DOM calls from an allowlist of tags and
 * attributes, so no icon can carry a script, an event handler or a link, and
 * the registry is not an HTML sink (SVG strings are not accepted).
 */

/** The SVG elements an icon may use. */
export const ICON_TAGS = [
  'path',
  'circle',
  'ellipse',
  'rect',
  'line',
  'polyline',
  'polygon',
] as const;
export type IconTag = (typeof ICON_TAGS)[number];

/** The attributes an icon node may set (geometry and paint; no links, no events). */
const ICON_ATTRIBUTES: ReadonlySet<string> = new Set([
  'd',
  'cx',
  'cy',
  'r',
  'rx',
  'ry',
  'x',
  'y',
  'x1',
  'y1',
  'x2',
  'y2',
  'width',
  'height',
  'points',
  'fill',
  'stroke',
  'stroke-width',
  'stroke-linecap',
  'stroke-linejoin',
  'stroke-dasharray',
  'stroke-dashoffset',
  'stroke-miterlimit',
  'fill-rule',
  'clip-rule',
  'opacity',
  'fill-opacity',
  'stroke-opacity',
  'transform',
  'pathLength',
]);

/** One shape: `['path', { d: 'M5 12l5 5L20 7' }]` (Lucide's `iconNode` entries). */
export type IconNode = readonly [
  tag: string,
  attributes: Readonly<Record<string, string | number | undefined>>,
];

/** An `IconNode` that passed the tag allowlist. */
type SafeNode = readonly [tag: IconTag, attributes: IconNode[1]];

/**
 * What `registerIcons()` accepts for one name:
 * - a string of path data (`'M5 12l5 5L20 7'`),
 * - an array of path-data strings,
 * - an array of `[tag, attributes]` nodes (a Lucide `iconNode` as is),
 * - `{ viewBox?, nodes }` for an icon that is not on the 24 grid.
 */
export type IconDefinition =
  | string
  | readonly string[]
  | readonly IconNode[]
  | { viewBox?: string; nodes: readonly (string | IconNode)[] };

/** An icon in one normal form. */
export interface ResolvedIcon {
  viewBox: string;
  nodes: SafeNode[];
}

const DEFAULT_VIEW_BOX = '0 0 24 24';
const VIEW_BOX = /^-?\d+(\.\d+)?( -?\d+(\.\d+)?){3}$/;

const icons = new Map<string, ResolvedIcon>();
const listeners = new Set<() => void>();

function toNode(entry: string | IconNode): SafeNode | undefined {
  if (typeof entry === 'string') return entry.trim() ? ['path', { d: entry }] : undefined;
  const [tag, attributes] = entry;
  return (ICON_TAGS as readonly string[]).includes(tag) &&
    attributes &&
    typeof attributes === 'object'
    ? [tag as IconTag, attributes]
    : undefined;
}

/** Normalises a definition; `undefined` when it holds nothing drawable. */
export function resolveIcon(definition: IconDefinition): ResolvedIcon | undefined {
  let viewBox = DEFAULT_VIEW_BOX;
  let entries: readonly (string | IconNode)[];
  if (typeof definition === 'string') entries = [definition];
  else if (Array.isArray(definition)) entries = definition as readonly (string | IconNode)[];
  else {
    const object = definition as { viewBox?: string; nodes: readonly (string | IconNode)[] };
    if (object.viewBox && VIEW_BOX.test(object.viewBox.trim())) viewBox = object.viewBox.trim();
    entries = object.nodes ?? [];
  }
  const nodes = entries.map(toNode).filter((node): node is SafeNode => node !== undefined);
  return nodes.length > 0 ? { viewBox, nodes } : undefined;
}

/**
 * Registers icons by name: `registerIcons({ check: 'M5 12l5 5L20 7' })`, or
 * with Lucide's data: `registerIcons({ check: Check })` where
 * `import { Check } from 'lucide'`. Registering a name again replaces it;
 * every `und-icon` already showing that name redraws.
 */
export function registerIcons(definitions: Record<string, IconDefinition>): void {
  for (const [name, definition] of Object.entries(definitions)) {
    const resolved = resolveIcon(definition);
    if (resolved) icons.set(name, resolved);
  }
  for (const listener of listeners) listener();
}

/** The registered icon with this name. */
export function getIcon(name: string | null | undefined): ResolvedIcon | undefined {
  return name ? icons.get(name) : undefined;
}

/** Names of all registered icons. */
export function getIconNames(): string[] {
  return [...icons.keys()];
}

/** Removes an icon (tests, hot reload). */
export function unregisterIcon(name: string): void {
  if (icons.delete(name)) for (const listener of listeners) listener();
}

/** Runs `listener` after every registry change; returns the unsubscribe function. */
export function onIconsChange(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/**
 * Builds the SVG children for an icon with DOM calls and the attribute
 * allowlist. Anything else is skipped (and `javascript:` or `href` never
 * appear, since neither is an allowed attribute).
 */
export function buildIconNodes(doc: Document, nodes: readonly IconNode[]): SVGElement[] {
  const allowed = ICON_TAGS as readonly string[];
  return nodes
    .filter(([tag]) => allowed.includes(tag))
    .map(([tag, attributes]) => {
      const element = doc.createElementNS('http://www.w3.org/2000/svg', tag);
      for (const [name, value] of Object.entries(attributes)) {
        if (value !== undefined && ICON_ATTRIBUTES.has(name))
          element.setAttribute(name, String(value));
      }
      return element;
    });
}
