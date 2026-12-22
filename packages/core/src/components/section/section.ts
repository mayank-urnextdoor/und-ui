/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, nothing, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { paddingRules, spaceRules } from '../shared/layout.js';

/** Legacy background: `default` (none) or `subtle`. */
export type SectionTone = 'default' | 'subtle';
/** Astryx background variant. */
export type SectionVariant = 'section' | 'transparent' | 'muted';

/**
 * A page section. A `<section>` is only a landmark (role `region`) when it
 * has an accessible name, so this element names itself from `label`, or from
 * the text of its `heading` slot. Without either it is a plain grouping
 * element and adds nothing to the landmark list.
 *
 * Name only the sections that matter for navigation: too many regions make
 * the landmark list noisy.
 *
 * As in the Astryx Section it paints a surface background (`variant`) with
 * 20 px of padding by default (the Astryx docs theme), takes the spacing scale per axis or side, and
 * can draw `dividers` on any side.
 *
 * @summary A page section that becomes a named region landmark when labelled.
 * @tag und-section
 *
 * @slot - Section content.
 * @slot heading - The visible heading (use an `h2` to `h6`); its text names the region.
 *
 * @csspart base - The `<section>` element.
 * @csspart heading - The heading wrapper.
 * @csspart content - The content wrapper.
 *
 * @cssprop [--und-section-padding] - Inner padding (overrides `padding`; default 20 px).
 * @cssprop [--und-section-gap] - Space between heading and content.
 * @cssprop [--und-section-background] - Background colour (overrides `variant` and `tone`).
 */
export class UndSection extends UndElement {
  static override tagName = 'und-section';
  /** @internal Inherits the surrounding type, not the shared host type (`shared/host-type.ts`). */
  protected static override inheritsType = true;

  static override properties = {
    label: {},
    padding: { reflect: true },
    paddingInline: { reflect: true, attribute: 'padding-inline' },
    paddingBlock: { reflect: true, attribute: 'padding-block' },
    paddingInlineStart: { reflect: true, attribute: 'padding-inline-start' },
    paddingInlineEnd: { reflect: true, attribute: 'padding-inline-end' },
    paddingBlockStart: { reflect: true, attribute: 'padding-block-start' },
    paddingBlockEnd: { reflect: true, attribute: 'padding-block-end' },
    tone: { reflect: true },
    variant: { reflect: true },
    dividers: { reflect: true },
    _headingText: { state: true, attribute: false },
  };

  static override styles = css`
    @layer und.components {
      :host {
        display: block;
        min-inline-size: 0;
      }

      :host([hidden]) {
        display: none;
      }

      .section {
        --_bg: var(--und-bg-surface, #fff);
        --und-container-inset: var(--und-section-padding, var(--und-space-3, 0.75rem));
        --und-container-pad: var(--und-section-padding, var(--und-space-3, 0.75rem));

        display: flex;
        flex-direction: column;
        gap: var(--und-section-gap, var(--und-gap-stack-md, 1rem));
        box-sizing: border-box;
        block-size: 100%;
        padding: var(--und-section-padding, var(--und-space-3, 0.75rem));
        background-color: var(--und-section-background, var(--_bg));
      }

      :host([variant='transparent']) .section {
        --_bg: transparent;
      }

      :host([variant='muted']) .section {
        --_bg: var(--und-bg-subtle, #f1f1f1);
      }

      /* Legacy \`tone\` wins over \`variant\`. */
      :host([tone='default']) .section {
        --_bg: transparent;
      }

      :host([tone='subtle']) .section {
        --_bg: var(--und-bg-subtle, #f9f9fb);

        color: var(--und-fg-default, #0a1317);
      }

      :host([dividers~='top']) .section {
        border-block-start: var(--und-border-width, 1px) solid var(--und-border-subtle, #05365919);
      }

      :host([dividers~='bottom']) .section {
        border-block-end: var(--und-border-width, 1px) solid var(--und-border-subtle, #05365919);
      }

      :host([dividers~='start']) .section {
        border-inline-start: var(--und-border-width, 1px) solid var(--und-border-subtle, #05365919);
      }

      :host([dividers~='end']) .section {
        border-inline-end: var(--und-border-width, 1px) solid var(--und-border-subtle, #05365919);
      }

      .heading:not(.has-heading) {
        display: none;
      }

      ${spaceRules((step) => `:host([padding='${step}']) .section`, 'padding', '--und-section-padding')}
      ${paddingRules((attribute, step) => `:host([${attribute}='${step}']) .section`, ['padding'])}
    }
  `;

  /**
   * Accessible name of the region. Takes precedence over the heading text.
   * @attr label
   */
  declare label: string | undefined;

  /**
   * Inner padding on every side, a space step (`0`, `0.5`, `1`, `1.5`, `2` ... `32`). Default `5` (20 px).
   * @attr padding
   */
  declare padding: string | undefined;

  /**
   * Inline (start and end) padding, a space step. Wins over `padding`.
   * @attr padding-inline
   */
  declare paddingInline: string | undefined;

  /**
   * Block (top and bottom) padding, a space step. Wins over `padding`.
   * @attr padding-block
   */
  declare paddingBlock: string | undefined;

  /**
   * Inline-start padding, a space step. Wins over `padding-inline`.
   * @attr padding-inline-start
   */
  declare paddingInlineStart: string | undefined;

  /**
   * Inline-end padding, a space step. Wins over `padding-inline`.
   * @attr padding-inline-end
   */
  declare paddingInlineEnd: string | undefined;

  /**
   * Block-start padding, a space step. Wins over `padding-block`.
   * @attr padding-block-start
   */
  declare paddingBlockStart: string | undefined;

  /**
   * Block-end padding, a space step. Wins over `padding-block`.
   * @attr padding-block-end
   */
  declare paddingBlockEnd: string | undefined;

  /**
   * Background: `section` (default, the surface colour), `transparent` or `muted`.
   * @attr variant
   */
  declare variant: SectionVariant | undefined;

  /**
   * Legacy background, wins over `variant`: `default` (none) or `subtle`.
   * @attr tone
   */
  declare tone: SectionTone | undefined;

  /**
   * Sides with a divider border, space separated: `top`, `bottom`, `start`, `end`.
   * @attr dividers
   */
  declare dividers: string | undefined;

  declare _headingText: string;

  constructor() {
    super();
    this._headingText = '';
  }

  #onHeadingSlot = (event: Event): void => {
    const slot = event.target as HTMLSlotElement;
    this._headingText = slot
      .assignedNodes({ flatten: true })
      .map((node) => node.textContent ?? '')
      .join('')
      .replace(/\s+/g, ' ')
      .trim();
  };

  protected override render(): TemplateResult {
    const name = this.label?.trim() || this._headingText;
    return html`<section part="base" class="section" aria-label=${name || nothing}>
      <div part="heading" class="heading ${this._headingText ? 'has-heading' : ''}">
        <slot name="heading" @slotchange=${this.#onHeadingSlot}></slot>
      </div>
      <div part="content" class="content"><slot></slot></div>
    </section>`;
  }
}
