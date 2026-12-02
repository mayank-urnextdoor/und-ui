import { html, nothing, svg, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { announce } from '../../controllers/live-announcer.js';
import { isServer } from '../../utils/ssr-safe.js';
import { codeBlockStyles } from './code-block.styles.js';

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

/** Letters, digits and `+#-` only, so a language name is safe in a class name. */
const toLanguageClass = (language: string | undefined): string | undefined => {
  const clean = (language ?? '').toLowerCase().replace(/[^a-z0-9+#-]/g, '');
  return clean ? clean : undefined;
};

const COPY_ICON = svg`<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>`;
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
 * There is no syntax highlighting engine in v1. `language` is reflected, put
 * on the `code` element (`class="language-xx"`, `data-language`) and shown in
 * the toolbar, and the `--und-code-token-*` properties with the `.tok-*`
 * classes are the hook a later highlighter plugs into.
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
 * @csspart toolbar - The bar with the language and the buttons.
 * @csspart language - The language label.
 * @csspart wrap-button - The wrap toggle.
 * @csspart copy-button - The copy button.
 * @csspart pre - The scrolling `pre` element.
 * @csspart code - The `code` element.
 * @csspart line - One line (only with `line-numbers`).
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
   * Language name (`js`, `html`, `hi`...). Reflected, shown in the toolbar,
   * and exposed to styles and a future highlighter; it does not change how the
   * code is rendered in v1.
   * @attr language
   */
  declare language: string | undefined;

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

  constructor() {
    super();
    this.lineNumbers = false;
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
    if (!this.lineNumbers) {
      return html`<code part="code" class=${cls} data-language=${language ?? nothing}
        >${this.text}</code
      >`;
    }
    const first = Math.trunc(Number(this.startLine)) || 1;
    return html`<code part="code" class=${cls} data-language=${language ?? nothing}
      >${this.text
        .split('\n')
        .map(
          (line, index) =>
            html`<span part="line" class="line"
              ><span part="line-number" class="ln" aria-hidden="true">${first + index}</span
              ><span class="lc">${line}</span></span
            >`,
        )}</code
    >`;
  }

  protected override render(): TemplateResult {
    const language = toLanguageClass(this.language);
    const hasToolbar = Boolean(language) || this.copyable || this.wrapToggle;
    return html`<div part="base" class="block">
      <div part="toolbar" class="toolbar" ?hidden=${!hasToolbar}>
        <span part="language" class="language">${language ?? nothing}</span>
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
                  ${icon(WRAP_ICON)}${this.wrapLabel}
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
                  ${icon(this.#copyState === 'copied' ? CHECK_ICON : COPY_ICON)}${
                    this.#copyState === 'copied' ? this.copiedLabel : this.copyLabel
                  }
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
