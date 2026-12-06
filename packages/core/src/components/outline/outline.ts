/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { createId } from '../../controllers/id.js';
import { toHeadingLevel } from '../shared/heading-tag.js';
import { safeHref } from '../../utils/safe-url.js';
import { isServer } from '../../utils/ssr-safe.js';
import { outlineStyles } from './outline.styles.js';

/** One entry of an outline. */
export interface OutlineItem {
  /** The `id` of the heading (or section) the entry points to. */
  id: string;
  /** Entry text. */
  label: string;
  /** Heading level, 1 to 6 (default 2). Deeper levels nest under shallower ones. */
  level?: number;
  /** Overrides the link target (default `#<id>`). Only safe URLs are linked. */
  href?: string;
}

export interface OutlineChangeDetail {
  id: string;
}

interface OutlineNode {
  item: OutlineItem;
  children: OutlineNode[];
}

const slug = (text: string): string =>
  text
    .trim()
    .toLocaleLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '');

/** Builds the nested list from a flat, level-tagged list. */
function nest(items: readonly OutlineItem[]): OutlineNode[] {
  const roots: OutlineNode[] = [];
  const stack: { level: number; node: OutlineNode }[] = [];
  for (const item of items) {
    const level = item.level ?? 2;
    const node: OutlineNode = { item, children: [] };
    while (stack.length > 0 && (stack.at(-1)?.level ?? 0) >= level) stack.pop();
    const parent = stack.at(-1);
    if (parent) parent.node.children.push(node);
    else roots.push(node);
    stack.push({ level, node });
  }
  return roots;
}

/** Level of an `h1`-`h6` or of an `und-heading` (its `level` attribute). */
function headingLevel(heading: HTMLElement): number {
  return heading.localName === 'und-heading'
    ? toHeadingLevel(Number(heading.getAttribute('level') ?? 2))
    : Number(heading.localName.slice(1));
}

/**
 * A table of contents ("on this page"). It lists the headings of a target
 * container (or the `items` you give it), nests them by heading level and
 * marks the section being read with `aria-current="location"`, using an
 * `IntersectionObserver`. Choosing an entry scrolls to the heading (instantly
 * when the user prefers reduced motion) and moves focus to it.
 *
 * Headings without an `id` get one (a slug of their text), because the links
 * need a target.
 *
 * @summary A table of contents that tracks the section being read.
 * @tag und-outline
 *
 * @csspart nav - The `<nav>` landmark.
 * @csspart title - The visible title.
 * @csspart list - A nested `<ol>`.
 * @csspart link - An entry link.
 *
 * @cssprop [--und-outline-font-size] - Font size (14 px).
 * @cssprop [--und-outline-indent] - Extra indent of each nested level (1rem).
 * @cssprop [--und-outline-indicator-width] - Width of the track and of the current entry's bar (2 px).
 * @cssprop [--und-outline-indicator-color] - Color of the current entry's bar (the default text colour).
 *
 * @fires {CustomEvent<OutlineChangeDetail>} und-current-change - The current section changed while reading or after choosing an entry.
 */
export class UndOutline extends UndElement {
  static override tagName = 'und-outline';
  static override styles = outlineStyles;

  static override properties = {
    label: {},
    heading: {},
    target: {},
    minLevel: { type: Number, attribute: 'min-level' },
    maxLevel: { type: Number, attribute: 'max-level' },
    current: { reflect: true },
    density: { reflect: true },
    items: { attribute: false },
    targetElement: { attribute: false },
  };

  /**
   * Accessible name of the navigation landmark (localise it).
   * @attr label
   */
  declare label: string;

  /**
   * Visible title above the list. Empty hides it (the landmark keeps `label`).
   * @attr heading
   */
  declare heading: string;

  /**
   * CSS selector of the container whose headings are listed, resolved in the
   * tree that holds this element. Ignored when `items` or `targetElement` is set.
   * @attr target
   */
  declare target: string | undefined;

  /**
   * Shallowest heading level to list (default 2, so `h1` page titles are skipped).
   * @attr min-level
   */
  declare minLevel: number;

  /**
   * Deepest heading level to list.
   * @attr max-level
   */
  declare maxLevel: number;

  /**
   * `id` of the current section. Updated while reading; set it to override.
   * @attr current
   */
  declare current: string;

  /** Entries to show instead of scanning headings. Property only. */
  declare items: OutlineItem[] | undefined;

  /** The container to scan, as an element. Property only; wins over `target`. */
  declare targetElement: HTMLElement | null | undefined;

  #scanned: OutlineItem[] = [];

  #io: IntersectionObserver | undefined;
  #mo: MutationObserver | undefined;
  #visible = new Set<string>();
  #observed: Element[] = [];
  #scanQueued = false;

  /**
   * Row spacing: `default` or `compact` (half the block padding), as in Astryx.
   * @attr density
   */
  declare density: 'default' | 'compact' | undefined;

  constructor() {
    super();
    this.label = 'On this page';
    this.heading = '';
    this.minLevel = 2;
    this.maxLevel = 3;
    this.current = '';
  }

  /** The entries currently shown (given or scanned). */
  get entries(): readonly OutlineItem[] {
    return this.items ?? this.#scanned;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (isServer) return;
    this.#rescan();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#teardown();
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (isServer) return;
    if (
      changed.has('target') ||
      changed.has('targetElement') ||
      changed.has('minLevel') ||
      changed.has('maxLevel') ||
      changed.has('items')
    ) {
      this.#rescan();
    }
  }

  protected override updated(): void {
    this.#observeHeadings();
  }

  #container(): Element | null {
    if (this.targetElement) return this.targetElement;
    if (!this.target) return null;
    const root = this.getRootNode() as Document | ShadowRoot;
    try {
      return root.querySelector(this.target) ?? document.querySelector(this.target);
    } catch {
      return null;
    }
  }

  #rescan(): void {
    if (this.items) {
      this.#watch(null);
      return;
    }
    const container = this.#container();
    this.#watch(container);
    if (!container) {
      if (this.#scanned.length > 0) {
        this.#scanned = [];
        this.requestUpdate();
      }
      return;
    }
    const min = Math.max(1, Math.min(6, this.minLevel));
    const max = Math.max(min, Math.min(6, this.maxLevel));
    // `und-heading` keeps its real h1-h6 in shadow DOM, so list the host itself.
    const selector = [
      ...Array.from({ length: max - min + 1 }, (_, i) => `h${min + i}`),
      'und-heading',
    ].join(',');
    const taken = new Set<string>();
    const found: OutlineItem[] = [];
    const root = this.getRootNode() as Document | ShadowRoot;
    for (const heading of container.querySelectorAll<HTMLElement>(selector)) {
      const level = headingLevel(heading);
      if (level < min || level > max) continue;
      const label = (heading.textContent ?? '').trim();
      if (!label) continue;
      if (!heading.id) {
        let id = slug(label) || createId('und-outline');
        while (taken.has(id) || root.getElementById?.(id)) id = `${id}-${taken.size + 1}`;
        heading.id = id;
      }
      taken.add(heading.id);
      found.push({ id: heading.id, label, level });
    }
    const same =
      found.length === this.#scanned.length &&
      found.every((f, i) => {
        const old = this.#scanned[i];
        return old?.id === f.id && old.label === f.label && old.level === f.level;
      });
    if (!same) {
      this.#scanned = found;
      this.requestUpdate();
    }
  }

  #watch(container: Element | null): void {
    this.#mo?.disconnect();
    this.#mo = undefined;
    if (!container || typeof MutationObserver === 'undefined') return;
    this.#mo = new MutationObserver(() => {
      if (this.#scanQueued) return;
      this.#scanQueued = true;
      queueMicrotask(() => {
        this.#scanQueued = false;
        if (this.isConnected) this.#rescan();
      });
    });
    this.#mo.observe(container, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ['level'],
    });
  }

  #teardown(): void {
    this.#io?.disconnect();
    this.#io = undefined;
    this.#mo?.disconnect();
    this.#mo = undefined;
    this.#observed = [];
    this.#visible.clear();
  }

  #heading(id: string): HTMLElement | null {
    const root = this.getRootNode() as Document | ShadowRoot;
    return (root.getElementById?.(id) ?? document.getElementById(id)) as HTMLElement | null;
  }

  #observeHeadings(): void {
    if (isServer || typeof IntersectionObserver === 'undefined') return;
    const elements = this.entries
      .map((entry) => this.#heading(entry.id))
      .filter((el): el is HTMLElement => el !== null);
    if (
      elements.length === this.#observed.length &&
      elements.every((el, i) => el === this.#observed[i])
    ) {
      return;
    }
    this.#io?.disconnect();
    this.#visible.clear();
    this.#observed = elements;
    // The top band of the viewport counts as "being read".
    this.#io = new IntersectionObserver(this.#onIntersect, { rootMargin: '0px 0px -70% 0px' });
    for (const el of elements) this.#io.observe(el);
  }

  #onIntersect = (records: IntersectionObserverEntry[]): void => {
    for (const record of records) {
      const id = (record.target as HTMLElement).id;
      if (record.isIntersecting) this.#visible.add(id);
      else this.#visible.delete(id);
    }
    const first = this.entries.find((entry) => this.#visible.has(entry.id));
    if (first) this.#setCurrent(first.id);
  };

  #setCurrent(id: string): void {
    if (id === this.current) return;
    this.current = id;
    this.emit<OutlineChangeDetail>('und-current-change', { id });
  }

  #onClick(event: MouseEvent, entry: OutlineItem): void {
    const href = entry.href ?? `#${entry.id}`;
    if (!href.startsWith('#')) return;
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const heading = this.#heading(entry.id);
    if (!heading) return;
    event.preventDefault();
    const reduced = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    heading.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    if (!heading.hasAttribute('tabindex')) heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
    try {
      history.replaceState(history.state, '', href);
    } catch {
      // Sandboxed frames can refuse history changes; the scroll already happened.
    }
    this.#setCurrent(entry.id);
  }

  #renderList(nodes: OutlineNode[]): TemplateResult {
    return html`<ol part="list" class="list">
      ${nodes.map((node) => {
        const entry = node.item;
        const href = safeHref(entry.href ?? `#${entry.id}`);
        return html`<li>
          <a
            part="link"
            class="link"
            href=${href ?? nothing}
            aria-current=${entry.id === this.current ? 'location' : nothing}
            @click=${(event: MouseEvent) => this.#onClick(event, entry)}
            >${entry.label}</a
          >
          ${node.children.length > 0 ? this.#renderList(node.children) : nothing}
        </li>`;
      })}
    </ol>`;
  }

  protected override render(): TemplateResult {
    const nodes = nest(this.entries);
    return html`<nav part="nav" aria-label=${this.label}>
      ${this.heading ? html`<p part="title" class="title">${this.heading}</p>` : nothing}
      ${nodes.length > 0 ? this.#renderList(nodes) : nothing}
    </nav>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-outline': UndOutline;
  }
}
