import { css, html, nothing, type TemplateResult } from 'lit';
import { UndElement, warnOnce } from '../../base/UndElement.js';
import { isServer } from '../../utils/ssr-safe.js';
import {
  buildIconNodes,
  getIcon,
  onIconsChange,
  resolveIcon,
  type IconDefinition,
} from './icon-registry.js';

export type IconSize = 'sm' | 'md' | 'lg' | 'xl';

/**
 * Draws an icon from the registry (`registerIcons()`) or from a `definition`
 * you pass directly. Icons are path data and `[tag, attributes]` nodes, built
 * with DOM calls from an allowlist; SVG strings are not accepted, so an icon
 * can never inject markup. Lucide icons work as they are:
 * `import { Check } from 'lucide'; registerIcons({ check: Check });`.
 *
 * It is decorative by default (`aria-hidden`). Set `label` to give it a name
 * (role `img`); an icon that is the only content of a button should be named
 * on the button instead. Strokes use `currentColor` and scale with the font
 * size unless `size` is set.
 *
 * @summary An SVG icon drawn from registered path data.
 * @tag und-icon
 *
 * @csspart svg - The `svg` element.
 *
 * @cssprop [--und-icon-size] - Width and height (default 1em).
 * @cssprop [--und-icon-stroke-width] - Stroke width on the 24 grid (default 2).
 * @cssprop [--und-icon-color] - Color (default currentColor).
 */
export class UndIcon extends UndElement {
  static override tagName = 'und-icon';

  static override properties = {
    name: { reflect: true },
    definition: { attribute: false },
    label: {},
    size: { reflect: true },
    flipRtl: { type: Boolean, reflect: true, attribute: 'flip-rtl' },
  };

  static override styles = css`
    @layer und.components {
      :host {
        display: inline-flex;
        flex: none;
        vertical-align: -0.125em;
      }

      :host([hidden]) {
        display: none;
      }

      .svg {
        inline-size: var(--und-icon-size, 1em);
        block-size: var(--und-icon-size, 1em);
        color: var(--und-icon-color, inherit);
        fill: none;
        stroke: currentcolor;
        stroke-linecap: round;
        stroke-linejoin: round;
        stroke-width: var(--und-icon-stroke-width, 2);
      }

      :host([size='sm']) .svg {
        --und-icon-size: 1rem;
      }

      :host([size='md']) .svg {
        --und-icon-size: 1.25rem;
      }

      :host([size='lg']) .svg {
        --und-icon-size: 1.5rem;
      }

      :host([size='xl']) .svg {
        --und-icon-size: 2rem;
      }

      :host([flip-rtl]:dir(rtl)) .svg {
        transform: scaleX(-1);
      }
    }
  `;

  /**
   * Name of a registered icon.
   * @attr name
   */
  declare name: string | undefined;

  /**
   * An icon given directly (property only): path data, an array of
   * `[tag, attributes]` nodes or `{ viewBox, nodes }`. Wins over `name`.
   */
  declare definition: IconDefinition | undefined;

  /**
   * Accessible name. Without it the icon is decorative and hidden from
   * assistive technology.
   * @attr label
   */
  declare label: string | undefined;

  /**
   * Fixed size; without it the icon is `1em` (or `--und-icon-size`).
   * @attr size
   */
  declare size: IconSize | undefined;

  /**
   * Mirrors the icon in right-to-left text (arrows, chevrons, "back").
   * @attr flip-rtl
   */
  declare flipRtl: boolean;

  #unsubscribe: (() => void) | undefined;

  constructor() {
    super();
    this.flipRtl = false;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (isServer) return;
    // Redraw when the icon this element names is registered later.
    this.#unsubscribe = onIconsChange(() => {
      this.requestUpdate();
    });
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#unsubscribe?.();
    this.#unsubscribe = undefined;
  }

  protected override updated(): void {
    const svg = this.renderRoot.querySelector<SVGSVGElement>('.svg');
    if (!svg) return;
    const icon = this.definition ? resolveIcon(this.definition) : getIcon(this.name);
    if (!icon) {
      svg.replaceChildren();
      if (this.name || this.definition) {
        warnOnce(
          `icon:${this.name ?? 'definition'}`,
          `<und-icon> has no icon "${this.name ?? ''}".`,
        );
      }
      return;
    }
    svg.setAttribute('viewBox', icon.viewBox);
    svg.replaceChildren(...buildIconNodes(this.ownerDocument, icon.nodes));
  }

  protected override render(): TemplateResult {
    const named = Boolean(this.label);
    return html`<svg
      part="svg"
      class="svg"
      viewBox="0 0 24 24"
      role=${named ? 'img' : nothing}
      aria-label=${named ? (this.label as string) : nothing}
      aria-hidden=${named ? nothing : 'true'}
      focusable="false"
    ></svg>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-icon': UndIcon;
  }
}
