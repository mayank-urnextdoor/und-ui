import { nothing, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { adoptLightStyles } from '../shared/light-styles.js';
import { formLayoutStyles } from './form-layout.styles.js';

export type FormLayoutLabels = 'side' | 'top';

/**
 * Lays form rows out in a label column and a field column, and stacks them
 * on narrow containers (under 36em, measured on the layout, not the
 * viewport). Rows are `und-form-field` elements or `.und-form-layout__row`
 * wrappers. Pure layout: no role, no semantics; the rows keep their own
 * label wiring. Group related fields with a native `<fieldset>` and
 * `<legend>` inside a row.
 *
 * Like the form controls it works in the light DOM, so the labels and
 * controls stay in the page's own tree.
 *
 * @summary Aligns form fields in label and field columns, stacked on narrow screens.
 * @tag und-form-layout
 *
 * @slot - Form rows.
 *
 * @cssprop [--und-form-layout-gap] - Space between rows.
 * @cssprop [--und-form-layout-column-gap] - Space between the label and field columns.
 * @cssprop [--und-form-layout-label-size] - Width of the label column.
 */
export class UndFormLayout extends UndElement {
  static override tagName = 'und-form-layout';

  static override properties = {
    labels: { reflect: true },
    direction: { reflect: true },
  };

  /**
   * Field arrangement: `vertical` (stacked, labels on top), `horizontal`
   * (one equal column per field) or `horizontal-labels` (a label column,
   * stacking when narrow; same as the default). Overrides `labels`.
   * @attr direction
   */
  declare direction: 'vertical' | 'horizontal' | 'horizontal-labels' | undefined;

  /**
   * Label position: `side` (default, a label column) or `top` (always stacked).
   * @attr labels
   */
  declare labels: FormLayoutLabels | undefined;

  protected override createRenderRoot(): HTMLElement {
    return this;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    adoptLightStyles(this, formLayoutStyles);
  }

  protected override render(): TemplateResult | typeof nothing {
    return nothing;
  }
}
