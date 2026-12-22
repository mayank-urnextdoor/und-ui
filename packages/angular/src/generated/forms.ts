// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
// ControlValueAccessor directives: ngModel, formControl and formControlName on
// UND UI form controls. Import from `@und-ui/angular/forms` (needs @angular/forms).
import { DestroyRef, Directive, type DoCheck, ElementRef, forwardRef, inject, Input } from '@angular/core';
import { ControlContainer, NG_VALUE_ACCESSOR, NgControl, type AbstractControl, type ControlValueAccessor, type ValidationErrors } from '@angular/forms';
import type { UndCheckbox as UndCheckboxElement, UndCheckboxList as UndCheckboxListElement, UndCombobox as UndComboboxElement, UndDateInput as UndDateInputElement, UndInputGroup as UndInputGroupElement, UndListInput as UndListInputElement, UndMultiSelect as UndMultiSelectElement, UndNumberInput as UndNumberInputElement, UndPowerSearch as UndPowerSearchElement, UndRadioGroup as UndRadioGroupElement, UndRadioList as UndRadioListElement, UndSegmentedControl as UndSegmentedControlElement, UndSelect as UndSelectElement, UndSelectableCard as UndSelectableCardElement, UndSelectableCardGroup as UndSelectableCardGroupElement, UndSlider as UndSliderElement, UndSwitch as UndSwitchElement, UndTextField as UndTextFieldElement, UndTextarea as UndTextareaElement, UndTimeInput as UndTimeInputElement, UndTokenizer as UndTokenizerElement, UndTransferList as UndTransferListElement, UndTypeahead as UndTypeaheadElement } from '@und-ui/core';

/** Connects `<und-checkbox>` to Angular forms through `checked`. */
@Directive({
  selector: 'und-checkbox[ngModel], und-checkbox[formControl], und-checkbox[formControlName]',
  host: {
    '(change)': 'onUserChange($event)',
    '(focusout)': 'onTouched()',
  },
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => UndCheckboxValueAccessor), multi: true },
  ],
})
export class UndCheckboxValueAccessor implements ControlValueAccessor {
  readonly #el: UndCheckboxElement = inject<ElementRef<UndCheckboxElement>>(ElementRef).nativeElement;
  #onChange: (value: UndCheckboxElement['checked']) => void = () => {};
  onTouched: () => void = () => {};

  writeValue(value: UndCheckboxElement['checked'] | null): void {
    this.#el.checked = value ?? false;
  }

  registerOnChange(fn: (value: UndCheckboxElement['checked']) => void): void {
    this.#onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(disabled: boolean): void {
    this.#el.disabled = disabled;
  }

  /** @internal IME: composing input events are skipped; compositionend commits. */
  onUserChange(event: Event): void {
    if ((event as InputEvent).isComposing) return;
    this.#onChange(this.#el.checked);
  }
}

/** Connects `<und-checkbox-list>` to Angular forms through `value`. */
@Directive({
  selector: 'und-checkbox-list[ngModel], und-checkbox-list[formControl], und-checkbox-list[formControlName]',
  host: {
    '(change)': 'onUserChange($event)',
    '(focusout)': 'onTouched()',
  },
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => UndCheckboxListValueAccessor), multi: true },
  ],
})
export class UndCheckboxListValueAccessor implements ControlValueAccessor {
  readonly #el: UndCheckboxListElement = inject<ElementRef<UndCheckboxListElement>>(ElementRef).nativeElement;
  #onChange: (value: UndCheckboxListElement['value']) => void = () => {};
  onTouched: () => void = () => {};

  writeValue(value: UndCheckboxListElement['value'] | null): void {
    this.#el.value = value ?? [];
  }

  registerOnChange(fn: (value: UndCheckboxListElement['value']) => void): void {
    this.#onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(disabled: boolean): void {
    this.#el.disabled = disabled;
  }

  /** @internal IME: composing input events are skipped; compositionend commits. */
  onUserChange(event: Event): void {
    if ((event as InputEvent).isComposing) return;
    this.#onChange(this.#el.value);
  }
}

/** Connects `<und-combobox>` to Angular forms through `value`. */
@Directive({
  selector: 'und-combobox[ngModel], und-combobox[formControl], und-combobox[formControlName]',
  host: {
    '(input)': 'onUserChange($event)',
    '(compositionend)': 'onUserChange($event)',
    '(focusout)': 'onTouched()',
  },
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => UndComboboxValueAccessor), multi: true },
  ],
})
export class UndComboboxValueAccessor implements ControlValueAccessor {
  readonly #el: UndComboboxElement = inject<ElementRef<UndComboboxElement>>(ElementRef).nativeElement;
  #onChange: (value: UndComboboxElement['value']) => void = () => {};
  onTouched: () => void = () => {};

  writeValue(value: UndComboboxElement['value'] | null): void {
    this.#el.value = value ?? '';
  }

  registerOnChange(fn: (value: UndComboboxElement['value']) => void): void {
    this.#onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(disabled: boolean): void {
    this.#el.disabled = disabled;
  }

  /** @internal IME: composing input events are skipped; compositionend commits. */
  onUserChange(event: Event): void {
    if ((event as InputEvent).isComposing) return;
    this.#onChange(this.#el.value);
  }
}

/** Connects `<und-date-input>` to Angular forms through `value`. */
@Directive({
  selector: 'und-date-input[ngModel], und-date-input[formControl], und-date-input[formControlName]',
  host: {
    '(input)': 'onUserChange($event)',
    '(compositionend)': 'onUserChange($event)',
    '(focusout)': 'onTouched()',
  },
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => UndDateInputValueAccessor), multi: true },
  ],
})
export class UndDateInputValueAccessor implements ControlValueAccessor {
  readonly #el: UndDateInputElement = inject<ElementRef<UndDateInputElement>>(ElementRef).nativeElement;
  #onChange: (value: UndDateInputElement['value']) => void = () => {};
  onTouched: () => void = () => {};

  writeValue(value: UndDateInputElement['value'] | null): void {
    this.#el.value = value ?? '';
  }

  registerOnChange(fn: (value: UndDateInputElement['value']) => void): void {
    this.#onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(disabled: boolean): void {
    this.#el.disabled = disabled;
  }

  /** @internal IME: composing input events are skipped; compositionend commits. */
  onUserChange(event: Event): void {
    if ((event as InputEvent).isComposing) return;
    this.#onChange(this.#el.value);
  }
}

/** Connects `<und-input-group>` to Angular forms through `value`. */
@Directive({
  selector: 'und-input-group[ngModel], und-input-group[formControl], und-input-group[formControlName]',
  host: {
    '(input)': 'onUserChange($event)',
    '(compositionend)': 'onUserChange($event)',
    '(focusout)': 'onTouched()',
  },
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => UndInputGroupValueAccessor), multi: true },
  ],
})
export class UndInputGroupValueAccessor implements ControlValueAccessor {
  readonly #el: UndInputGroupElement = inject<ElementRef<UndInputGroupElement>>(ElementRef).nativeElement;
  #onChange: (value: UndInputGroupElement['value']) => void = () => {};
  onTouched: () => void = () => {};

  writeValue(value: UndInputGroupElement['value'] | null): void {
    this.#el.value = value ?? '';
  }

  registerOnChange(fn: (value: UndInputGroupElement['value']) => void): void {
    this.#onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(disabled: boolean): void {
    this.#el.disabled = disabled;
  }

  /** @internal IME: composing input events are skipped; compositionend commits. */
  onUserChange(event: Event): void {
    if ((event as InputEvent).isComposing) return;
    this.#onChange(this.#el.value);
  }
}

/** Connects `<und-list-input>` to Angular forms through `value`. */
@Directive({
  selector: 'und-list-input[ngModel], und-list-input[formControl], und-list-input[formControlName]',
  host: {
    '(change)': 'onUserChange($event)',
    '(focusout)': 'onTouched()',
  },
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => UndListInputValueAccessor), multi: true },
  ],
})
export class UndListInputValueAccessor implements ControlValueAccessor {
  readonly #el: UndListInputElement = inject<ElementRef<UndListInputElement>>(ElementRef).nativeElement;
  #onChange: (value: UndListInputElement['value']) => void = () => {};
  onTouched: () => void = () => {};

  writeValue(value: UndListInputElement['value'] | null): void {
    this.#el.value = value ?? [];
  }

  registerOnChange(fn: (value: UndListInputElement['value']) => void): void {
    this.#onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(disabled: boolean): void {
    this.#el.disabled = disabled;
  }

  /** @internal IME: composing input events are skipped; compositionend commits. */
  onUserChange(event: Event): void {
    if ((event as InputEvent).isComposing) return;
    this.#onChange(this.#el.value);
  }
}

/** Connects `<und-multi-select>` to Angular forms through `value`. */
@Directive({
  selector: 'und-multi-select[ngModel], und-multi-select[formControl], und-multi-select[formControlName]',
  host: {
    '(input)': 'onUserChange($event)',
    '(compositionend)': 'onUserChange($event)',
    '(focusout)': 'onTouched()',
  },
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => UndMultiSelectValueAccessor), multi: true },
  ],
})
export class UndMultiSelectValueAccessor implements ControlValueAccessor {
  readonly #el: UndMultiSelectElement = inject<ElementRef<UndMultiSelectElement>>(ElementRef).nativeElement;
  #onChange: (value: UndMultiSelectElement['value']) => void = () => {};
  onTouched: () => void = () => {};

  writeValue(value: UndMultiSelectElement['value'] | null): void {
    this.#el.value = value ?? [];
  }

  registerOnChange(fn: (value: UndMultiSelectElement['value']) => void): void {
    this.#onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(disabled: boolean): void {
    this.#el.disabled = disabled;
  }

  /** @internal IME: composing input events are skipped; compositionend commits. */
  onUserChange(event: Event): void {
    if ((event as InputEvent).isComposing) return;
    this.#onChange(this.#el.value);
  }
}

/** Connects `<und-number-input>` to Angular forms through `value`. */
@Directive({
  selector: 'und-number-input[ngModel], und-number-input[formControl], und-number-input[formControlName]',
  host: {
    '(input)': 'onUserChange($event)',
    '(compositionend)': 'onUserChange($event)',
    '(focusout)': 'onTouched()',
  },
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => UndNumberInputValueAccessor), multi: true },
  ],
})
export class UndNumberInputValueAccessor implements ControlValueAccessor {
  readonly #el: UndNumberInputElement = inject<ElementRef<UndNumberInputElement>>(ElementRef).nativeElement;
  #onChange: (value: UndNumberInputElement['value']) => void = () => {};
  onTouched: () => void = () => {};

  writeValue(value: UndNumberInputElement['value'] | null): void {
    this.#el.value = value ?? null;
  }

  registerOnChange(fn: (value: UndNumberInputElement['value']) => void): void {
    this.#onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(disabled: boolean): void {
    this.#el.disabled = disabled;
  }

  /** @internal IME: composing input events are skipped; compositionend commits. */
  onUserChange(event: Event): void {
    if ((event as InputEvent).isComposing) return;
    this.#onChange(this.#el.value);
  }
}

/** Connects `<und-power-search>` to Angular forms through `value`. */
@Directive({
  selector: 'und-power-search[ngModel], und-power-search[formControl], und-power-search[formControlName]',
  host: {
    '(input)': 'onUserChange($event)',
    '(compositionend)': 'onUserChange($event)',
    '(focusout)': 'onTouched()',
  },
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => UndPowerSearchValueAccessor), multi: true },
  ],
})
export class UndPowerSearchValueAccessor implements ControlValueAccessor {
  readonly #el: UndPowerSearchElement = inject<ElementRef<UndPowerSearchElement>>(ElementRef).nativeElement;
  #onChange: (value: UndPowerSearchElement['value']) => void = () => {};
  onTouched: () => void = () => {};

  writeValue(value: UndPowerSearchElement['value'] | null): void {
    this.#el.value = value ?? '';
  }

  registerOnChange(fn: (value: UndPowerSearchElement['value']) => void): void {
    this.#onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(disabled: boolean): void {
    this.#el.disabled = disabled;
  }

  /** @internal IME: composing input events are skipped; compositionend commits. */
  onUserChange(event: Event): void {
    if ((event as InputEvent).isComposing) return;
    this.#onChange(this.#el.value);
  }
}

/** Connects `<und-radio-group>` to Angular forms through `value`. */
@Directive({
  selector: 'und-radio-group[ngModel], und-radio-group[formControl], und-radio-group[formControlName]',
  host: {
    '(input)': 'onUserChange($event)',
    '(compositionend)': 'onUserChange($event)',
    '(focusout)': 'onTouched()',
  },
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => UndRadioGroupValueAccessor), multi: true },
  ],
})
export class UndRadioGroupValueAccessor implements ControlValueAccessor {
  readonly #el: UndRadioGroupElement = inject<ElementRef<UndRadioGroupElement>>(ElementRef).nativeElement;
  #onChange: (value: UndRadioGroupElement['value']) => void = () => {};
  onTouched: () => void = () => {};

  writeValue(value: UndRadioGroupElement['value'] | null): void {
    this.#el.value = value ?? '';
  }

  registerOnChange(fn: (value: UndRadioGroupElement['value']) => void): void {
    this.#onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(disabled: boolean): void {
    this.#el.disabled = disabled;
  }

  /** @internal IME: composing input events are skipped; compositionend commits. */
  onUserChange(event: Event): void {
    if ((event as InputEvent).isComposing) return;
    this.#onChange(this.#el.value);
  }
}

/** Connects `<und-radio-list>` to Angular forms through `value`. */
@Directive({
  selector: 'und-radio-list[ngModel], und-radio-list[formControl], und-radio-list[formControlName]',
  host: {
    '(input)': 'onUserChange($event)',
    '(compositionend)': 'onUserChange($event)',
    '(focusout)': 'onTouched()',
  },
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => UndRadioListValueAccessor), multi: true },
  ],
})
export class UndRadioListValueAccessor implements ControlValueAccessor {
  readonly #el: UndRadioListElement = inject<ElementRef<UndRadioListElement>>(ElementRef).nativeElement;
  #onChange: (value: UndRadioListElement['value']) => void = () => {};
  onTouched: () => void = () => {};

  writeValue(value: UndRadioListElement['value'] | null): void {
    this.#el.value = value ?? '';
  }

  registerOnChange(fn: (value: UndRadioListElement['value']) => void): void {
    this.#onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(disabled: boolean): void {
    this.#el.disabled = disabled;
  }

  /** @internal IME: composing input events are skipped; compositionend commits. */
  onUserChange(event: Event): void {
    if ((event as InputEvent).isComposing) return;
    this.#onChange(this.#el.value);
  }
}

/** Connects `<und-segmented-control>` to Angular forms through `value`. */
@Directive({
  selector: 'und-segmented-control[ngModel], und-segmented-control[formControl], und-segmented-control[formControlName]',
  host: {
    '(input)': 'onUserChange($event)',
    '(compositionend)': 'onUserChange($event)',
    '(focusout)': 'onTouched()',
  },
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => UndSegmentedControlValueAccessor), multi: true },
  ],
})
export class UndSegmentedControlValueAccessor implements ControlValueAccessor {
  readonly #el: UndSegmentedControlElement = inject<ElementRef<UndSegmentedControlElement>>(ElementRef).nativeElement;
  #onChange: (value: UndSegmentedControlElement['value']) => void = () => {};
  onTouched: () => void = () => {};

  writeValue(value: UndSegmentedControlElement['value'] | null): void {
    this.#el.value = value ?? '';
  }

  registerOnChange(fn: (value: UndSegmentedControlElement['value']) => void): void {
    this.#onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(disabled: boolean): void {
    this.#el.disabled = disabled;
  }

  /** @internal IME: composing input events are skipped; compositionend commits. */
  onUserChange(event: Event): void {
    if ((event as InputEvent).isComposing) return;
    this.#onChange(this.#el.value);
  }
}

/** Connects `<und-select>` to Angular forms through `value`. */
@Directive({
  selector: 'und-select[ngModel], und-select[formControl], und-select[formControlName]',
  host: {
    '(input)': 'onUserChange($event)',
    '(compositionend)': 'onUserChange($event)',
    '(focusout)': 'onTouched()',
  },
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => UndSelectValueAccessor), multi: true },
  ],
})
export class UndSelectValueAccessor implements ControlValueAccessor {
  readonly #el: UndSelectElement = inject<ElementRef<UndSelectElement>>(ElementRef).nativeElement;
  #onChange: (value: UndSelectElement['value']) => void = () => {};
  onTouched: () => void = () => {};

  writeValue(value: UndSelectElement['value'] | null): void {
    this.#el.value = value ?? '';
  }

  registerOnChange(fn: (value: UndSelectElement['value']) => void): void {
    this.#onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(disabled: boolean): void {
    this.#el.disabled = disabled;
  }

  /** @internal IME: composing input events are skipped; compositionend commits. */
  onUserChange(event: Event): void {
    if ((event as InputEvent).isComposing) return;
    this.#onChange(this.#el.value);
  }
}

/** Connects `<und-selectable-card>` to Angular forms through `checked`. */
@Directive({
  selector: 'und-selectable-card[ngModel], und-selectable-card[formControl], und-selectable-card[formControlName]',
  host: {
    '(change)': 'onUserChange($event)',
    '(focusout)': 'onTouched()',
  },
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => UndSelectableCardValueAccessor), multi: true },
  ],
})
export class UndSelectableCardValueAccessor implements ControlValueAccessor {
  readonly #el: UndSelectableCardElement = inject<ElementRef<UndSelectableCardElement>>(ElementRef).nativeElement;
  #onChange: (value: UndSelectableCardElement['checked']) => void = () => {};
  onTouched: () => void = () => {};

  writeValue(value: UndSelectableCardElement['checked'] | null): void {
    this.#el.checked = value ?? false;
  }

  registerOnChange(fn: (value: UndSelectableCardElement['checked']) => void): void {
    this.#onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(disabled: boolean): void {
    this.#el.disabled = disabled;
  }

  /** @internal IME: composing input events are skipped; compositionend commits. */
  onUserChange(event: Event): void {
    if ((event as InputEvent).isComposing) return;
    this.#onChange(this.#el.checked);
  }
}

/** Connects `<und-selectable-card-group>` to Angular forms through `value`. */
@Directive({
  selector: 'und-selectable-card-group[ngModel], und-selectable-card-group[formControl], und-selectable-card-group[formControlName]',
  host: {
    '(change)': 'onUserChange($event)',
    '(focusout)': 'onTouched()',
  },
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => UndSelectableCardGroupValueAccessor), multi: true },
  ],
})
export class UndSelectableCardGroupValueAccessor implements ControlValueAccessor {
  readonly #el: UndSelectableCardGroupElement = inject<ElementRef<UndSelectableCardGroupElement>>(ElementRef).nativeElement;
  #onChange: (value: UndSelectableCardGroupElement['value']) => void = () => {};
  onTouched: () => void = () => {};

  writeValue(value: UndSelectableCardGroupElement['value'] | null): void {
    this.#el.value = value ?? [];
  }

  registerOnChange(fn: (value: UndSelectableCardGroupElement['value']) => void): void {
    this.#onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(disabled: boolean): void {
    this.#el.disabled = disabled;
  }

  /** @internal IME: composing input events are skipped; compositionend commits. */
  onUserChange(event: Event): void {
    if ((event as InputEvent).isComposing) return;
    this.#onChange(this.#el.value);
  }
}

/** Connects `<und-slider>` to Angular forms through `value`. */
@Directive({
  selector: 'und-slider[ngModel], und-slider[formControl], und-slider[formControlName]',
  host: {
    '(input)': 'onUserChange($event)',
    '(compositionend)': 'onUserChange($event)',
    '(focusout)': 'onTouched()',
  },
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => UndSliderValueAccessor), multi: true },
  ],
})
export class UndSliderValueAccessor implements ControlValueAccessor {
  readonly #el: UndSliderElement = inject<ElementRef<UndSliderElement>>(ElementRef).nativeElement;
  #onChange: (value: UndSliderElement['value']) => void = () => {};
  onTouched: () => void = () => {};

  writeValue(value: UndSliderElement['value'] | null): void {
    this.#el.value = value ?? 0;
  }

  registerOnChange(fn: (value: UndSliderElement['value']) => void): void {
    this.#onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(disabled: boolean): void {
    this.#el.disabled = disabled;
  }

  /** @internal IME: composing input events are skipped; compositionend commits. */
  onUserChange(event: Event): void {
    if ((event as InputEvent).isComposing) return;
    this.#onChange(this.#el.value);
  }
}

/** Connects `<und-switch>` to Angular forms through `checked`. */
@Directive({
  selector: 'und-switch[ngModel], und-switch[formControl], und-switch[formControlName]',
  host: {
    '(change)': 'onUserChange($event)',
    '(focusout)': 'onTouched()',
  },
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => UndSwitchValueAccessor), multi: true },
  ],
})
export class UndSwitchValueAccessor implements ControlValueAccessor {
  readonly #el: UndSwitchElement = inject<ElementRef<UndSwitchElement>>(ElementRef).nativeElement;
  #onChange: (value: UndSwitchElement['checked']) => void = () => {};
  onTouched: () => void = () => {};

  writeValue(value: UndSwitchElement['checked'] | null): void {
    this.#el.checked = value ?? false;
  }

  registerOnChange(fn: (value: UndSwitchElement['checked']) => void): void {
    this.#onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(disabled: boolean): void {
    this.#el.disabled = disabled;
  }

  /** @internal IME: composing input events are skipped; compositionend commits. */
  onUserChange(event: Event): void {
    if ((event as InputEvent).isComposing) return;
    this.#onChange(this.#el.checked);
  }
}

/** Connects `<und-text-field>` to Angular forms through `value`. */
@Directive({
  selector: 'und-text-field[ngModel], und-text-field[formControl], und-text-field[formControlName]',
  host: {
    '(input)': 'onUserChange($event)',
    '(compositionend)': 'onUserChange($event)',
    '(focusout)': 'onTouched()',
  },
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => UndTextFieldValueAccessor), multi: true },
  ],
})
export class UndTextFieldValueAccessor implements ControlValueAccessor {
  readonly #el: UndTextFieldElement = inject<ElementRef<UndTextFieldElement>>(ElementRef).nativeElement;
  #onChange: (value: UndTextFieldElement['value']) => void = () => {};
  onTouched: () => void = () => {};

  writeValue(value: UndTextFieldElement['value'] | null): void {
    this.#el.value = value ?? '';
  }

  registerOnChange(fn: (value: UndTextFieldElement['value']) => void): void {
    this.#onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(disabled: boolean): void {
    this.#el.disabled = disabled;
  }

  /** @internal IME: composing input events are skipped; compositionend commits. */
  onUserChange(event: Event): void {
    if ((event as InputEvent).isComposing) return;
    this.#onChange(this.#el.value);
  }
}

/** Connects `<und-textarea>` to Angular forms through `value`. */
@Directive({
  selector: 'und-textarea[ngModel], und-textarea[formControl], und-textarea[formControlName]',
  host: {
    '(input)': 'onUserChange($event)',
    '(compositionend)': 'onUserChange($event)',
    '(focusout)': 'onTouched()',
  },
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => UndTextareaValueAccessor), multi: true },
  ],
})
export class UndTextareaValueAccessor implements ControlValueAccessor {
  readonly #el: UndTextareaElement = inject<ElementRef<UndTextareaElement>>(ElementRef).nativeElement;
  #onChange: (value: UndTextareaElement['value']) => void = () => {};
  onTouched: () => void = () => {};

  writeValue(value: UndTextareaElement['value'] | null): void {
    this.#el.value = value ?? '';
  }

  registerOnChange(fn: (value: UndTextareaElement['value']) => void): void {
    this.#onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(disabled: boolean): void {
    this.#el.disabled = disabled;
  }

  /** @internal IME: composing input events are skipped; compositionend commits. */
  onUserChange(event: Event): void {
    if ((event as InputEvent).isComposing) return;
    this.#onChange(this.#el.value);
  }
}

/** Connects `<und-time-input>` to Angular forms through `value`. */
@Directive({
  selector: 'und-time-input[ngModel], und-time-input[formControl], und-time-input[formControlName]',
  host: {
    '(input)': 'onUserChange($event)',
    '(compositionend)': 'onUserChange($event)',
    '(focusout)': 'onTouched()',
  },
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => UndTimeInputValueAccessor), multi: true },
  ],
})
export class UndTimeInputValueAccessor implements ControlValueAccessor {
  readonly #el: UndTimeInputElement = inject<ElementRef<UndTimeInputElement>>(ElementRef).nativeElement;
  #onChange: (value: UndTimeInputElement['value']) => void = () => {};
  onTouched: () => void = () => {};

  writeValue(value: UndTimeInputElement['value'] | null): void {
    this.#el.value = value ?? '';
  }

  registerOnChange(fn: (value: UndTimeInputElement['value']) => void): void {
    this.#onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(disabled: boolean): void {
    this.#el.disabled = disabled;
  }

  /** @internal IME: composing input events are skipped; compositionend commits. */
  onUserChange(event: Event): void {
    if ((event as InputEvent).isComposing) return;
    this.#onChange(this.#el.value);
  }
}

/** Connects `<und-tokenizer>` to Angular forms through `value`. */
@Directive({
  selector: 'und-tokenizer[ngModel], und-tokenizer[formControl], und-tokenizer[formControlName]',
  host: {
    '(input)': 'onUserChange($event)',
    '(compositionend)': 'onUserChange($event)',
    '(focusout)': 'onTouched()',
  },
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => UndTokenizerValueAccessor), multi: true },
  ],
})
export class UndTokenizerValueAccessor implements ControlValueAccessor {
  readonly #el: UndTokenizerElement = inject<ElementRef<UndTokenizerElement>>(ElementRef).nativeElement;
  #onChange: (value: UndTokenizerElement['value']) => void = () => {};
  onTouched: () => void = () => {};

  writeValue(value: UndTokenizerElement['value'] | null): void {
    this.#el.value = value ?? [];
  }

  registerOnChange(fn: (value: UndTokenizerElement['value']) => void): void {
    this.#onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(disabled: boolean): void {
    this.#el.disabled = disabled;
  }

  /** @internal IME: composing input events are skipped; compositionend commits. */
  onUserChange(event: Event): void {
    if ((event as InputEvent).isComposing) return;
    this.#onChange(this.#el.value);
  }
}

/** Connects `<und-transfer-list>` to Angular forms through `value`. */
@Directive({
  selector: 'und-transfer-list[ngModel], und-transfer-list[formControl], und-transfer-list[formControlName]',
  host: {
    '(input)': 'onUserChange($event)',
    '(compositionend)': 'onUserChange($event)',
    '(focusout)': 'onTouched()',
  },
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => UndTransferListValueAccessor), multi: true },
  ],
})
export class UndTransferListValueAccessor implements ControlValueAccessor {
  readonly #el: UndTransferListElement = inject<ElementRef<UndTransferListElement>>(ElementRef).nativeElement;
  #onChange: (value: UndTransferListElement['value']) => void = () => {};
  onTouched: () => void = () => {};

  writeValue(value: UndTransferListElement['value'] | null): void {
    this.#el.value = value ?? [];
  }

  registerOnChange(fn: (value: UndTransferListElement['value']) => void): void {
    this.#onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(disabled: boolean): void {
    this.#el.disabled = disabled;
  }

  /** @internal IME: composing input events are skipped; compositionend commits. */
  onUserChange(event: Event): void {
    if ((event as InputEvent).isComposing) return;
    this.#onChange(this.#el.value);
  }
}

/** Connects `<und-typeahead>` to Angular forms through `value`. */
@Directive({
  selector: 'und-typeahead[ngModel], und-typeahead[formControl], und-typeahead[formControlName]',
  host: {
    '(input)': 'onUserChange($event)',
    '(compositionend)': 'onUserChange($event)',
    '(focusout)': 'onTouched()',
  },
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => UndTypeaheadValueAccessor), multi: true },
  ],
})
export class UndTypeaheadValueAccessor implements ControlValueAccessor {
  readonly #el: UndTypeaheadElement = inject<ElementRef<UndTypeaheadElement>>(ElementRef).nativeElement;
  #onChange: (value: UndTypeaheadElement['value']) => void = () => {};
  onTouched: () => void = () => {};

  writeValue(value: UndTypeaheadElement['value'] | null): void {
    this.#el.value = value ?? '';
  }

  registerOnChange(fn: (value: UndTypeaheadElement['value']) => void): void {
    this.#onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(disabled: boolean): void {
    this.#el.disabled = disabled;
  }

  /** @internal IME: composing input events are skipped; compositionend commits. */
  onUserChange(event: Event): void {
    if ((event as InputEvent).isComposing) return;
    this.#onChange(this.#el.value);
  }
}

/**
 * Messages for `undControlError`: one message for any error, a message per
 * validator key (`required`, `minlength`, ...), or a function of the errors.
 */
export type UndControlErrorMessages =
  | string
  | Readonly<Record<string, string>>
  | ((errors: ValidationErrors) => string);

/**
 * Opt-in: shows the Angular control's validation state on the UND UI element.
 * While the control is invalid and touched (or its form was submitted), the
 * element's `error` is set to the message, which marks it invalid
 * (`aria-invalid`) and shows the text; otherwise `error` is cleared. Do not
 * also bind `[error]` on the same element.
 *
 * ```html
 * <und-text-field formControlName="name" [undControlError]="{ required: 'Enter your name' }" />
 * ```
 *
 * Without the directive, bind the message yourself:
 * `[error]="name.invalid && name.touched ? 'Enter your name' : ''"`.
 */
@Directive({
  selector: 'und-checkbox[undControlError], und-checkbox-list[undControlError], und-combobox[undControlError], und-date-input[undControlError], und-input-group[undControlError], und-multi-select[undControlError], und-number-input[undControlError], und-radio-group[undControlError], und-radio-list[undControlError], und-segmented-control[undControlError], und-select[undControlError], und-selectable-card[undControlError], und-selectable-card-group[undControlError], und-slider[undControlError], und-switch[undControlError], und-text-field[undControlError], und-textarea[undControlError], und-time-input[undControlError], und-tokenizer[undControlError], und-typeahead[undControlError]',
})
export class UndControlError implements DoCheck {
  /** The message(s) to show; keys without a message fall back to "Invalid value". */
  @Input() undControlError: UndControlErrorMessages = '';

  readonly #el = inject<ElementRef<HTMLElement & { error: string }>>(ElementRef).nativeElement;
  readonly #ngControl = inject(NgControl, { self: true, optional: true });
  readonly #container = inject(ControlContainer, { optional: true });
  #watched: AbstractControl | null = null;
  #unsubscribe: (() => void) | undefined;

  constructor() {
    inject(DestroyRef).onDestroy(() => this.#unsubscribe?.());
  }

  ngDoCheck(): void {
    const control = this.#ngControl?.control ?? null;
    if (control !== this.#watched) {
      this.#unsubscribe?.();
      this.#watched = control;
      // Status and touched changes made outside a change detection pass.
      const subscription = control?.events.subscribe(() => this.#sync());
      this.#unsubscribe = subscription && (() => subscription.unsubscribe());
    }
    this.#sync();
  }

  #sync(): void {
    const control = this.#watched;
    if (!control) return;
    const form = this.#container?.formDirective as { submitted?: boolean } | null | undefined;
    const show = control.invalid && (control.touched || form?.submitted === true);
    const message = show ? this.#message(control.errors ?? {}) : '';
    if (this.#el.error !== message) this.#el.error = message;
  }

  #message(errors: ValidationErrors): string {
    const messages = this.undControlError;
    let message: string | undefined;
    if (typeof messages === 'function') message = messages(errors);
    else if (typeof messages === 'string') message = messages;
    else message = Object.keys(errors).map((key) => messages[key]).find(Boolean);
    return message || 'Invalid value';
  }
}

/** Every value accessor and `UndControlError`, for a standalone component's `imports`. */
export const UND_UI_FORMS = [UndCheckboxValueAccessor, UndCheckboxListValueAccessor, UndComboboxValueAccessor, UndDateInputValueAccessor, UndInputGroupValueAccessor, UndListInputValueAccessor, UndMultiSelectValueAccessor, UndNumberInputValueAccessor, UndPowerSearchValueAccessor, UndRadioGroupValueAccessor, UndRadioListValueAccessor, UndSegmentedControlValueAccessor, UndSelectValueAccessor, UndSelectableCardValueAccessor, UndSelectableCardGroupValueAccessor, UndSliderValueAccessor, UndSwitchValueAccessor, UndTextFieldValueAccessor, UndTextareaValueAccessor, UndTimeInputValueAccessor, UndTokenizerValueAccessor, UndTransferListValueAccessor, UndTypeaheadValueAccessor, UndControlError] as const;
