/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { html, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { isServer } from '../../utils/ssr-safe.js';
import { markdownStyles } from './markdown.styles.js';
import { parseMarkdown } from './parser.js';
import { renderMarkdownBlocks, type MarkdownSource } from './render.js';

export type { MarkdownSource } from './render.js';

/** Default cap on the input size; longer text is cut (see `maxLength`). */
const DEFAULT_MAX_LENGTH = 100_000;

export type MarkdownDensity = 'default' | 'compact';

/** `und-code-block`, `und-citation` and `und-icon` load on first use: only when the text has them. */
const upgrades: Record<string, () => Promise<unknown>> = {
  'und-code-block': () => import('../../code-block.js'),
  'und-citation': () => import('../../citation.js'),
  'und-icon': () => import('../../icon.js'),
};

/**
 * Renders a safe subset of Markdown (headings, paragraphs, emphasis, links,
 * lists, inline code, code blocks, block quotes, tables) to DOM nodes inside
 * its shadow root. The element never uses HTML strings: raw HTML in the
 * Markdown is shown as text, links go through the URL allowlist (so
 * `javascript:` links lose their link) and get `rel="nofollow ugc"` plus
 * `noopener noreferrer` when they open a new tab. Images are shown as links,
 * never loaded.
 *
 * Set `streaming` while text arrives with `appendText()`: the element
 * re-renders at most once per animation frame and shows a typing cursor
 * (still, under reduced motion). Code blocks render as plain `pre` and `code`
 * (planned: reuse `und-code-block` with syntax highlighting and a copy
 * button once it ships).
 *
 * @summary Safe Markdown to DOM, built for streaming chat output.
 * @tag und-markdown
 *
 * @csspart content - The wrapper around the rendered nodes.
 *
 * Text is set on a 14/20 body scale with headings sized by their Markdown
 * level (`#` 24/32 down to `######` 12/20), whatever `heading-offset` makes
 * the rendered tag. `density="compact"` tightens the space between blocks.
 *
 * @cssprop [--und-markdown-font-size] - Body text size (default: the small body size, 14px).
 * @cssprop [--und-markdown-line-height] - Body line height (default 20/14).
 * @cssprop [--und-markdown-block-gap] - Space between blocks (overrides both densities).
 * @cssprop [--und-markdown-heading-gap] - Space above headings.
 * @cssprop [--und-markdown-h1-size] - Size of `#` headings (default 1.5rem).
 * @cssprop [--und-markdown-h2-size] - Size of `##` headings (default 1.25rem).
 * @cssprop [--und-markdown-h3-size] - Size of `###` headings (default 1.0625rem).
 * @cssprop [--und-markdown-h4-size] - Size of `####` headings (default: body size).
 * @cssprop [--und-markdown-h5-size] - Size of `#####` and `######` headings (default: caption size).
 * @cssprop [--und-markdown-list-indent] - Indent of list items.
 * @cssprop [--und-markdown-code-padding] - Padding of code blocks.
 */
export class UndMarkdown extends UndElement {
  static override tagName = 'und-markdown';
  static override styles = markdownStyles;

  static override properties = {
    value: {},
    linkTarget: { attribute: 'link-target' },
    headingOffset: { type: Number, attribute: 'heading-offset' },
    headingScale: { attribute: 'heading-scale', reflect: true },
    maxLength: { type: Number, attribute: 'max-length' },
    streaming: { type: Boolean, reflect: true },
    sources: { attribute: false },
    density: { reflect: true },
    codeLabel: { attribute: 'code-label' },
    tableLabel: { attribute: 'table-label' },
  };

  /**
   * The Markdown source.
   * @attr value
   */
  declare value: string;

  /**
   * `target` for links. `_blank` (default) also adds `noopener noreferrer`.
   * @attr link-target
   */
  declare linkTarget: string;

  /**
   * Added to heading levels so a `#` does not compete with the page's own
   * `h1` (default 2: `#` renders as `h3`; the result is capped at `h6`).
   * @attr heading-offset
   */
  declare headingOffset: number;

  /**
   * What sets a heading's size: `markdown` (default) keeps the Markdown level
   * (`#` is always the largest), `tag` follows the rendered tag, so with
   * `heading-offset="2"` a `##` looks like the page's `h4`.
   * @attr heading-scale
   */
  declare headingScale: 'markdown' | 'tag';

  /**
   * Longest input rendered, in UTF-16 code units. The rest is dropped.
   * @attr max-length
   */
  declare maxLength: number;

  /**
   * Shows a typing cursor and batches re-renders to one per frame.
   * @attr streaming
   */
  declare streaming: boolean;

  /**
   * Sources for citation markers: `[key]` in the text becomes a source pill
   * (`und-citation`) with the title, linked to the URL. Set it as a property.
   * Markers whose key is not listed stay plain text.
   */
  declare sources: Record<string, MarkdownSource> | undefined;

  /**
   * Space between blocks: `default`, or `compact` for chat bubbles and
   * other tight places.
   * @attr density
   */
  declare density: MarkdownDensity;

  /**
   * Accessible name of scrollable code blocks.
   * @attr code-label
   */
  declare codeLabel: string;

  /**
   * Accessible name of scrollable tables.
   * @attr table-label
   */
  declare tableLabel: string;

  #frame = 0;
  #renderedKey = '';
  /** Settles once the elements the last render used are defined. */
  #upgraded: Promise<unknown> = Promise.resolve();

  constructor() {
    super();
    this.value = '';
    this.linkTarget = '_blank';
    this.headingOffset = 2;
    this.headingScale = 'markdown';
    this.maxLength = DEFAULT_MAX_LENGTH;
    this.streaming = false;
    this.density = 'default';
    this.codeLabel = 'Code';
    this.tableLabel = 'Table';
  }

  /** Appends a chunk to `value` (streaming). */
  appendText(chunk: string): void {
    this.value += chunk;
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    if (this.#frame) cancelAnimationFrame(this.#frame);
    this.#frame = 0;
  }

  protected override updated(): void {
    if (isServer) return;
    if (!this.streaming) {
      if (this.#frame) cancelAnimationFrame(this.#frame);
      this.#frame = 0;
      this.#paint();
    } else if (!this.#frame) {
      this.#frame = requestAnimationFrame(() => {
        this.#frame = 0;
        this.#paint();
      });
    }
  }

  #paint(): void {
    const container = this.renderRoot.querySelector<HTMLElement>('.content');
    if (!container) return;
    const source =
      this.value.length > this.maxLength ? this.value.slice(0, this.maxLength) : this.value;
    const key = [
      this.linkTarget,
      this.headingOffset,
      this.headingScale,
      this.streaming,
      this.codeLabel,
      this.tableLabel,
      this.sources === undefined ? '' : JSON.stringify(this.sources),
      source,
    ].join('\u0000');
    if (key === this.#renderedKey) return;
    this.#renderedKey = key;
    container.replaceChildren(
      renderMarkdownBlocks(
        parseMarkdown(source),
        {
          linkTarget: this.linkTarget,
          headingOffset: this.headingOffset,
          headingScale: this.headingScale === 'tag' ? 'tag' : 'markdown',
          codeLabel: this.codeLabel,
          tableLabel: this.tableLabel,
          cursor: this.streaming,
          sources: this.sources,
        },
        this.ownerDocument,
      ),
    );
    this.#upgrade(container);
  }

  /** Loads `und-code-block` / `und-citation` when the rendered text uses them. */
  #upgrade(container: HTMLElement): void {
    const loads = Object.entries(upgrades)
      .filter(([tag]) => !customElements.get(tag) && container.querySelector(tag))
      .map(([, load]) => load());
    if (loads.length > 0) this.#upgraded = Promise.all(loads);
  }

  /** Also waits for the code blocks and source pills to be defined. */
  protected override async getUpdateComplete(): Promise<boolean> {
    const result = await super.getUpdateComplete();
    await this.#upgraded;
    return result;
  }

  protected override render(): TemplateResult {
    return html`<div class="content" part="content"></div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-markdown': UndMarkdown;
  }
}
