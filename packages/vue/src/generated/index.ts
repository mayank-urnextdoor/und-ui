// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import type { App, Plugin } from 'vue';
import { UndButton } from './und-button.js';
import { UndCheckbox } from './und-checkbox.js';
import { UndFormField } from './und-form-field.js';
import { UndRadio } from './und-radio.js';
import { UndRadioGroup } from './und-radio-group.js';
import { UndSlider } from './und-slider.js';
import { UndSwitch } from './und-switch.js';
import { UndTextField } from './und-text-field.js';
import { UndTextarea } from './und-textarea.js';
import { UndVisuallyHidden } from './und-visually-hidden.js';

export { UndButton } from './und-button.js';
export { UndCheckbox } from './und-checkbox.js';
export { UndFormField } from './und-form-field.js';
export { UndRadio } from './und-radio.js';
export { UndRadioGroup } from './und-radio-group.js';
export { UndSlider } from './und-slider.js';
export { UndSwitch } from './und-switch.js';
export { UndTextField } from './und-text-field.js';
export { UndTextarea } from './und-textarea.js';
export { UndVisuallyHidden } from './und-visually-hidden.js';

/** Tag names of every UND UI element. */
export const undTagNames = ['und-button', 'und-checkbox', 'und-form-field', 'und-radio', 'und-radio-group', 'und-slider', 'und-switch', 'und-text-field', 'und-textarea', 'und-visually-hidden'] as const;

/**
 * For `compilerOptions.isCustomElement` (Vite: `vue({ template: { compilerOptions } })`)
 * when you use the raw `<und-*>` tags in templates.
 */
export const isUndCustomElement = (tag: string): boolean => tag.startsWith('und-');

/** Registers every wrapper globally: `app.use(UndUi)`. */
export const UndUi: Plugin = {
  install(app: App) {
    app.component('UndButton', UndButton);
    app.component('UndCheckbox', UndCheckbox);
    app.component('UndFormField', UndFormField);
    app.component('UndRadio', UndRadio);
    app.component('UndRadioGroup', UndRadioGroup);
    app.component('UndSlider', UndSlider);
    app.component('UndSwitch', UndSwitch);
    app.component('UndTextField', UndTextField);
    app.component('UndTextarea', UndTextarea);
    app.component('UndVisuallyHidden', UndVisuallyHidden);
  },
};

declare module 'vue' {
  export interface GlobalComponents {
    UndButton: typeof UndButton;
    UndCheckbox: typeof UndCheckbox;
    UndFormField: typeof UndFormField;
    UndRadio: typeof UndRadio;
    UndRadioGroup: typeof UndRadioGroup;
    UndSlider: typeof UndSlider;
    UndSwitch: typeof UndSwitch;
    UndTextField: typeof UndTextField;
    UndTextarea: typeof UndTextarea;
    UndVisuallyHidden: typeof UndVisuallyHidden;
  }
}
