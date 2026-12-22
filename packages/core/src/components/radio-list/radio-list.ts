import { errorSummaryStyles } from '../form-field/error-summary.styles.js';
import { fieldStyles } from '../form-field/form-field.styles.js';
import { UndRadioGroup } from '../radio-group/radio-group.js';
import { radioStyles } from '../radio-group/radio.styles.js';
import { radioListStyles } from './radio-list.styles.js';

/**
 * A radio group whose options are card-like rows: each `<und-radio>` shows
 * its label and description inside a bordered row, and the whole row is the
 * click target. Behaviour, keyboard (one tab stop, arrow keys move and
 * check, RTL aware), form value, validation and the `label`, `description`,
 * `error` and `required` attributes are those of `und-radio-group`, which it
 * extends: it is the same radiogroup of native radios with another look.
 *
 * @summary A labelled list of radio options as card-like rows with descriptions.
 * @tag und-radio-list
 *
 * @slot - `<und-radio>` options (give each a `label` and a `description`).
 *
 * @fires {InputEvent} input - Native `input` from the option that became checked.
 * @fires {Event} change - Native `change` from the option that became checked.
 *
 * @csspart items - The wrapper around the options.
 *
 * @cssprop [--und-radio-list-padding] - Padding inside a row (none by default).
 * @cssprop [--und-radio-list-radius] - Corner radius of a row (square by default).
 * @cssprop [--und-radio-list-hover] - Row background on hover (none by default).
 * @cssprop [--und-radio-group-gap] - Gap between rows.
 * @cssprop [--und-field-gap] - Gap between label, description, rows and error.
 */
export class UndRadioList extends UndRadioGroup {
  static override tagName = 'und-radio-list';
  static override lightStyles = [fieldStyles, errorSummaryStyles, radioStyles, radioListStyles];

  static override properties = {
    ...UndRadioGroup.properties,
    dividers: { type: Boolean, reflect: true },
  };

  /**
   * Draws a hairline between rows.
   * @attr dividers
   */
  declare dividers: boolean;

  constructor() {
    super();
    this.dividers = false;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-radio-list': UndRadioList;
  }
}
