// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/slider.js';
import type { UndSlider as UndSliderElement } from '@und-ui/core';

/** A slider for a value or a range, with Intl-formatted value text.
 *
 * Native events (`input`, `change`) are not outputs: bind them on the
 * element as usual, for example `(input)="..."`. */
@Component({
  selector: 'und-slider',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndSlider {
  readonly #el: UndSliderElement = inject<ElementRef<UndSliderElement>>(ElementRef).nativeElement;

  /** `text` shows the formatted value after the track (`none`, the default, shows nothing). */
  @Input()
  set valueDisplay(value: UndSliderElement['valueDisplay']) {
    this.#el.valueDisplay = value;
  }
  get valueDisplay(): UndSliderElement['valueDisplay'] {
    return this.#el.valueDisplay;
  }

  /** Unit for the shown and announced value, as an `Intl.NumberFormat` unit (`percent`, `fahrenheit`, `kilobyte`): "72°F". Ignored when `formatOptions` is set. */
  @Input()
  set unit(value: UndSliderElement['unit']) {
    this.#el.unit = value;
  }
  get unit(): UndSliderElement['unit'] {
    return this.#el.unit;
  }

  /** Tick marks along the track: comma-separated values, each optionally `value:label` (`0,25,50,75,100` labels each tick with its value; `0:Low,100:High`). */
  @Input()
  set marks(value: UndSliderElement['marks']) {
    this.#el.marks = value;
  }
  get marks(): UndSliderElement['marks'] {
    return this.#el.marks;
  }

  /** The value (single mode) or the start of the range (range mode). */
  @Input()
  set value(value: UndSliderElement['value']) {
    this.#el.value = value;
  }
  get value(): UndSliderElement['value'] {
    return this.#el.value;
  }

  /** The end of the range (range mode). Defaults to `max`. */
  @Input()
  set valueEnd(value: UndSliderElement['valueEnd']) {
    this.#el.valueEnd = value;
  }
  get valueEnd(): UndSliderElement['valueEnd'] {
    return this.#el.valueEnd;
  }

  /** Smallest value. */
  @Input()
  set min(value: UndSliderElement['min']) {
    this.#el.min = value;
  }
  get min(): UndSliderElement['min'] {
    return this.#el.min;
  }

  /** Largest value. */
  @Input()
  set max(value: UndSliderElement['max']) {
    this.#el.max = value;
  }
  get max(): UndSliderElement['max'] {
    return this.#el.max;
  }

  /** Granularity of the value (arrow keys move one step). */
  @Input()
  set step(value: UndSliderElement['step']) {
    this.#el.step = value;
  }
  get step(): UndSliderElement['step'] {
    return this.#el.step;
  }

  /** Step for PageUp/PageDown. Defaults to 10% of the range, rounded to `step`. */
  @Input()
  set largeStep(value: UndSliderElement['largeStep']) {
    this.#el.largeStep = value;
  }
  get largeStep(): UndSliderElement['largeStep'] {
    return this.#el.largeStep;
  }

  /** Two thumbs: `value` is the start and `value-end` the end of the range. */
  @Input({ transform: booleanAttribute })
  set range(value: boolean) {
    this.#el.range = value;
  }
  get range(): UndSliderElement['range'] {
    return this.#el.range;
  }

  /** Accessible name suffix of the start thumb in range mode. */
  @Input()
  set startLabel(value: UndSliderElement['startLabel']) {
    this.#el.startLabel = value;
  }
  get startLabel(): UndSliderElement['startLabel'] {
    return this.#el.startLabel;
  }

  /** Accessible name suffix of the end thumb in range mode. */
  @Input()
  set endLabel(value: UndSliderElement['endLabel']) {
    this.#el.endLabel = value;
  }
  get endLabel(): UndSliderElement['endLabel'] {
    return this.#el.endLabel;
  }

  /** `Intl.NumberFormat` options for `aria-valuetext`, in the element's language, for example `{ style: 'currency', currency: 'INR' }` gives "₹1,50,000" in `en-IN`. */
  @Input()
  set formatOptions(value: UndSliderElement['formatOptions']) {
    this.#el.formatOptions = value;
  }
  get formatOptions(): UndSliderElement['formatOptions'] {
    return this.#el.formatOptions;
  }

  /** Custom `aria-valuetext` formatter; wins over `formatOptions`. */
  @Input()
  set valueText(value: UndSliderElement['valueText']) {
    this.#el.valueText = value;
  }
  get valueText(): UndSliderElement['valueText'] {
    return this.#el.valueText;
  }

  /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
  @Input()
  set label(value: UndSliderElement['label']) {
    this.#el.label = value;
  }
  get label(): UndSliderElement['label'] {
    return this.#el.label;
  }

  /** Help text under the label, referenced by `aria-describedby`. */
  @Input()
  set description(value: UndSliderElement['description']) {
    this.#el.description = value;
  }
  get description(): UndSliderElement['description'] {
    return this.#el.description;
  }

  /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
  @Input()
  set error(value: UndSliderElement['error']) {
    this.#el.error = value;
  }
  get error(): UndSliderElement['error'] {
    return this.#el.error;
  }

  /** Requires a value before the form submits (native constraint validation). */
  @Input({ transform: booleanAttribute })
  set required(value: boolean) {
    this.#el.required = value;
  }
  get required(): UndSliderElement['required'] {
    return this.#el.required;
  }

  /** Shows an "Optional" marker after the label. Ignored when `required` is set. */
  @Input({ transform: booleanAttribute })
  set optional(value: boolean) {
    this.#el.optional = value;
  }
  get optional(): UndSliderElement['optional'] {
    return this.#el.optional;
  }

  /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndSliderElement['disabled'] {
    return this.#el.disabled;
  }

  /** Name submitted with the form data. */
  @Input()
  set name(value: UndSliderElement['name']) {
    this.#el.name = value;
  }
  get name(): UndSliderElement['name'] {
    return this.#el.name;
  }

  /** Validation status without blocking submission: `warning` or `success` (or `error`, which marks the control invalid like `error` does, without a custom validity message). Colours the border, shows a status icon and the `status-message`. A non-empty `error` always wins. */
  @Input()
  set status(value: UndSliderElement['status']) {
    this.#el.status = value;
  }
  get status(): UndSliderElement['status'] {
    return this.#el.status;
  }

  /** Message shown for `status` (announced with a hidden "Warning:" or "Success:" prefix). */
  @Input()
  set statusMessage(value: UndSliderElement['statusMessage']) {
    this.#el.statusMessage = value;
  }
  get statusMessage(): UndSliderElement['statusMessage'] {
    return this.#el.statusMessage;
  }

  /** Where the status message sits: `attached` (tucked under the bordered control) or `detached` (its own box with an icon). Defaults per control. */
  @Input()
  set statusVariant(value: UndSliderElement['statusVariant']) {
    this.#el.statusVariant = value;
  }
  get statusVariant(): UndSliderElement['statusVariant'] {
    return this.#el.statusVariant;
  }

  /** Hides the label and description visually; they stay in the accessibility tree (use for search boxes whose icon says enough). */
  @Input({ transform: booleanAttribute })
  set labelHidden(value: boolean) {
    this.#el.labelHidden = value;
  }
  get labelHidden(): UndSliderElement['labelHidden'] {
    return this.#el.labelHidden;
  }

  /** Help text for an info button after the label (an `und-info-tip` named "About {label}"). Register `und-info-tip` yourself (import `@und-ui/core/info-tip.js` or use the autoloader); fields do not bundle it. */
  @Input()
  set labelTooltip(value: UndSliderElement['labelTooltip']) {
    this.#el.labelTooltip = value;
  }
  get labelTooltip(): UndSliderElement['labelTooltip'] {
    return this.#el.labelTooltip;
  }
}
