/**
 * Allowlist sanitizer and serializers for `und-rich-text-editor`.
 *
 * Untrusted HTML is parsed into an inert document (scripts never run, images
 * never load) and then copied node by node into fresh elements: only the tags
 * below survive, the only attribute kept is a safe `href` on links, and
 * everything is written back out by a serializer that escapes every text
 * node. No HTML string ever reaches a live DOM sink, so the module works
 * under a Trusted Types CSP (allow the `und-ui-richtext` policy name, which
 * feeds only the inert parser; without it, pasted HTML falls back to text).
 */
import { safeHref } from '@und-ui/core/utils/safe-url';

/** Block tags the editor keeps. */
const BLOCKS = new Set(['p', 'h2', 'h3', 'ul', 'ol', 'li', 'blockquote', 'pre']);
/** Inline tags the editor keeps. */
const INLINES = new Set(['strong', 'em', 'u', 's', 'code', 'a', 'br']);
/** Equivalent tags mapped onto the kept ones. */
const RENAME: Record<string, string> = {
  b: 'strong',
  i: 'em',
  strike: 's',
  del: 's',
  ins: 'u',
  h1: 'h2',
  h4: 'h3',
  h5: 'h3',
  h6: 'h3',
};
/** Containers that become a paragraph when they hold only inline content. */
const CONTAINERS = new Set([
  'div',
  'section',
  'article',
  'header',
  'footer',
  'main',
  'aside',
  'figure',
  'figcaption',
  'address',
  'dd',
  'dt',
  'td',
  'th',
  'caption',
  'summary',
]);
/** Elements dropped with everything inside them. */
const DROP = new Set([
  'script',
  'style',
  'template',
  'noscript',
  'iframe',
  'frame',
  'frameset',
  'object',
  'embed',
  'applet',
  'svg',
  'math',
  'head',
  'title',
  'meta',
  'link',
  'base',
  'textarea',
  'select',
  'option',
  'button',
  'input',
  'form',
  'canvas',
  'audio',
  'video',
  'img',
  'picture',
  'source',
  'track',
  'map',
  'area',
  'dialog',
  'slot',
]);

interface TT {
  createPolicy(
    name: string,
    rules: { createHTML(input: string): string },
  ): {
    createHTML(input: string): unknown;
  };
}
let policy: { createHTML(input: string): unknown } | null | undefined;

/** Parses `html` into an inert document, or `null` when Trusted Types forbid it. */
function parseInert(html: string): Document | null {
  const tt = (globalThis as { trustedTypes?: TT }).trustedTypes;
  if (tt && policy === undefined) {
    try {
      // Feeds only the inert DOMParser below; its output is then rebuilt node
      // by node from the allowlist, so a pass-through policy is safe here.
      policy = tt.createPolicy('und-ui-richtext', { createHTML: (input) => input });
    } catch {
      policy = null;
    }
  }
  try {
    const input = (policy ? policy.createHTML(html) : html) as string;
    return new DOMParser().parseFromString(input, 'text/html');
  } catch {
    return null;
  }
}

const tagOf = (node: Node): string =>
  node.nodeType === 1 ? (node as Element).localName.toLowerCase() : '';

const isBlock = (node: Node): boolean => BLOCKS.has(tagOf(node));

function hasBlockContent(el: Element): boolean {
  for (const child of el.querySelectorAll('*')) {
    const tag = child.localName.toLowerCase();
    if (BLOCKS.has(RENAME[tag] ?? tag) || CONTAINERS.has(tag) || tag === 'tr') return true;
  }
  return false;
}

/** A link target that is safe to keep, with `www.` hosts made absolute; otherwise undefined. */
export function cleanHref(href: string | null | undefined): string | undefined {
  const value = href?.trim();
  if (!value) return undefined;
  return safeHref(/^www\./i.test(value) ? `https://${value}` : value);
}

function copyChildren(from: Node, to: Node, doc: Document, inPre: boolean): void {
  for (const child of from.childNodes) copyNode(child, to, doc, inPre);
}

function copyNode(node: Node, out: Node, doc: Document, inPre: boolean): void {
  if (node.nodeType === 3) {
    out.appendChild(doc.createTextNode((node as Text).data));
    return;
  }
  if (node.nodeType !== 1) return;
  const el = node as Element;
  let tag = el.localName.toLowerCase();
  if (DROP.has(tag)) return;
  tag = RENAME[tag] ?? tag;
  if (inPre) {
    // Code blocks keep text and line breaks only.
    if (tag === 'br') out.appendChild(doc.createTextNode('\n'));
    else copyChildren(el, out, doc, true);
    return;
  }
  // Paragraphs and headings cannot hold blocks (editors sometimes nest them): split them.
  if ((tag === 'p' || tag === 'h2' || tag === 'h3') && hasBlockContent(el)) {
    copyChildren(el, out, doc, false);
    return;
  }
  if (CONTAINERS.has(tag) || tag === 'tr') {
    if (hasBlockContent(el)) copyChildren(el, out, doc, false);
    else {
      const p = doc.createElement('p');
      copyChildren(el, p, doc, false);
      out.appendChild(p);
    }
    return;
  }
  if (!BLOCKS.has(tag) && !INLINES.has(tag)) {
    copyChildren(el, out, doc, false);
    return;
  }
  if (tag === 'a') {
    const href = cleanHref(el.getAttribute('href'));
    if (!href) {
      copyChildren(el, out, doc, false);
      return;
    }
    const a = doc.createElement('a');
    a.setAttribute('href', href);
    copyChildren(el, a, doc, false);
    out.appendChild(a);
    return;
  }
  const clean = doc.createElement(tag);
  copyChildren(el, clean, doc, tag === 'pre');
  out.appendChild(clean);
}

/** Wraps runs of inline nodes under `parent` (the root, a quote or a list item) into paragraphs. */
function wrapInlineRuns(parent: Node, doc: Document, always: boolean): void {
  let run: Node[] = [];
  const flush = (before: Node | null): void => {
    const meaningful = run.some((n) => n.nodeType !== 3 || (n as Text).data.trim() !== '');
    if (meaningful) {
      const p = doc.createElement('p');
      for (const n of run) p.appendChild(n);
      parent.insertBefore(p, before);
    } else for (const n of run) n.parentNode?.removeChild(n);
    run = [];
  };
  const children = [...parent.childNodes];
  const mixed = children.some(isBlock);
  if (!always && !mixed) return;
  for (const child of children) {
    if (isBlock(child)) {
      flush(child);
      if (tagOf(child) === 'blockquote') wrapInlineRuns(child, doc, true);
      else if (tagOf(child) === 'li') wrapInlineRuns(child, doc, false);
      else if (tagOf(child) === 'ul' || tagOf(child) === 'ol') normalizeList(child, doc);
    } else run.push(child);
  }
  flush(null);
}

/** Lists hold only list items; stray content becomes an item. */
function normalizeList(list: Node, doc: Document): void {
  for (const child of [...list.childNodes]) {
    const tag = tagOf(child);
    if (tag === 'li') wrapInlineRuns(child, doc, false);
    else if (tag === 'ul' || tag === 'ol') {
      // A nested list directly in a list belongs to the previous item.
      const prev = child.previousSibling;
      if (prev && tagOf(prev) === 'li') prev.appendChild(child);
      else {
        const li = doc.createElement('li');
        list.insertBefore(li, child);
        li.appendChild(child);
      }
      normalizeList(child, doc);
    } else if (child.nodeType === 3 && (child as Text).data.trim() === '') list.removeChild(child);
    else {
      const li = doc.createElement('li');
      list.insertBefore(li, child);
      li.appendChild(child);
    }
  }
}

/**
 * Copies the allowed content of `source` into a new fragment owned by `doc`.
 * Use it for nodes from any origin (an inert parse, the editor itself).
 */
export function sanitizeNode(source: Node, doc: Document = document): DocumentFragment {
  const fragment = doc.createDocumentFragment();
  copyChildren(source, fragment, doc, tagOf(source) === 'pre');
  wrapInlineRuns(fragment, doc, true);
  orderMarks(fragment);
  return fragment;
}

/** Outer-to-inner order of marks that wrap the same content (engines nest them differently). */
const MARK_RANK: Record<string, number> = { a: 0, strong: 1, em: 2, u: 3, s: 4, code: 5 };

/** Puts directly nested marks in one canonical order, so output is engine-independent. */
function orderMarks(node: Node): void {
  for (const child of [...node.childNodes]) orderMarks(child);
  let outer = node.firstChild;
  // `node` wraps exactly one mark that should be outside it: swap the two tags.
  if (
    !(node instanceof Element) ||
    node.childNodes.length !== 1 ||
    !(outer instanceof Element) ||
    (MARK_RANK[tagOf(node)] ?? -1) <= (MARK_RANK[tagOf(outer)] ?? 99)
  ) {
    return;
  }
  const doc = node.ownerDocument;
  const inner = doc.createElement(tagOf(node));
  const wrapper = outer.cloneNode(false) as Element;
  inner.append(...outer.childNodes);
  wrapper.append(inner);
  node.replaceWith(wrapper);
  orderMarks(inner);
  outer = wrapper;
  // The swapped pair may now be out of order with its new parent.
  if (outer.parentNode instanceof Element) orderMarks(outer.parentNode);
}

/**
 * Sanitizes an untrusted HTML string into a fragment of `doc`. When Trusted
 * Types block parsing, the input is kept as plain text.
 */
export function sanitizeHtml(html: string, doc: Document = document): DocumentFragment {
  const parsed = parseInert(html);
  if (!parsed) return textToFragment(html, doc);
  return sanitizeNode(parsed.body, doc);
}

/** Plain text as paragraphs (blank lines) with line breaks (single newlines). */
export function textToFragment(text: string, doc: Document = document): DocumentFragment {
  const fragment = doc.createDocumentFragment();
  for (const para of text.replace(/\r\n?/g, '\n').split(/\n{2,}/)) {
    if (para === '') continue;
    const p = doc.createElement('p');
    para.split('\n').forEach((line, i) => {
      if (i > 0) p.appendChild(doc.createElement('br'));
      if (line) p.appendChild(doc.createTextNode(line));
    });
    fragment.appendChild(p);
  }
  return fragment;
}

const escapeHtml = (text: string): string =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function htmlOf(node: Node): string {
  if (node.nodeType === 3) return escapeHtml((node as Text).data);
  const tag = tagOf(node);
  const inner = [...node.childNodes].map(htmlOf).join('');
  if (tag === 'br') return '<br>';
  if (tag === 'a') {
    const href = escapeHtml((node as Element).getAttribute('href') ?? '');
    return `<a href="${href}" rel="noopener noreferrer nofollow">${inner}</a>`;
  }
  // Empty paragraphs (a lone <br> from the editor) still take a line.
  if (tag === 'p' && inner === '') return '';
  return `<${tag}>${inner}</${tag}>`;
}

/** Serializes clean content (from `sanitizeNode`) as HTML; every text node is escaped. */
export function toHtml(clean: Node): string {
  return [...clean.childNodes].map(htmlOf).join('');
}

const escapeMarkdown = (text: string): string => text.replace(/([\\`*_~[\]<>])/g, '\\$1');

function inlineMd(node: Node): string {
  if (node.nodeType === 3) return escapeMarkdown((node as Text).data.replace(/\s+/g, ' '));
  const tag = tagOf(node);
  const inner = (): string => [...node.childNodes].map(inlineMd).join('');
  switch (tag) {
    case 'strong':
      return wrapMark('**', inner());
    case 'em':
      return wrapMark('_', inner());
    case 's':
      return wrapMark('~~', inner());
    case 'code': {
      const text = node.textContent ?? '';
      const ticks = '`'.repeat(
        Math.max(0, ...[...text.matchAll(/`+/g)].map((m) => m[0].length)) + 1,
      );
      const pad = text.startsWith('`') || text.endsWith('`') ? ' ' : '';
      return `${ticks}${pad}${text}${pad}${ticks}`;
    }
    case 'a': {
      const href = ((node as Element).getAttribute('href') ?? '').replace(
        /[()\s<>]/g,
        (c) => `%${c.charCodeAt(0).toString(16).toUpperCase().padStart(2, '0')}`,
      );
      return `[${inner()}](${href})`;
    }
    case 'br':
      return '\\\n';
    default:
      return inner();
  }
}

/** Puts a mark around text, keeping outer spaces outside so the Markdown stays valid. */
function wrapMark(mark: string, text: string): string {
  const match = /^(\s*)([\s\S]*?)(\s*)$/.exec(text);
  if (!match?.[2]) return text;
  return `${match[1]}${mark}${match[2]}${mark}${match[3]}`;
}

function blockMd(node: Node, depth = 0): string[] {
  const tag = tagOf(node);
  const inline = (): string =>
    [...node.childNodes]
      .map(inlineMd)
      .join('')
      .trim()
      .replace(/^(#{1,6}\s|[-+*]\s|\d+[.)]\s|>)/, '\\$1');
  switch (tag) {
    case 'h2':
      return [`## ${inline()}`];
    case 'h3':
      return [`### ${inline()}`];
    case 'pre': {
      const text = node.textContent ?? '';
      const fence = '`'.repeat(
        Math.max(3, ...[...text.matchAll(/`{3,}/g)].map((m) => m[0].length + 1)),
      );
      return [`${fence}\n${text.replace(/\n$/, '')}\n${fence}`];
    }
    case 'blockquote':
      return [
        [...node.childNodes]
          .flatMap((n) => blockMd(n, depth))
          .join('\n\n')
          .split('\n')
          .map((line) => (line ? `> ${line}` : '>'))
          .join('\n'),
      ];
    case 'ul':
    case 'ol': {
      const lines: string[] = [];
      let n = 1;
      for (const li of node.childNodes) {
        if (tagOf(li) !== 'li') continue;
        const marker = tag === 'ol' ? `${n++}. ` : '- ';
        const indent = ' '.repeat(marker.length);
        const body = [...li.childNodes].some(isBlock)
          ? [...li.childNodes].flatMap((c) => (isBlock(c) ? blockMd(c, depth + 1) : [inlineMd(c)]))
          : [[...li.childNodes].map(inlineMd).join('').trim()];
        const text = body.filter((b) => b !== '').join('\n');
        lines.push(
          marker +
            text
              .split('\n')
              .map((line, i) => (i === 0 || line === '' ? line : indent + line))
              .join('\n'),
        );
      }
      return [lines.join('\n')];
    }
    case 'p':
    case 'li': {
      const text = inline();
      return text ? [text] : [];
    }
    default:
      return node.nodeType === 3 ? [inlineMd(node).trim()].filter(Boolean) : [inline()];
  }
}

/** Serializes clean content (from `sanitizeNode`) as CommonMark (GFM strikethrough). */
export function toMarkdown(clean: Node): string {
  return [...clean.childNodes]
    .flatMap((n) => blockMd(n))
    .filter((b) => b !== '')
    .join('\n\n');
}
