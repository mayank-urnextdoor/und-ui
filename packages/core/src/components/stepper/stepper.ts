import { html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { LocaleDirController } from '../../controllers/locale-dir.js';
import { isServer } from '../../utils/ssr-safe.js';
import { createStrings, formatString } from '../shared/strings.js';
import { stepperStyles, stepStyles } from './stepper.styles.js';

export type StepperOrientation = 'horizontal' | 'vertical';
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
   * Set to `error` to flag the step. Otherwise the stepper derives the state.
   * @attr status
   */
  declare status: 'error' | undefined;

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
    if (this.state === 'complete') {
      return html`<svg class="icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
        <path d="M3.5 8.5l3 3 6-7" />
      </svg>`;
    }
    if (this.state === 'error') {
      return html`<svg class="icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
        <path d="M8 3.5v5M8 12v.01" />
      </svg>`;
    }
    return new Intl.NumberFormat(this.#locale.lang || undefined).format(this.index + 1);
  }

  protected override render(): TemplateResult {
    const text = strings.get();
    const content = html`<span part="marker" class="marker" aria-hidden="true"
        >${this.#marker()}</span
      ><span class="text"
        ><span class="label"><slot>${this.label ?? nothing}</slot></span
        ><span part="description" class="description">${this.description ?? nothing}</span
        ><span class="status"
          >, ${text[this.state]}.
          ${formatString(text.position, {
            position: this.index + 1,
            total: this.total,
          })}</span
        ></span
      >`;
    return this.clickable
      ? html`<button part="control" class="control" type="button" @click=${this.#onClick}>
          ${content}
        </button>`
      : html`<div part="control" class="control">${content}</div>`;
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
  };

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
    return html`<slot @slotchange=${(): void => this.#sync()}></slot>`;
  }

  #sync(): void {
    const steps = this.steps;
    const current = Number.isFinite(this.current) ? Math.trunc(this.current) : 0;
    steps.forEach((step, index) => {
      step.index = index;
      step.total = steps.length;
      step.orientation = this.orientation;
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
