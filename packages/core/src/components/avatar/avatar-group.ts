import { css, html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { isServer } from '../../utils/ssr-safe.js';
import type { AvatarSize } from './avatar.js';

/**
 * A row of overlapping avatars (`role="group"`, named by `label`). With
 * `max`, avatars beyond it are hidden and a "+N" counter stands in for them;
 * its spoken text comes from `more-label` (`{count}` is replaced, localize it).
 *
 * @summary Overlapping avatars with an overflow counter.
 * @tag und-avatar-group
 *
 * @slot - `und-avatar` elements.
 *
 * @csspart base - The group wrapper.
 * @csspart overflow - The "+N" counter.
 *
 * @cssprop [--und-avatar-group-overlap] - How far each avatar overlaps the previous one.
 * @cssprop [--und-avatar-ring] - Ring color around each avatar.
 */
export class UndAvatarGroup extends UndElement {
  static override tagName = 'und-avatar-group';

  static override properties = {
    label: {},
    max: { type: Number },
    size: { reflect: true },
    moreLabel: { attribute: 'more-label' },
  };

  static override styles = css`
    @layer und.components {
      :host {
        --_size: var(--und-size-avatar-md, 2rem);

        display: inline-flex;
        vertical-align: middle;
      }

      :host([hidden]) {
        display: none;
      }

      :host([size='xs']) {
        --_size: var(--und-size-avatar-xs, 1.25rem);
      }

      :host([size='sm']) {
        --_size: var(--und-size-avatar-sm, 1.5rem);
      }

      :host([size='lg']) {
        --_size: var(--und-size-avatar-lg, 2.5rem);
      }

      :host([size='xl']) {
        --_size: var(--und-size-avatar-xl, 3.5rem);
      }

      .group {
        display: inline-flex;
        align-items: center;
      }

      ::slotted(*) {
        border-radius: var(--und-shape-chip, 9999px);
        box-shadow: 0 0 0 2px var(--und-avatar-ring, var(--und-bg-canvas, #fcfdfe));
      }

      ::slotted(:not(:first-child)),
      .overflow {
        margin-inline-start: var(--und-avatar-group-overlap, -0.5rem);
      }

      .overflow {
        box-sizing: border-box;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-inline-size: var(--_size);
        block-size: var(--_size);
        padding-inline: 0.25em;
        border-radius: var(--und-shape-chip, 9999px);
        background-color: var(--und-bg-muted, #f1f2f6);
        box-shadow: 0 0 0 2px var(--und-avatar-ring, var(--und-bg-canvas, #fcfdfe));
        color: var(--und-fg-default, #23252c);
        font-size: calc(var(--_size) * 0.38);
        font-weight: var(--und-font-weight-semibold, 600);
        line-height: 1;
      }

      @media (forced-colors: active) {
        .overflow {
          border: 1px solid CanvasText;
        }
      }
    }
  `;

  /**
   * Accessible name of the group, such as "Project members".
   * @attr label
   */
  declare label: string | undefined;

  /**
   * Maximum number of avatars shown before the "+N" counter.
   * @attr max
   */
  declare max: number | undefined;

  /**
   * Size of the "+N" counter; match it to the avatars.
   * @attr size
   */
  declare size: AvatarSize;

  /**
   * Spoken text of the counter; `{count}` is replaced by the hidden count.
   * @attr more-label
   */
  declare moreLabel: string;

  #hiddenCount = 0;

  /** Avatars this group hid, so it never un-hides an author-hidden one. */
  #hiddenByGroup = new Set<Element>();

  constructor() {
    super();
    this.size = 'md';
    this.moreLabel = '{count} more';
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (!isServer && changed.has('max')) this.#applyMax();
  }

  #onSlotChange = (): void => {
    if (this.#applyMax()) this.requestUpdate();
  };

  /** Hides avatars beyond `max`; returns true when the hidden count changed. */
  #applyMax(): boolean {
    const items = [...this.children].filter(
      (child) => !child.hasAttribute('hidden') || this.#hiddenByGroup.has(child),
    );
    const max = this.max != null && this.max >= 0 ? Math.floor(this.max) : Infinity;
    let hidden = 0;
    items.forEach((item, index) => {
      const hide = index >= max;
      if (hide) {
        hidden += 1;
        this.#hiddenByGroup.add(item);
        item.setAttribute('hidden', '');
      } else if (this.#hiddenByGroup.has(item)) {
        this.#hiddenByGroup.delete(item);
        item.removeAttribute('hidden');
      }
    });
    const changed = hidden !== this.#hiddenCount;
    this.#hiddenCount = hidden;
    return changed;
  }

  protected override render(): TemplateResult {
    const count = this.#hiddenCount;
    const formatted = new Intl.NumberFormat(this.lang || undefined).format(count);
    return html`<div part="base" class="group" role="group" aria-label=${this.label || nothing}>
      <slot @slotchange=${this.#onSlotChange}></slot>${
        count > 0
          ? html`<span
              part="overflow"
              class="overflow"
              role="img"
              aria-label=${this.moreLabel.replace('{count}', formatted)}
              >+${formatted}</span
            >`
          : nothing
      }
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-avatar-group': UndAvatarGroup;
  }
}
