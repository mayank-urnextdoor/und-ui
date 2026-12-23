/**
 * Turns the parser's tree into DOM nodes with DOM APIs only. There is no HTML
 * string sink anywhere: every piece of author text goes through
 * `createTextNode` or `textContent`, and every URL through `safeHref`.
 */
import { linkRel, safeHref } from '../../utils/safe-url.js';
import type { BlockNode, InlineNode } from './parser.js';

/** A citation source: the pill shows `title` and links to `url`. */
export interface MarkdownSource {
  title: string;
  url: string;
  /** Image URL of a favicon or logo shown in the pill. */
  icon?: string;
  /** Name of a registered `und-icon` shown in the pill (used when `icon` is not set). */
  iconName?: string;
}

export interface RenderOptions {
  /** Sources for `[key]` citation markers in text. */
  sources?: Record<string, MarkdownSource>;
  /** `target` of links (default `_blank`; `_self` keeps the page). */
  linkTarget?: string;
  /** Added to heading levels, so `#` can render as `h3` (default 2, result capped at 6). */
  headingOffset?: number;
  /** `markdown` (default): the type scale follows the Markdown level; `tag`: the rendered tag. */
  headingScale?: 'markdown' | 'tag';
  /** Accessible name for scrollable code blocks and tables. */
  codeLabel?: string;
  tableLabel?: string;
  /** Appends a decorative typing cursor to the last text block. */
  cursor?: boolean;
}

const BLOCK_CLASS = 'und-markdown__';

function el<K extends keyof HTMLElementTagNameMap>(
  doc: Document,
  tag: K,
  className?: string,
): HTMLElementTagNameMap[K] {
  const node = doc.createElement(tag);
  if (className) node.className = BLOCK_CLASS + className;
  return node;
}

const TASK = /^\[([ xX])\] /;

/** Splits a leading `[ ] ` or `[x] ` off a list item; `checked` is null for a plain item. */
function taskItem(item: BlockNode[]): { item: BlockNode[]; checked: boolean | null } {
  const first = item[0];
  const lead = first?.type === 'paragraph' ? first.children[0] : undefined;
  const match = lead?.type === 'text' ? TASK.exec(lead.value) : null;
  if (!first || first.type !== 'paragraph' || !lead || lead.type !== 'text' || !match) {
    return { item, checked: null };
  }
  const children = [
    { ...lead, value: lead.value.slice(match[0].length) },
    ...first.children.slice(1),
  ];
  return { item: [{ ...first, children }, ...item.slice(1)], checked: match[1] !== ' ' };
}

const MARKER = /\[([^\s[\]]+)\]/g;

/** Text with `[key]` markers swapped for source pills when the key is known. */
function appendText(value: string, parent: Node, doc: Document, options: RenderOptions): void {
  const sources = options.sources;
  if (!sources || !value.includes('[')) {
    parent.appendChild(doc.createTextNode(value));
    return;
  }
  let last = 0;
  for (const match of value.matchAll(MARKER)) {
    const key = match[1] ?? '';
    const source = Object.hasOwn(sources, key) ? sources[key] : undefined;
    if (!source) continue;
    if (match.index > last) parent.appendChild(doc.createTextNode(value.slice(last, match.index)));
    const pill = doc.createElement('und-citation');
    pill.setAttribute('variant', 'label');
    pill.setAttribute('href', source.url);
    pill.setAttribute('source-title', source.title);
    pill.setAttribute('index', String(Object.keys(sources).indexOf(key) + 1));
    if (source.icon) pill.setAttribute('src', source.icon);
    else if (source.iconName) {
      const icon = doc.createElement('und-icon');
      icon.setAttribute('slot', 'icon');
      icon.setAttribute('name', source.iconName);
      icon.setAttribute('size', 'xs');
      pill.appendChild(icon);
    }
    parent.appendChild(pill);
    last = match.index + match[0].length;
  }
  if (last < value.length) parent.appendChild(doc.createTextNode(value.slice(last)));
}

/** Characters of text in inline nodes (code and link labels included). */
function textLength(nodes: readonly InlineNode[]): number {
  let n = 0;
  for (const node of nodes) {
    if (node.type === 'text' || node.type === 'code') n += node.value.length;
    else if (node.type !== 'br') n += textLength(node.children);
  }
  return n;
}

const COLUMN_MIN_CH = 4;
const COLUMN_MAX_CH = 24;
const HEADER_ONE_LINE_MAX_CH = 20;

/**
 * Readable width floors of table columns, in `ch`: the longest cell wraps to
 * about two lines and the header label stays on one line (up to 20 ch), so
 * short prose columns do not wrap a word per line in a narrow container.
 */
function columnFloors(head: readonly InlineNode[][], rows: readonly InlineNode[][][]): number[] {
  return head.map((cell, column) => {
    const headerLength = textLength(cell);
    let longest = headerLength;
    for (const row of rows) longest = Math.max(longest, textLength(row[column] ?? []));
    const floor = Math.max(
      COLUMN_MIN_CH,
      Math.ceil(longest / 2),
      Math.min(headerLength, HEADER_ONE_LINE_MAX_CH),
    );
    return Math.min(COLUMN_MAX_CH, floor);
  });
}

function renderInline(
  nodes: readonly InlineNode[],
  parent: Node,
  doc: Document,
  options: RenderOptions,
): void {
  for (const node of nodes) {
    switch (node.type) {
      case 'text':
        appendText(node.value, parent, doc, options);
        break;
      case 'br':
        parent.appendChild(doc.createElement('br'));
        break;
      case 'code': {
        const code = el(doc, 'code', 'inline-code');
        code.textContent = node.value;
        parent.appendChild(code);
        break;
      }
      case 'em':
      case 'strong':
      case 'del': {
        const tag = node.type === 'del' ? 's' : node.type;
        const wrapper = doc.createElement(tag);
        renderInline(node.children, wrapper, doc, options);
        parent.appendChild(wrapper);
        break;
      }
      case 'link': {
        const href = safeHref(node.href.trim());
        if (href === undefined) {
          // Unsafe destination (for example `javascript:`): keep the label as plain text.
          renderInline(node.children, parent, doc, options);
          break;
        }
        const a = doc.createElement('a');
        a.className = `${BLOCK_CLASS}link`;
        a.setAttribute('href', href);
        const target = options.linkTarget ?? '_blank';
        if (target) a.setAttribute('target', target);
        a.setAttribute('rel', linkRel(target, 'nofollow ugc') ?? 'nofollow ugc');
        a.setAttribute('referrerpolicy', 'no-referrer');
        if (node.title) a.setAttribute('title', node.title);
        renderInline(node.children, a, doc, options);
        parent.appendChild(a);
        break;
      }
    }
  }
}

function renderBlocks(
  blocks: readonly BlockNode[],
  parent: Node,
  doc: Document,
  options: RenderOptions,
): void {
  for (const block of blocks) {
    switch (block.type) {
      case 'heading': {
        const level = Math.min(6, block.level + (options.headingOffset ?? 2));
        const heading = el(doc, `h${String(level)}` as 'h3', 'heading');
        // The type scale follows the Markdown level unless `headingScale` is
        // `tag`; spacing always follows the Markdown level.
        heading.setAttribute(
          'data-level',
          String(options.headingScale === 'tag' ? level : block.level),
        );
        heading.setAttribute('data-depth', String(block.level));
        renderInline(block.children, heading, doc, options);
        parent.appendChild(heading);
        break;
      }
      case 'paragraph': {
        const p = el(doc, 'p', 'paragraph');
        renderInline(block.children, p, doc, options);
        parent.appendChild(p);
        break;
      }
      case 'code': {
        // The shared code block: language header, copy button and the same
        // surface as every other code listing.
        const listing = el(doc, 'und-code-block', 'code-block');
        listing.setAttribute('code', block.value);
        listing.setAttribute('copyable', '');
        listing.setAttribute('label', options.codeLabel ?? 'Code');
        if (block.language) listing.setAttribute('language', block.language);
        parent.appendChild(listing);
        break;
      }
      case 'quote': {
        const quote = el(doc, 'blockquote', 'quote');
        renderBlocks(block.children, quote, doc, options);
        parent.appendChild(quote);
        break;
      }
      case 'list': {
        const list = el(doc, block.ordered ? 'ol' : 'ul', 'list');
        if (block.ordered && block.start !== 1) list.setAttribute('start', String(block.start));
        for (const rawItem of block.items) {
          const li = doc.createElement('li');
          const { item, checked } = taskItem(rawItem);
          if (checked !== null) {
            // GitHub-style task list item: a read-only checkbox before the text.
            li.className = BLOCK_CLASS + 'task';
            const box = el(doc, 'input', 'task-box');
            box.type = 'checkbox';
            box.checked = checked;
            box.disabled = true;
            li.appendChild(box);
            const body = doc.createElement('div');
            renderBlocks(item, body, doc, options);
            li.appendChild(body);
          } else {
            renderBlocks(item, li, doc, options);
          }
          list.appendChild(li);
        }
        parent.appendChild(list);
        break;
      }
      case 'hr':
        parent.appendChild(el(doc, 'hr', 'rule'));
        break;
      case 'table': {
        const floors = columnFloors(block.head, block.rows);
        const wrap = el(doc, 'div', 'table-wrap');
        wrap.tabIndex = 0;
        wrap.setAttribute('role', 'group');
        wrap.setAttribute('aria-label', options.tableLabel ?? 'Table');
        const table = el(doc, 'table', 'table');
        const thead = doc.createElement('thead');
        const headRow = doc.createElement('tr');
        block.head.forEach((cell, index) => {
          const th = doc.createElement('th');
          th.setAttribute('scope', 'col');
          const align = block.align[index];
          if (align) th.style.textAlign = align;
          th.style.minInlineSize = `${String(floors[index] ?? COLUMN_MIN_CH)}ch`;
          renderInline(cell, th, doc, options);
          headRow.appendChild(th);
        });
        thead.appendChild(headRow);
        table.appendChild(thead);
        const tbody = doc.createElement('tbody');
        for (const row of block.rows) {
          const tr = doc.createElement('tr');
          row.forEach((cell, index) => {
            const td = doc.createElement('td');
            const align = block.align[index];
            if (align) td.style.textAlign = align;
            renderInline(cell, td, doc, options);
            tr.appendChild(td);
          });
          tbody.appendChild(tr);
        }
        table.appendChild(tbody);
        wrap.appendChild(table);
        parent.appendChild(wrap);
        break;
      }
    }
  }
}

/** The element a cursor should live in: the last paragraph, heading or list item. */
function lastTextContainer(root: ParentNode): Element | null {
  const candidates = root.querySelectorAll('p, h1, h2, h3, h4, h5, h6, li, td, th, pre > code');
  return candidates[candidates.length - 1] ?? null;
}

/** Builds a fragment for `blocks`. */
export function renderMarkdownBlocks(
  blocks: readonly BlockNode[],
  options: RenderOptions = {},
  doc: Document = document,
): DocumentFragment {
  const fragment = doc.createDocumentFragment();
  renderBlocks(blocks, fragment, doc, options);
  if (options.cursor) {
    const cursor = el(doc, 'span', 'cursor');
    cursor.setAttribute('aria-hidden', 'true');
    // A `li` that holds a nested list is not the last text block; prefer a leaf.
    const container = lastTextContainer(fragment);
    (container ?? fragment).appendChild(cursor);
  }
  return fragment;
}
