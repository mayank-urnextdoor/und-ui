/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css, html, type PropertyValues, type TemplateResult } from 'lit';
import { isServer } from '../../utils/ssr-safe.js';
import { errorSummaryStyles } from '../form-field/error-summary.styles.js';
import { fieldStyles } from '../form-field/form-field.styles.js';
import { UndRadioGroup, type RadioGroupOrientation } from '../radio-group/radio-group.js';
import { UndRadio } from '../radio-group/radio.js';
import { segmentedControlStyles } from './segmented-control.styles.js';

/**
 * One segment of an `<und-segmented-control>`: a native radio (stretched over
 * the segment) and its label in the light DOM. Children become the label.
 *
 * @summary One segment of a segmented control.
 * @tag und-segmented-control-item
 *
 * @slot - Label content (used when the `label` attribute is not set).
 * @slot icon - An icon shown before the label (`<und-icon slot="icon" name="...">`).
 */
export class UndSegmentedControlItem extends UndRadio {
  static override tagName = 'und-segmented-control-item';
  static override block = 'und-segmented-item';
  static override lightStyles = [fieldStyles, segmentedControlStyles];

  static override properties = {
    ...UndRadio.properties,
    labelHidden: { type: Boolean, attribute: 'label-hidden', reflect: true },
  };

  /**
   * Shows only the icon; the label still names the segment for assistive technology.
   * @attr label-hidden
   */
  declare labelHidden: boolean;

  constructor() {
    super();
    this.labelHidden = false;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (isServer) return;
    const label = this.querySelector<HTMLElement>(
      ':scope > .und-segmented-item > .und-segmented-item__label',
    );
    const icons = [...this.querySelectorAll<HTMLElement>(':scope > [slot="icon"]')];
    if (!label || icons.length === 0) return;
    const holder = document.createElement('span');
    holder.className = 'und-segmented-item__icon';
    holder.setAttribute('data-und-part', 'icon');
    holder.setAttribute('aria-hidden', 'true');
    holder.append(...icons);
    label.append(holder);
  }

  protected override updated(changed: PropertyValues<this>): void {
    super.updated(changed);
    this.querySelector(':scope > .und-segmented-item')?.classList.toggle(
      'und-segmented-item--label-hidden',
      this.labelHidden,
    );
  }
}

/**
 * A row of mutually exclusive segments (a view switcher, a unit picker) with
 * a selection indicator that slides to the chosen segment. It is a radio
 * group of native radios (`role="radiogroup"`): one tab stop, arrow keys
 * move and select (mirrored in RTL), the value submits with the form and
 * `required` uses native validation. The indicator animation is skipped
 * under `prefers-reduced-motion: reduce`. Use tabs instead when the choice
 * switches panels of content.
 *
 * @summary A single-choice control of adjacent segments with an animated indicator.
 * @tag und-segmented-control
 *
 * @slot - `<und-segmented-control-item>` segments.
 *
 * @fires {InputEvent} input - Native `input` from the segment that became checked.
 * @fires {Event} change - Native `change` from the segment that became checked.
 *
 * @csspart items - The track that holds the segments.
 * @csspart indicator - The sliding selection indicator.
 *
 * @cssprop [--und-segmented-control-height] - Block size of the control (md).
 * @cssprop [--und-segmented-control-inset] - Space between the track and the segments.
 * @cssprop [--und-segmented-control-radius] - Corner radius of the track.
 * @cssprop [--und-segmented-control-padding-inline] - Inline padding of a segment.
 * @cssprop [--und-field-gap] - Gap between label, description, track and error.
 */
export class UndSegmentedControl extends UndRadioGroup {
  static override tagName = 'und-segmented-control';
  static override itemSelector = 'und-segmented-control-item';
  static override lightStyles = [fieldStyles, errorSummaryStyles, segmentedControlStyles];

  static override styles = css`
    :host {
      display: flex;
      flex-direction: column;
      gap: var(--und-field-gap, 0.375rem);
      min-inline-size: 0;
    }

    :host([hidden]) {
      display: none;
    }

    .items {
      --_radius: var(--und-segmented-control-radius, var(--und-shape-control, 0.375rem));
      --_inset: var(--und-segmented-control-inset, 0.25rem);

      position: relative;
      box-sizing: border-box;
      display: inline-flex;
      align-self: flex-start;
      max-inline-size: 100%;
      gap: var(--und-segmented-control-gap, 0.125rem);
      padding: var(--_inset);
      border: 0;
      border-radius: var(--_radius);
      background: var(--und-bg-muted, #f1f2f6);
      color: var(--und-fg-default, #23252c);
    }

    :host([orientation='vertical']) .items {
      flex-direction: column;
    }

    :host([layout='fill']) .items {
      display: flex;
      align-self: stretch;
    }

    :host([layout='fill']) ::slotted(und-segmented-control-item) {
      flex: 1 1 0;
    }

    ::slotted(und-segmented-control-item) {
      display: flex;
      flex: 1 1 auto;
      min-inline-size: 0;
    }

    .indicator {
      position: absolute;
      inset-block-start: 0;
      inset-inline-start: 0;
      box-sizing: border-box;
      inline-size: var(--_w, 0);
      block-size: var(--_h, 0);
      border-radius: max(0px, calc(var(--_radius) - var(--_inset)));
      background: var(--und-bg-surface, #fff);
      transform: translate(var(--_x, 0), var(--_y, 0));
      pointer-events: none;
    }

    .indicator[hidden] {
      display: none;
    }

    .indicator.animate {
      transition:
        transform calc(var(--und-motion-hover, 130ms) * 1.5) var(--und-motion-ease-enter, ease),
        inline-size calc(var(--und-motion-hover, 130ms) * 1.5) var(--und-motion-ease-enter, ease),
        block-size calc(var(--und-motion-hover, 130ms) * 1.5) var(--und-motion-ease-enter, ease);
    }

    @media (prefers-reduced-motion: reduce) {
      .indicator.animate {
        transition: none;
      }
    }

    @media (forced-colors: active) {
      .items {
        border-color: CanvasText;
      }

      .indicator {
        display: none;
      }
    }
  `;

  /**
   * Layout of the segments. Unlike a plain radio group, a segmented control
   * is horizontal by default. The arrow keys work in both directions either way.
   * @attr orientation
   */
  declare orientation: RadioGroupOrientation;

  /**
   * `md` (default) or `sm` (20px segments, 12px text).
   * @attr size
   */
  declare size: 'sm' | 'md';

  /**
   * `hug` (default) sizes segments to their content; `fill` stretches the
   * control to its container and shares the width equally.
   * @attr layout
   */
  declare layout: 'hug' | 'fill';

  #resizeObserver: ResizeObserver | undefined;
  #animateFrame = 0;

  static override properties = {
    ...UndRadioGroup.properties,
    size: { reflect: true },
    layout: { reflect: true },
  };

  constructor() {
    super();
    this.orientation = 'horizontal';
    this.size = 'md';
    this.layout = 'hug';
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (isServer || typeof ResizeObserver === 'undefined') return;
    this.#resizeObserver ??= new ResizeObserver(() => this.#placeIndicator(false));
    // First connection observes in firstUpdated(); a reconnection observes again here.
    const track = this.hasUpdated ? this.renderRoot.querySelector('.items') : null;
    if (track) this.#resizeObserver.observe(track);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#resizeObserver?.disconnect();
    cancelAnimationFrame(this.#animateFrame);
  }

  protected override firstUpdated(changed: PropertyValues<this>): void {
    super.firstUpdated(changed);
    const track = this.renderRoot.querySelector('.items');
    if (track) this.#resizeObserver?.observe(track);
  }

  protected override updated(changed: PropertyValues<this>): void {
    super.updated(changed);
    this.#placeIndicator(true);
  }

  protected override render(): TemplateResult {
    return html`<slot name="label"></slot><slot name="description"></slot>
      <div part="items" class="items">
        <span part="indicator" class="indicator" hidden></span>
        <slot @slotchange=${(): void => this.requestUpdate()}></slot>
      </div>
      <slot name="error"></slot>`;
  }

  /** Moves the indicator behind the checked segment (animated unless `animate` is false). */
  #placeIndicator(animate: boolean): void {
    const track = this.renderRoot.querySelector<HTMLElement>('.items');
    const indicator = this.renderRoot.querySelector<HTMLElement>('.indicator');
    if (!track || !indicator) return;
    const checked = this.radios.find((radio) => radio.checked);
    const target = checked?.querySelector<HTMLElement>('.und-segmented-item__label');
    const box = track.getBoundingClientRect();
    if (!target || box.width === 0) {
      indicator.hidden = true;
      this.removeAttribute('data-und-indicator');
      return;
    }
    const rect = target.getBoundingClientRect();
    const rtl = getComputedStyle(track).direction === 'rtl';
    const x = rtl
      ? -(box.right - track.clientLeft - rect.right)
      : rect.left - box.left - track.clientLeft;
    const y = rect.top - box.top - track.clientTop;
    const wasHidden = indicator.hidden;
    indicator.hidden = false;
    if (wasHidden || !animate) indicator.classList.remove('animate');
    indicator.style.setProperty('--_x', `${x}px`);
    indicator.style.setProperty('--_y', `${y}px`);
    indicator.style.setProperty('--_w', `${rect.width}px`);
    indicator.style.setProperty('--_h', `${rect.height}px`);
    this.setAttribute('data-und-indicator', '');
    if (!indicator.classList.contains('animate')) {
      // Enable the transition only after the first position is painted.
      cancelAnimationFrame(this.#animateFrame);
      this.#animateFrame = requestAnimationFrame(() => indicator.classList.add('animate'));
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-segmented-control': UndSegmentedControl;
    'und-segmented-control-item': UndSegmentedControlItem;
  }
}
