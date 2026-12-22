// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/selectable-card-group.js';
import type { UndSelectableCardGroup as UndSelectableCardGroupElement } from '@und-ui/core';

/** A labelled radio or checkbox group of selectable cards.
 *
 * Native events (`change`) are not outputs: bind them on the
 * element as usual, for example `(change)="..."`. */
@Component({
  selector: 'und-selectable-card-group',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndSelectableCardGroup {
  readonly #el: UndSelectableCardGroupElement = inject<ElementRef<UndSelectableCardGroupElement>>(ElementRef).nativeElement;

  /** Visible group label; names the group. */
  @Input()
  set label(value: UndSelectableCardGroupElement['label']) {
    this.#el.label = value;
  }
  get label(): UndSelectableCardGroupElement['label'] {
    return this.#el.label;
  }

  /** Hint under the label, referenced by `aria-describedby`. */
  @Input()
  set description(value: UndSelectableCardGroupElement['description']) {
    this.#el.description = value;
  }
  get description(): UndSelectableCardGroupElement['description'] {
    return this.#el.description;
  }

  /** Error message under the cards; marks every card's input invalid. */
  @Input()
  set error(value: UndSelectableCardGroupElement['error']) {
    this.#el.error = value;
  }
  get error(): UndSelectableCardGroupElement['error'] {
    return this.#el.error;
  }

  /** Form name given to every card's input (a generated one when unset). */
  @Input()
  set name(value: UndSelectableCardGroupElement['name']) {
    this.#el.name = value;
  }
  get name(): UndSelectableCardGroupElement['name'] {
    return this.#el.name;
  }

  /** `single` (default): one choice, radio semantics. `multiple`: any number, checkbox semantics. */
  @Input()
  set type(value: UndSelectableCardGroupElement['type']) {
    this.#el.type = value;
  }
  get type(): UndSelectableCardGroupElement['type'] {
    return this.#el.type;
  }

  /** `horizontal` (default): cards in a wrapping row. `vertical`: one column. */
  @Input()
  set orientation(value: UndSelectableCardGroupElement['orientation']) {
    this.#el.orientation = value;
  }
  get orientation(): UndSelectableCardGroupElement['orientation'] {
    return this.#el.orientation;
  }

  /** Disables every card. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndSelectableCardGroupElement['disabled'] {
    return this.#el.disabled;
  }

  /** Shows the "Required" marker after the label. */
  @Input({ transform: booleanAttribute })
  set required(value: boolean) {
    this.#el.required = value;
  }
  get required(): UndSelectableCardGroupElement['required'] {
    return this.#el.required;
  }

  /** Hides the label and description visually (they still name the group). */
  @Input({ transform: booleanAttribute })
  set labelHidden(value: boolean) {
    this.#el.labelHidden = value;
  }
  get labelHidden(): UndSelectableCardGroupElement['labelHidden'] {
    return this.#el.labelHidden;
  }

  /** Initial choice: the `value` of the card to check (comma-separated for `multiple`). Read the live selection with the `value` property. */
  @Input()
  set initialValue(value: UndSelectableCardGroupElement['initialValue']) {
    this.#el.initialValue = value;
  }
  get initialValue(): UndSelectableCardGroupElement['initialValue'] {
    return this.#el.initialValue;
  }

  /** The chosen value (`single`, `''` when none) or values (`multiple`). */
  @Input()
  set value(value: UndSelectableCardGroupElement['value']) {
    this.#el.value = value;
  }
  get value(): UndSelectableCardGroupElement['value'] {
    return this.#el.value;
  }
}
