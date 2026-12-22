// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, Input, inject } from '@angular/core';
import '@und-ui/core/segmented-control-item.js';
import type { UndSegmentedControlItem as UndSegmentedControlItemElement } from '@und-ui/core';

/** One segment of a segmented control. */
@Component({
  selector: 'und-segmented-control-item',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndSegmentedControlItem {
  readonly #el: UndSegmentedControlItemElement = inject<ElementRef<UndSegmentedControlItemElement>>(ElementRef).nativeElement;

  /** Shows only the icon; the label still names the segment for assistive technology. */
  @Input({ transform: booleanAttribute })
  set labelHidden(value: boolean) {
    this.#el.labelHidden = value;
  }
  get labelHidden(): UndSegmentedControlItemElement['labelHidden'] {
    return this.#el.labelHidden;
  }

  /** Value submitted, and the group's `value`, when this option is checked. */
  @Input()
  set value(value: UndSegmentedControlItemElement['value']) {
    this.#el.value = value;
  }
  get value(): UndSegmentedControlItemElement['value'] {
    return this.#el.value;
  }

  /** Visible label text (or pass the label as children). */
  @Input()
  set label(value: UndSegmentedControlItemElement['label']) {
    this.#el.label = value;
  }
  get label(): UndSegmentedControlItemElement['label'] {
    return this.#el.label;
  }

  /** Help text under the option label. */
  @Input()
  set description(value: UndSegmentedControlItemElement['description']) {
    this.#el.description = value;
  }
  get description(): UndSegmentedControlItemElement['description'] {
    return this.#el.description;
  }

  /** Whether this option is checked. The group keeps it in sync; as an attribute it marks the option checked by default. */
  @Input({ transform: booleanAttribute })
  set checked(value: boolean) {
    this.#el.checked = value;
  }
  get checked(): UndSegmentedControlItemElement['checked'] {
    return this.#el.checked;
  }

  /** Disables this option only. */
  @Input({ transform: booleanAttribute })
  set disabled(value: boolean) {
    this.#el.disabled = value;
  }
  get disabled(): UndSegmentedControlItemElement['disabled'] {
    return this.#el.disabled;
  }
}
