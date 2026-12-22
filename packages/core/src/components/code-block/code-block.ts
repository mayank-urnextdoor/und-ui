/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { html, nothing, svg, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { announce } from '../../controllers/live-announcer.js';
import { isServer } from '../../utils/ssr-safe.js';
import { codeBlockStyles } from './code-block.styles.js';
import type { highlightLines, TokenRun } from './highlight.js';

/**
 * The highlighter loads on first use: only blocks with a `language` need it.
 * Until then (and on the server) the code renders as plain text.
 */
let highlighter: { highlightLines: typeof highlightLines } | undefined;
let highlighterLoad: Promise<unknown> | undefined;

/** One plain run per line (what the highlighter returns for unknown languages). */
const plainLines = (code: string): TokenRun[][] =>
  code.split('\n').map((line): TokenRun[] => (line ? [['', line]] : []));

/** Renders highlighter runs as text spans (Lit text bindings, never HTML). */
export const renderRuns = (runs: readonly TokenRun[]): unknown[] =>
  runs.map(([type, text]) => (type ? html`<span class=${`tok-${type}`}>${text}</span>` : text));

/** Detail of the `und-copy` event. */
export interface CodeBlockCopyDetail {
  success: boolean;
}

/** Detail of the `und-wrap-change` event. */
export interface CodeBlockWrapDetail {
  wrap: boolean;
}

/** Removes blank lines at both ends and the indentation every line shares. */
export function dedent(raw: string): string {
  const lines = raw.replace(/\r\n?/g, '\n').split('\n');
  while ((lines[0] ?? 'x').trim() === '') lines.shift();
  while ((lines[lines.length - 1] ?? 'x').trim() === '') lines.pop();
  const indents = lines
    .filter((line) => line.trim() !== '')
    .map((line) => line.length - line.trimStart().length);
  const shared = indents.length > 0 ? Math.min(...indents) : 0;
  return lines.map((line) => line.slice(shared)).join('\n');
}

/**
 * Parses `highlight-lines` ("2, 4-6") into a set of line numbers. Ranges are
 * capped so a typo like `1-99999999` cannot allocate a huge set.
 */
export function parseLineSet(value: string | undefined): Set<number> {
  const lines = new Set<number>();
  for (const part of (value ?? '').split(',')) {
    const match = /^\s*(\d+)\s*(?:-\s*(\d+))?\s*$/.exec(part);
    if (!match) continue;
    const from = Number(match[1]);
    const to = Math.min(Number(match[2] ?? match[1]), from + 10_000);
    for (let n = from; n <= to; n += 1) lines.add(n);
  }
  return lines;
}

/** Kind of a diff line from its first characters. */
const diffKind = (line: string): string => {
  if (line.startsWith('@@') || line.startsWith('+++') || line.startsWith('---')) {
    return ' diff-header';
  }
  if (line.startsWith('+')) return ' added';
  if (line.startsWith('-')) return ' removed';
  return '';
};

/** Letters, digits and `+#-` only, so a language name is safe in a class name. */
const toLanguageClass = (language: string | undefined): string | undefined => {
  const clean = (language ?? '').toLowerCase().replace(/[^a-z0-9+#-]/g, '');
  return clean ? clean : undefined;
};

/**
 * The header text: the heading, then the language after an em dash. The
 * language is left out when the heading already ends with it ("app.ts — ts"),
 * so it is never shown twice, and for plain text.
 */
const headerTitle = (heading: string, language: string | undefined): string => {
  const label = language === 'plaintext' ? undefined : language;
  if (!heading) return label ?? '';
  if (!label) return heading;
  const escaped = label.replace(/[+#-]/g, '\\$&');
  const named = new RegExp(`(^|[\\s(\\u2014\\u2013:|\\u00b7-])${escaped}\\)?$`, 'i');
  return named.test(heading) ? heading : `${heading} — ${label}`;
};

const COPY_ICON = svg`<rect x="8" y="8" width="14" height="14" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>`;
const CHECK_ICON = svg`<path d="m5 12.5 4.5 4.5L19 7.5"/>`;
const WRAP_ICON = svg`<path d="M4 6h16M4 12h13a3 3 0 0 1 0 6h-4m0 0 2-2m-2 2 2 2M4 18h5"/>`;

const icon = (content: ReturnType<typeof svg>): TemplateResult =>
  html`<svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    ${content}
  </svg>`;

/**
 * A block of code in `pre` and `code`, with optional line numbers, a wrap
 * toggle and a copy button. The text is rendered as text, never as HTML, so
 * markup in the code is shown, not run. Give the code as the element's text
 * (a common indent and surrounding blank lines are removed) or in `code`.
 *
 * `language` turns on the built-in highlighter for JavaScript/TypeScript,
 * JSON, HTML/XML, CSS, Python and shell (other languages render as plain
 * text). Tokens are `<span class="tok-TYPE">` text, colored by the
 * `--und-syntax-*` tokens (or the `--und-code-token-*` overrides). The
 * language is also put on the `code` element (`class="language-xx"`,
 * `data-language`) and shown in the header after `heading`, unless
 * `hide-language` is set.
 *
 * `highlight-lines` tints chosen lines, `diff` tints added and removed lines
 * of a unified diff, `size="sm"` uses the smaller code size and
 * `container="section"` drops the border and background to sit inside a card.
 * Without a header, the copy and wrap buttons sit in their own column beside
 * the first line.
 *
 * The scrolling code area is keyboard focusable (arrow keys scroll it). The
 * copy button uses the Clipboard API and announces "Copied" (or the failure)
 * in a polite live region.
 *
 * @summary A block of code with line numbers, wrapping and a copy button.
 * @tag und-code-block
 *
 * @slot - The code, as plain text.
 *
 * @csspart base - The outer box.
 * @csspart toolbar - The header with the title and the buttons (or the button column).
 * @csspart language - The title and language label.
 * @csspart wrap-button - The wrap toggle.
 * @csspart copy-button - The copy button.
 * @csspart pre - The scrolling `pre` element.
 * @csspart code - The `code` element.
 * @csspart line - One line (with `line-numbers`, `highlight-lines` or `diff`).
 * @csspart line-number - The line number (only with `line-numbers`).
 *
 * @cssprop [--und-code-block-bg] - Background color.
 * @cssprop [--und-code-block-fg] - Text color.
 * @cssprop [--und-code-block-border] - Border color.
 * @cssprop [--und-code-block-radius] - Corner radius.
 * @cssprop [--und-code-block-font-size] - Font size.
 * @cssprop [--und-code-block-line-height] - Line height.
 * @cssprop [--und-code-token-keyword] - Highlight hook: keyword color.
 * @cssprop [--und-code-token-string] - Highlight hook: string color.
 * @cssprop [--und-code-token-number] - Highlight hook: number color.
 * @cssprop [--und-code-token-comment] - Highlight hook: comment color.
 * @cssprop [--und-code-token-function] - Highlight hook: function color.
 * @cssprop [--und-code-token-type] - Highlight hook: type color.
 * @cssprop [--und-code-token-tag] - Highlight hook: tag color.
 * @cssprop [--und-code-token-attribute] - Highlight hook: attribute color.
 * @cssprop [--und-code-token-property] - Highlight hook: property and operator color.
 * @cssprop [--und-code-block-max-height] - Maximum height of the code area before it scrolls (default none).
 * @cssprop [--und-code-block-button-size] - Size of the copy and wrap buttons (default 28px).
 * @cssprop [--und-code-block-highlight-bg] - Background of `highlight-lines` lines.
 * @cssprop [--und-code-block-added-bg] - Background of added diff lines.
 * @cssprop [--und-code-block-removed-bg] - Background of removed diff lines.
 *
 * @fires {CustomEvent<CodeBlockCopyDetail>} und-copy - The copy button was used; `success` tells whether the clipboard accepted the text.
 * @fires {CustomEvent<CodeBlockWrapDetail>} und-wrap-change - The wrap toggle changed `wrap`.
 */
export class UndCodeBlock extends UndElement {
  static override tagName = 'und-code-block';
  static override styles = codeBlockStyles;

  static override properties = {
    code: {},
    language: { reflect: true },
    hideLanguage: { type: Boolean, reflect: true, attribute: 'hide-language' },
    heading: {},
    size: { reflect: true },
    container: { reflect: true },
    highlightLines: { attribute: 'highlight-lines' },
    diff: { type: Boolean, reflect: true },
    lineNumbers: { type: Boolean, reflect: true, attribute: 'line-numbers' },
    startLine: { type: Number, attribute: 'start-line' },
    wrap: { type: Boolean, reflect: true },
    wrapToggle: { type: Boolean, reflect: true, attribute: 'wrap-toggle' },
    copyable: { type: Boolean, reflect: true },
    label: {},
    copyLabel: { attribute: 'copy-label' },
    copiedLabel: { attribute: 'copied-label' },
    copyFailedLabel: { attribute: 'copy-failed-label' },
    wrapLabel: { attribute: 'wrap-label' },
  };

  /**
   * The code as a string. Wins over the element's text.
   * @attr code
   */
  declare code: string | undefined;

  /**
   * Language name (`ts`, `json`, `bash`...). Reflected, shown in the toolbar
   * and used by the built-in highlighter (unknown languages stay plain text).
   * @attr language
   */
  declare language: string | undefined;

  /**
   * Hides the language name in the header (the code is still highlighted).
   * @attr hide-language
   */
  declare hideLanguage: boolean;

  /**
   * Title shown in the header (a file name, "Example"), before the language
   * (which is not added again when the title already ends with it).
   * @attr heading
   */
  declare heading: string | undefined;

  /**
   * Code size: `md` (default, 14 px) or `sm` (12 px).
   * @attr size
   */
  declare size: 'sm' | 'md';

  /**
   * `card` (default) draws a border and a muted background; `section` blends
   * into the surface around it.
   * @attr container
   */
  declare container: 'card' | 'section';

  /**
   * Lines to highlight, by number as shown: "3", "2, 4-6".
   * @attr highlight-lines
   */
  declare highlightLines: string | undefined;

  /**
   * Treats the code as a unified diff: lines starting with `+` and `-` are
   * tinted, hunk headers are muted. The text is unchanged.
   * @attr diff
   */
  declare diff: boolean;

  /**
   * Shows line numbers (not part of the copied text).
   * @attr line-numbers
   */
  declare lineNumbers: boolean;

  /**
   * Number of the first line with `line-numbers`.
   * @attr start-line
   */
  declare startLine: number;

  /**
   * Wraps long lines instead of scrolling sideways.
   * @attr wrap
   */
  declare wrap: boolean;

  /**
   * Shows a button that toggles `wrap`.
   * @attr wrap-toggle
   */
  declare wrapToggle: boolean;

  /**
   * Shows a copy button.
   * @attr copyable
   */
  declare copyable: boolean;

  /**
   * Accessible name of the scrolling code area (localise it).
   * @attr label
   */
  declare label: string;

  /**
   * Text of the copy button (localise it).
   * @attr copy-label
   */
  declare copyLabel: string;

  /**
   * Text shown and announced after a successful copy (localise it).
   * @attr copied-label
   */
  declare copiedLabel: string;

  /**
   * Message announced when the clipboard refuses the text (localise it).
   * @attr copy-failed-label
   */
  declare copyFailedLabel: string;

  /**
   * Text of the wrap toggle (localise it).
   * @attr wrap-label
   */
  declare wrapLabel: string;

  #observer: MutationObserver | undefined;
  #resetTimer: ReturnType<typeof setTimeout> | undefined;

  #slotText = '';
  #copyState = 'idle' as 'idle' | 'copied';
  #highlighting: Promise<unknown> | undefined;

  constructor() {
    super();
    this.lineNumbers = false;
    this.hideLanguage = false;
    this.size = 'md';
    this.container = 'card';
    this.diff = false;
    this.startLine = 1;
    this.wrap = false;
    this.wrapToggle = false;
    this.copyable = false;
    this.label = 'Code';
    this.copyLabel = 'Copy';
    this.copiedLabel = 'Copied';
    this.copyFailedLabel = 'Copy failed';
    this.wrapLabel = 'Wrap lines';
  }

  /** The code that is shown and copied. */
  get text(): string {
    return this.code !== undefined ? this.code.replace(/\n$/, '') : dedent(this.#slotText);
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (isServer) return;
    this.#readSlot();
    this.#observer = new MutationObserver(() => this.#readSlot());
    this.#observer.observe(this, { childList: true, characterData: true, subtree: true });
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#observer?.disconnect();
    this.#observer = undefined;
    clearTimeout(this.#resetTimer);
  }

  #readSlot(): void {
    this.#slotText = this.textContent ?? '';
    this.requestUpdate();
  }

  /**
   * Copies the code with the Clipboard API and announces the result.
   * Resolves to whether the clipboard accepted the text.
   */
  async copy(): Promise<boolean> {
    let success = false;
    try {
      await navigator.clipboard.writeText(this.text);
      success = true;
    } catch {
      // No Clipboard API, no permission or no focus: report it, do not throw.
    }
    clearTimeout(this.#resetTimer);
    this.#copyState = success ? 'copied' : 'idle';
    this.requestUpdate();
    if (success) {
      this.#resetTimer = setTimeout(() => {
        this.#copyState = 'idle';
        this.requestUpdate();
      }, 2000);
    }
    void announce(success ? this.copiedLabel : this.copyFailedLabel);
    this.emit<CodeBlockCopyDetail>('und-copy', { success });
    return success;
  }

  #toggleWrap = (): void => {
    this.wrap = !this.wrap;
    this.emit<CodeBlockWrapDetail>('und-wrap-change', { wrap: this.wrap });
  };

  #loadHighlighter(): void {
    highlighterLoad ??= import('./highlight.js').then((module) => {
      highlighter = module;
    });
    this.#highlighting ??= highlighterLoad.then(() => {
      this.#highlighting = undefined;
      this.requestUpdate();
    });
  }

  /** Resolves after the update and, when it is loading, the highlighted render. */
  protected override async getUpdateComplete(): Promise<boolean> {
    const result = await super.getUpdateComplete();
    if (this.#highlighting) {
      await this.#highlighting;
      await super.getUpdateComplete();
    }
    return result;
  }

  protected override updated(): void {
    const code = this.renderRoot.querySelector<HTMLElement>('.code');
    if (!code) return;
    // CSSOM write (a style attribute binding would fail under a strict CSP):
    // the gutter is as wide as the largest line number.
    if (this.lineNumbers) {
      const last = (Math.trunc(Number(this.startLine)) || 1) + this.text.split('\n').length - 1;
      code.style.setProperty('--_gutter', `${String(last).length}ch`);
    } else {
      code.style.removeProperty('--_gutter');
    }
  }

  #renderCode(): TemplateResult {
    const language = toLanguageClass(this.language);
    const cls = language ? `code language-${language}` : 'code';
    const highlighted = parseLineSet(this.highlightLines);
    const wantsTokens = !this.diff && language !== undefined;
    if (wantsTokens && !highlighter && !isServer) this.#loadHighlighter();
    const tokens =
      wantsTokens && highlighter
        ? highlighter.highlightLines(this.text, language)
        : plainLines(this.text);
    if (!this.lineNumbers && !this.diff && highlighted.size === 0) {
      return html`<code part="code" class=${cls} data-language=${language ?? nothing}
        >${tokens.map((runs, index) => html`${index > 0 ? '\n' : nothing}${renderRuns(runs)}`)}</code
      >`;
    }
    const first = Math.trunc(Number(this.startLine)) || 1;
    return html`<code part="code" class=${cls} data-language=${language ?? nothing}
      >${this.text.split('\n').map((line, index) => {
        const number = first + index;
        const kind = `line${highlighted.has(number) ? ' highlighted' : ''}${
          this.diff ? diffKind(line) : ''
        }`;
        return html`<span part="line" class=${kind}
          >${
            this.lineNumbers
              ? html`<span part="line-number" class="ln" aria-hidden="true">${number}</span>`
              : nothing
          }<span class="lc">${this.diff ? line : renderRuns(tokens[index] ?? [])}</span></span
        >`;
      })}</code
    >`;
  }

  protected override render(): TemplateResult {
    const language = toLanguageClass(this.language);
    const heading = this.heading?.trim() ?? '';
    const title = headerTitle(heading, this.hideLanguage ? undefined : language);
    const hasControls = this.copyable || this.wrapToggle;
    const copied = this.#copyState === 'copied';
    const classes = `block${title ? ' titled' : hasControls ? ' corner' : ''}${
      title && !heading ? ' lang-only' : ''
    }${this.lineNumbers ? ' numbered' : ''}`;
    return html`<div part="base" class=${classes}>
      <div part="toolbar" class="toolbar" ?hidden=${!title && !hasControls}>
        <span part="language" class="language">${title}</span>
        <div class="actions">
          ${
            this.wrapToggle
              ? html`<button
                  part="wrap-button"
                  class="action"
                  type="button"
                  aria-pressed=${this.wrap ? 'true' : 'false'}
                  @click=${this.#toggleWrap}
                >
                  ${icon(WRAP_ICON)}<span class="sr">${this.wrapLabel}</span>
                </button>`
              : nothing
          }
          ${
            this.copyable
              ? html`<button
                  part="copy-button"
                  class="action"
                  type="button"
                  @click=${() => void this.copy()}
                >
                  ${icon(copied ? CHECK_ICON : COPY_ICON)}<span class="sr"
                    >${copied ? this.copiedLabel : this.copyLabel}</span
                  >
                </button>`
              : nothing
          }
        </div>
      </div>
      <pre part="pre" class="pre" tabindex="0" role="group" aria-label=${this.label}>
${this.#renderCode()}</pre>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-code-block': UndCodeBlock;
  }
}
