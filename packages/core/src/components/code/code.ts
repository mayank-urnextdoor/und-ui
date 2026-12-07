/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';

export type CodeTone = 'default' | 'muted' | 'inherit';
export type CodeSize = 'md' | 'inherit';

/**
 * Inline code (a variable, a command, a file name) as a real `code` element.
 * It keeps left-to-right direction inside right-to-left text. For several
 * lines use `und-code-block`.
 *
 * @summary Inline code.
 * @tag und-code
 *
 * @slot - The code text.
 *
 * @csspart base - The `code` element.
 *
 * @cssprop [--und-code-bg] - Background color.
 * @cssprop [--und-code-fg] - Text color (overrides `tone`).
 * @cssprop [--und-code-radius] - Corner radius.
 */
export class UndCode extends UndElement {
  static override tagName = 'und-code';
  /** @internal Inherits the surrounding type, not the shared host type (`shared/host-type.ts`). */
  protected static override inheritsType = true;

  static override properties = {
    tone: { reflect: true },
    size: { reflect: true },
  };

  static override styles = css`
    @layer und.components {
      :host {
        display: inline;
      }

      :host([hidden]) {
        display: none;
      }

      .code {
        --_color: var(--und-fg-default, #0a1317);

        padding-block: 0;
        padding-inline: 0;
        border-radius: var(--und-code-radius, var(--und-radius-sm, 4px));
        background-color: var(--und-code-bg, transparent);
        color: var(--und-code-fg, var(--_color));
        font-family: var(--und-typeface-code, 'SF Mono', Monaco, Consolas, monospace);
        font-size: var(--und-type-code-size, 0.875rem);
        line-height: inherit;
        overflow-wrap: break-word;
      }

      :host([tone='muted']) .code {
        --_color: var(--und-fg-muted, #445564);
      }

      :host([tone='inherit']) .code {
        --_color: currentcolor;
      }

      :host([size='inherit']) .code {
        font-size: inherit;
      }

      @media (forced-colors: active) {
        .code {
          border: 1px solid CanvasText;
        }
      }
    }
  `;

  /**
   * Text color: `default`, `muted` or `inherit` (the surrounding color).
   * @attr tone
   */
  declare tone: CodeTone;

  /**
   * `inherit` adopts the surrounding font size instead of the code size.
   * @attr size
   */
  declare size: CodeSize;

  constructor() {
    super();
    this.tone = 'default';
    this.size = 'md';
  }

  protected override render(): TemplateResult {
    return html`<code part="base" class="code" dir="ltr"><slot></slot></code>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-code': UndCode;
  }
}
