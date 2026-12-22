import type { PropertyValues } from 'lit';
import { UndCheckableElement } from '../checkbox/checkable.js';
import type { NativeControl } from '../form-field/field-base.js';
import { errorSummaryStyles } from '../form-field/error-summary.styles.js';
import { fieldStyles } from '../form-field/form-field.styles.js';
import { switchStyles } from './switch.styles.js';

/**
 * An on/off switch whose effect is immediate (use a checkbox when a "Save"
 * button applies the change). A native `<input type="checkbox"
 * role="switch">` in the light DOM is the track, so toggling, form
 * submission and validation are native. Space and Enter toggle; Enter never
 * submits the form.
 *
 * @summary An on/off switch with label, description and error.
 * @tag und-switch
 *
 * @slot - Label content (used when the `label` attribute is not set).
 *
 * @fires {InputEvent} input - Native `input` from the inner switch input.
 * @fires {Event} change - Native `change` after the user toggles the switch.
 *
 * @cssprop [--und-switch-width] - Track inline size.
 * @cssprop [--und-switch-height] - Track block size.
 */
export class UndSwitch extends UndCheckableElement {
  static override tagName = 'und-switch';
  static override lightStyles = [fieldStyles, errorSummaryStyles, switchStyles];

  static override properties = {
    labelPosition: { attribute: 'label-position', reflect: true },
    labelSpacing: { attribute: 'label-spacing', reflect: true },
  };

  /**
   * Which side of the switch the label sits on: `end` (default) or `start`.
   * @attr label-position
   */
  declare labelPosition: 'start' | 'end';

  /**
   * `hug` (default) keeps the label next to the switch; `spread` pushes the
   * label and the switch to opposite ends of the row (settings lists).
   * @attr label-spacing
   */
  declare labelSpacing: 'hug' | 'spread';

  protected readonly block = 'und-switch';

  constructor() {
    super();
    this.labelPosition = 'end';
    this.labelSpacing = 'hug';
  }

  protected override updated(changed: PropertyValues<this>): void {
    super.updated(changed);
    const root = this.querySelector<HTMLElement>(':scope > .und-switch');
    root?.classList.toggle('und-switch--label-start', this.labelPosition === 'start');
    root?.classList.toggle('und-switch--spread', this.labelSpacing === 'spread');
  }

  protected override createControl(): NativeControl {
    const input = super.createControl();
    input.setAttribute('role', 'switch');
    return input;
  }

  protected override decorate(control: HTMLElement, input: HTMLInputElement): void {
    input.setAttribute('role', 'switch');
    const thumb = document.createElement('span');
    thumb.className = 'und-switch__thumb';
    thumb.setAttribute('aria-hidden', 'true');
    thumb.setAttribute('data-und-part', 'thumb');
    control.append(thumb);
    input.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' || event.isComposing) return;
      event.preventDefault();
      input.click();
    });
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-switch': UndSwitch;
  }
}
