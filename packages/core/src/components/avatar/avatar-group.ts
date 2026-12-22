/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { isServer } from '../../utils/ssr-safe.js';
import type { AvatarShape, AvatarSize } from './avatar.js';

/**
 * A row of overlapping avatars (`role="group"`, named by `label`). With
 * `max`, avatars beyond it are hidden and a "+N" counter stands in for them;
 * its spoken text comes from `more-label` (`{count}` is replaced, localize it).
 *
 * @summary Overlapping avatars with an overflow counter.
 * @tag und-avatar-group
 *
 * @slot - `und-avatar` elements, then an optional `und-avatar-group-overflow`
 *   for people the group does not show (the group's size wins over each avatar's).
 *
 * @csspart base - The group wrapper.
 * @csspart overflow - The "+N" counter.
 *
 * @cssprop [--und-avatar-group-overlap] - Inline-start margin of each avatar after the first (negative to overlap; default: a quarter of the size, less the 2px rings).
 * @cssprop [--und-avatar-size-xs] - Size used by `size="xs"` (20px).
 * @cssprop [--und-avatar-size-sm] - Size used by `size="sm"` (24px).
 * @cssprop [--und-avatar-size-md] - Size used by `size="md"` (36px).
 * @cssprop [--und-avatar-size-lg] - Size used by `size="lg"` (48px).
 * @cssprop [--und-avatar-size-xl] - Size used by `size="xl"` (128px).
 * @cssprop [--und-avatar-ring] - Ring color around each avatar.
 */
export class UndAvatarGroup extends UndElement {
  static override tagName = 'und-avatar-group';

  static override properties = {
    label: {},
    max: { type: Number },
    size: { reflect: true },
    shape: { reflect: true },
    moreLabel: { attribute: 'more-label' },
  };

  static override styles = css`
    @layer und.components {
      :host {
        --_size: var(--und-avatar-size-md, 36px);
        --_radius: var(--und-radius-full, 9999px);

        display: inline-flex;
        vertical-align: middle;
      }

      :host([hidden]) {
        display: none;
      }

      :host([size='xs']),
      :host([size='xsm']) {
        --_size: var(--und-avatar-size-xs, 20px);
      }

      :host([size='sm']) {
        --_size: var(--und-avatar-size-sm, 24px);
      }

      :host([size='lg']) {
        --_size: var(--und-avatar-size-lg, 48px);
      }

      :host([size='xl']) {
        --_size: var(--und-avatar-size-xl, 128px);
      }

      :host([shape='rounded']) {
        --_radius: var(--und-radius-lg, 8px);
      }

      :host([shape='square']) {
        --_radius: 0;
      }

      .group {
        --_und-avatar-group-size: var(--_size);
        --_und-avatar-group-radius: var(--_radius);

        display: inline-flex;
        align-items: center;
        /* The 2px rings sit inside the group's box, as in Astryx. */
        padding: 2px;
      }

      ::slotted(und-avatar) {
        --und-avatar-size: var(--_und-avatar-group-size);

        border-radius: var(--_radius);
        box-shadow: 0 0 0 2px var(--und-avatar-ring, var(--und-bg-surface, #fff));
      }

      ::slotted(:not(:first-child)),
      .overflow {
        margin-inline-start: var(--und-avatar-group-overlap, calc(4px - var(--_size) * 0.25));
      }

      /* The overflow element draws its ring as a border, so it sits 2px out. */
      ::slotted(und-avatar-group-overflow) {
        margin-block: -2px;
      }

      ::slotted(und-avatar-group-overflow:not(:first-child)) {
        margin-inline-start: var(--und-avatar-group-overlap, calc(2px - var(--_size) * 0.25));
      }

      .overflow {
        box-sizing: border-box;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-inline-size: var(--_size);
        block-size: var(--_size);
        padding-inline: var(--und-space-2, 0.5rem);
        border-radius: var(--_radius);
        background-color: color-mix(
          in srgb,
          var(--und-fg-default, #0a1317) 10%,
          var(--und-bg-surface, #fff)
        );
        box-shadow: 0 0 0 2px var(--und-avatar-ring, var(--und-bg-surface, #fff));
        color: var(--und-fg-muted, #445564);
        font-size: max(var(--und-text-caption-size, 0.75rem), calc(var(--_size) * 0.35));
        font-weight: var(--und-font-weight-medium, 500);
        line-height: 1.6667;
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
   * Size of the overlap and of the "+N" counter; match it to the avatars.
   * @attr size
   */
  declare size: AvatarSize;

  /**
   * Corner style of the rings and the "+N" counter; match it to the avatars.
   * @attr shape
   */
  declare shape: AvatarShape;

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
    this.shape = 'circle';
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
      (child) =>
        child.localName !== 'und-avatar-group-overflow' &&
        (!child.hasAttribute('hidden') || this.#hiddenByGroup.has(child)),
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
