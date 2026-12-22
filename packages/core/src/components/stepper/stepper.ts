import { html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { LocaleDirController } from '../../controllers/locale-dir.js';
import { isServer } from '../../utils/ssr-safe.js';
import { createStrings, formatString } from '../shared/strings.js';
import { stepperStyles, stepStyles } from './stepper.styles.js';

export type StepperOrientation = 'horizontal' | 'vertical';
export type StepIndicator = 'auto' | 'number' | 'none';
export type StepState = 'complete' | 'current' | 'upcoming' | 'error';

/** Detail of `und-step-select`. */
export interface StepSelectDetail {
  /** Zero-based position of the selected step. */
  index: number;
}

const strings = createStrings({
  /** Visually hidden text after a completed step's label. */
  complete: 'completed',
  /** Visually hidden text after the current step's label. */
  current: 'current step',
  /** Visually hidden text after a step that has not been reached. */
  upcoming: 'not started',
  /** Visually hidden text after a step that has an error. */
  error: 'has an error',
  /** Visually hidden position text, for example "Step 2 of 4". Placeholders: {position}, {total}. */
  position: 'Step {position} of {total}',
});

/** Replaces the built-in strings of `und-stepper` (for example with a Hindi bundle). */
export const setStepperStrings = strings.set;

/**
 * One step of an `und-stepper`. The stepper sets its state (completed,
 * current or upcoming) from its `current` position; set `status="error"` to
 * flag a step that needs attention. The label comes from children (or the
 * `label` attribute); the state is also spoken, as hidden text after it.
 *
 * @summary One step in a stepper.
 * @tag und-step
 *
 * @slot - The step label.
 * @slot indicator - A custom indicator (an icon) that replaces the built-in one.
 * @slot content - Content shown under the step (a form, a panel). Gate it yourself, for example to the current step.
 *
 * @csspart control - The step content wrapper (a button when the step is clickable).
 * @csspart marker - The numbered circle.
 * @csspart description - The supporting text.
 *
 * @cssprop [--und-step-marker-size] - Size of the numbered circle.
 * @cssprop [--und-step-min-inline-size] - Minimum inline size of a step before the row wraps.
 */
export class UndStep extends UndElement {
  static override tagName = 'und-step';
  static override styles = stepStyles;

  static override properties = {
    label: {},
    description: {},
    status: { reflect: true },
    indicator: { reflect: true },
    optional: { type: Boolean, reflect: true },
    optionalLabel: { attribute: 'optional-label' },
    onTrack: { type: Boolean, reflect: true, attribute: 'on-track' },
    state: { reflect: true },
    orientation: { reflect: true },
    index: { type: Number },
    total: { type: Number },
    clickable: { type: Boolean },
  };

  /**
   * Visible label (or pass the label as children).
   * @attr label
   */
  declare label: string | undefined;

  /**
   * Supporting text under the label.
   * @attr description
   */
  declare description: string | undefined;

  /**
   * Flags the step: `error` (red cross), `success` (green check) or `accent`
   * (current-step mark). Otherwise the stepper derives the look from `current`.
   * @attr status
   */
  declare status: 'error' | 'success' | 'accent' | undefined;

  /**
   * The indicator: `auto` (check, current mark or number), `number`, or `none`.
   * Put an icon in `slot="indicator"` for a custom one.
   * @attr indicator
   */
  declare indicator: StepIndicator;

  /**
   * Marks the step as optional and shows `optional-label` next to the label.
   * @attr optional
   */
  declare optional: boolean;

  /**
   * Text shown next to the label of an optional step.
   * @attr optional-label
   */
  declare optionalLabel: string;

  /** @internal Whether the indicator sits on the track between steps, managed by `und-stepper`. */
  declare onTrack: boolean;

  /**
   * The step's state, managed by `und-stepper`.
   * @attr state
   */
  declare state: StepState;

  /**
   * Layout, managed by `und-stepper`.
   * @attr orientation
   */
  declare orientation: StepperOrientation;

  /** @internal Zero-based position, managed by `und-stepper`. */
  declare index: number;

  /** @internal Number of steps, managed by `und-stepper`. */
  declare total: number;

  /** @internal Whether the step can be selected, managed by `und-stepper`. */
  declare clickable: boolean;

  readonly #locale = new LocaleDirController(this);

  constructor() {
    super();
    this.state = 'upcoming';
    this.indicator = 'auto';
    this.optional = false;
    this.optionalLabel = 'Optional';
    this.onTrack = false;
    this.orientation = 'horizontal';
    this.index = 0;
    this.total = 1;
    this.clickable = false;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (!this.hasAttribute('role')) this.setAttribute('role', 'listitem');
  }

  protected override updated(changed: PropertyValues<this>): void {
    super.updated(changed);
    if (this.state === 'current') this.setAttribute('aria-current', 'step');
    else this.removeAttribute('aria-current');
    this.setCustomState('complete', this.state === 'complete');
    this.setCustomState('current', this.state === 'current');
    this.setCustomState('invalid', this.state === 'error');
  }

  #marker(): TemplateResult | string {
    const number = new Intl.NumberFormat(this.#locale.lang || undefined).format(this.index + 1);
    if (!isServer && this.querySelector(':scope > [slot="indicator"]'))
      return html`<slot name="indicator"></slot>`;
    if (this.indicator === 'number') return number;
    if (this.status === 'error') {
      return html`<svg class="icon ring" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
        <circle cx="8" cy="8" r="6.5" />
        <path d="m6 6 4 4m0-4-4 4" />
      </svg>`;
    }
    if (this.status === 'success') {
      return html`<svg class="icon ring" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
        <circle cx="8" cy="8" r="6.5" />
        <path d="m5.3 8.2 1.9 1.9 3.5-3.9" />
      </svg>`;
    }
    if (this.status === 'accent' || this.state === 'current') {
      return html`<svg class="icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
        <circle class="stroke" cx="8" cy="8" r="7" />
        <circle class="fill" cx="8" cy="8" r="3.5" />
      </svg>`;
    }
    if (this.state === 'complete') {
      return html`<svg class="icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
        <circle class="fill" cx="8" cy="8" r="8" />
        <path class="check" d="m4.9 8.3 2 2 4.2-4.4" />
      </svg>`;
    }
    return number;
  }

  #hasLabelNodes(): boolean {
    if (isServer) return false;
    return [...this.childNodes].some((n) =>
      n.nodeType === 3
        ? (n.textContent ?? '').trim() !== ''
        : n.nodeType === 1 && !(n as Element).slot,
    );
  }

  protected override render(): TemplateResult {
    const text = strings.get();
    const hasIndicator = this.indicator !== 'none';
    const marker = hasIndicator
      ? html`<span part="marker" class="marker" aria-hidden="true">${this.#marker()}</span>`
      : nothing;
    const content = html`${
        this.onTrack
          ? html`<span class="track" aria-hidden="true"
              ><span class="seg before" ?hidden=${this.index === 0}></span>${marker}<span
                class="seg after"
                ?hidden=${this.index >= this.total - 1}
              ></span
            ></span>`
          : marker
      }<span class="text"
        ><span class="head"
          ><span class="label"
            >${this.#hasLabelNodes() ? html`<slot></slot>` : (this.label ?? nothing)}</span
          >${
            this.optional
              ? html`<span class="optional" aria-hidden="true"
                  ><span class="sep">•</span>${this.optionalLabel}</span
                >`
              : nothing
          }</span
        ><span part="description" class="description">${this.description ?? nothing}</span
        ><span class="status"
          >, ${text[this.state]}.
          ${formatString(text.position, {
            position: this.index + 1,
            total: this.total,
          })}</span
        ></span
      >`;
    const body = this.clickable
      ? html`<button part="control" class="control" type="button" @click=${this.#onClick}>
          ${content}
        </button>`
      : html`<div part="control" class="control">${content}</div>`;
    return html`${body}
      <div class="content"><slot name="content"></slot></div>`;
  }

  #onClick = (): void => {
    this.dispatchEvent(new CustomEvent('und-step-click', { bubbles: true, composed: false }));
  };
}

/**
 * A progress indicator for a multi-step flow. Steps before `current` are
 * completed, the step at `current` is the current one (`aria-current="step"`)
 * and the rest are upcoming. The stepper is an ordered list (`role="list"`
 * with `listitem` steps); it does not move the user between pages itself. With
 * `clickable`, steps the user may revisit become buttons: only completed
 * steps by default, any other step with `non-linear`. Selecting one
 * fires a cancelable `und-step-select`; unless it is canceled the stepper moves
 * `current` there.
 *
 * @summary Shows progress through a sequence of steps.
 * @tag und-stepper
 *
 * @slot - `und-step` elements.
 *
 * @fires {CustomEvent<StepSelectDetail>} und-step-select - The user chose a step. Cancelable: `preventDefault()` keeps `current` where it is.
 *
 * @cssprop [--und-stepper-gap] - Gap between steps.
 * @cssprop [--und-stepper-rail-width] - Thickness of the progress rail above (or beside) each step.
 */
export class UndStepper extends UndElement {
  static override tagName = 'und-stepper';
  static override styles = stepperStyles;

  static override properties = {
    current: { type: Number, reflect: true },
    orientation: { reflect: true },
    label: {},
    clickable: { type: Boolean, reflect: true },
    nonLinear: { type: Boolean, reflect: true, attribute: 'non-linear' },
    indicatorPosition: { reflect: true, attribute: 'indicator-position' },
    minimumStepWidth: { type: Number, attribute: 'minimum-step-width' },
    collapsed: { type: Boolean, reflect: true },
  };

  /**
   * Where the indicator sits: `inline` (default, a rail above or beside each
   * step) or `on-track` (indicators joined by a connector line).
   * @attr indicator-position
   */
  declare indicatorPosition: 'inline' | 'on-track';

  /**
   * Horizontal only: when the steps would each get less than this width (px),
   * the stepper collapses to the current step with previous and next buttons.
   * @attr minimum-step-width
   */
  declare minimumStepWidth: number | undefined;

  /**
   * Set while the horizontal stepper is collapsed to the current step.
   * @attr collapsed
   */
  declare collapsed: boolean;

  #resize: ResizeObserver | undefined;

  /**
   * Zero-based position of the current step. A value past the last step
   * marks every step completed.
   * @attr current
   */
  declare current: number;

  /**
   * Layout of the steps.
   * @attr orientation
   */
  declare orientation: StepperOrientation;

  /**
   * Accessible name of the list (`aria-label`), for example "Checkout progress".
   * @attr label
   */
  declare label: string | undefined;

  /**
   * Makes the steps the user can go to buttons.
   * @attr clickable
   */
  declare clickable: boolean;

  /**
   * With `clickable`, lets the user go to any step, not only completed ones.
   * @attr non-linear
   */
  declare nonLinear: boolean;

  constructor() {
    super();
    this.current = 0;
    this.orientation = 'horizontal';
    this.clickable = false;
    this.nonLinear = false;
    this.indicatorPosition = 'inline';
    this.collapsed = false;
    this.addEventListener('und-step-click', this.#onStepClick);
  }

  /** The steps, in DOM order. */
  get steps(): UndStep[] {
    if (isServer) return [];
    return [...this.children].filter((el): el is UndStep => el.localName === 'und-step');
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (!this.hasAttribute('role')) this.setAttribute('role', 'list');
    if (!isServer && typeof ResizeObserver !== 'undefined') {
      this.#resize = new ResizeObserver(() => this.#measure());
      this.#resize.observe(this);
    }
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#resize?.disconnect();
  }

  #measure(): void {
    const min = this.minimumStepWidth;
    if (!min || this.orientation === 'vertical') {
      this.collapsed = false;
      return;
    }
    // While collapsed the host keeps its width, so the same test applies.
    const width = this.getBoundingClientRect().width;
    this.collapsed = width < min * this.steps.length;
  }

  #go(delta: number): void {
    const steps = this.steps;
    const index = Math.min(steps.length - 1, Math.max(0, Math.trunc(this.current) + delta));
    if (index === this.current) return;
    const proceed = this.emit<StepSelectDetail>('und-step-select', { index }, { cancelable: true });
    if (proceed) this.current = index;
  }

  protected override updated(changed: PropertyValues<this>): void {
    super.updated(changed);
    if (this.label) this.setAttribute('aria-label', this.label);
    else if (changed.has('label') && changed.get('label') !== undefined) {
      this.removeAttribute('aria-label');
    }
    this.#sync();
  }

  protected override render(): TemplateResult {
    const steps = this.steps;
    const current = Math.trunc(this.current) || 0;
    return html`${
        this.collapsed
          ? html`<div class="rails" aria-hidden="true">
                ${steps.map((_, i) => html`<span class=${i <= current ? 'rail on' : 'rail'}></span>`)}
              </div>
              <button
                type="button"
                class="nav prev"
                aria-label="Previous step"
                ?disabled=${current <= 0}
                @click=${(): void => this.#go(-1)}
              >
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="m10 3.5-4.5 4.5L10 12.5" />
                </svg>
              </button>
              <button
                type="button"
                class="nav next"
                aria-label="Next step"
                ?disabled=${current >= steps.length - 1}
                @click=${(): void => this.#go(1)}
              >
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3.5 4.5 4.5L6 12.5" /></svg>
              </button>`
          : nothing
      }<slot @slotchange=${(): void => this.#sync()}></slot>`;
  }

  #sync(): void {
    const steps = this.steps;
    const current = Number.isFinite(this.current) ? Math.trunc(this.current) : 0;
    steps.forEach((step, index) => {
      step.index = index;
      step.total = steps.length;
      step.orientation = this.orientation;
      step.onTrack = this.indicatorPosition === 'on-track';
      step.toggleAttribute('hidden-step', this.collapsed && index !== current);
      step.toggleAttribute('collapsed-host', this.collapsed);
      step.state =
        step.status === 'error'
          ? 'error'
          : index < current
            ? 'complete'
            : index === current
              ? 'current'
              : 'upcoming';
      step.clickable = this.clickable && index !== current && (this.nonLinear || index < current);
    });
  }

  #onStepClick = (event: Event): void => {
    const index = this.steps.findIndex((step) => step === event.target);
    if (index === -1) return;
    event.stopPropagation();
    const proceed = this.emit<StepSelectDetail>('und-step-select', { index }, { cancelable: true });
    if (proceed) this.current = index;
  };
}

declare global {
  interface HTMLElementTagNameMap {
    'und-stepper': UndStepper;
    'und-step': UndStep;
  }
}
