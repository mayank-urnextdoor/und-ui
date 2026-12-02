import { css, html, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';

/**
 * Inline code (a variable, a command, a file name) as a real `code` element.
 * For several lines use `und-code-block`.
 *
 * @summary Inline code.
 * @tag und-code
 *
 * @slot - The code text.
 *
 * @csspart base - The `code` element.
 *
 * @cssprop [--und-code-bg] - Background color.
 * @cssprop [--und-code-fg] - Text color.
 * @cssprop [--und-code-radius] - Corner radius.
 */
export class UndCode extends UndElement {
  static override tagName = 'und-code';

  static override styles = css`
    @layer und.components {
      :host {
        display: inline;
      }

      :host([hidden]) {
        display: none;
      }

      .code {
        padding-block: 0.0625em;
        padding-inline: 0.35em;
        border-radius: var(--und-code-radius, var(--und-radius-sm, 0.25rem));
        background-color: var(--und-code-bg, var(--und-bg-muted, #f1f2f6));
        color: var(--und-code-fg, var(--und-fg-default, #23252c));
        font-family: var(--und-typeface-code, ui-monospace, monospace);
        font-size: 0.875em;
        overflow-wrap: anywhere;
      }

      @media (forced-colors: active) {
        .code {
          border: 1px solid CanvasText;
        }
      }
    }
  `;

  protected override render(): TemplateResult {
    return html`<code part="base" class="code"><slot></slot></code>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-code': UndCode;
  }
}
