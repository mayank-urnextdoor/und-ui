// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import type { App, Plugin } from 'vue';
import { UndAvatar } from './und-avatar.js';
import { UndAvatarGroup } from './und-avatar-group.js';
import { UndBadge } from './und-badge.js';
import { UndButton } from './und-button.js';
import { UndCard } from './und-card.js';
import { UndCheckbox } from './und-checkbox.js';
import { UndDivider } from './und-divider.js';
import { UndFormField } from './und-form-field.js';
import { UndIconButton } from './und-icon-button.js';
import { UndLink } from './und-link.js';
import { UndProgress } from './und-progress.js';
import { UndRadio } from './und-radio.js';
import { UndRadioGroup } from './und-radio-group.js';
import { UndSkeleton } from './und-skeleton.js';
import { UndSlider } from './und-slider.js';
import { UndSpinner } from './und-spinner.js';
import { UndSwitch } from './und-switch.js';
import { UndTextField } from './und-text-field.js';
import { UndTextarea } from './und-textarea.js';
import { UndVisuallyHidden } from './und-visually-hidden.js';

export { UndAvatar } from './und-avatar.js';
export { UndAvatarGroup } from './und-avatar-group.js';
export { UndBadge } from './und-badge.js';
export { UndButton } from './und-button.js';
export { UndCard } from './und-card.js';
export { UndCheckbox } from './und-checkbox.js';
export { UndDivider } from './und-divider.js';
export { UndFormField } from './und-form-field.js';
export { UndIconButton } from './und-icon-button.js';
export { UndLink } from './und-link.js';
export { UndProgress } from './und-progress.js';
export { UndRadio } from './und-radio.js';
export { UndRadioGroup } from './und-radio-group.js';
export { UndSkeleton } from './und-skeleton.js';
export { UndSlider } from './und-slider.js';
export { UndSpinner } from './und-spinner.js';
export { UndSwitch } from './und-switch.js';
export { UndTextField } from './und-text-field.js';
export { UndTextarea } from './und-textarea.js';
export { UndVisuallyHidden } from './und-visually-hidden.js';

/** Tag names of every UND UI element. */
export const undTagNames = ['und-avatar', 'und-avatar-group', 'und-badge', 'und-button', 'und-card', 'und-checkbox', 'und-divider', 'und-form-field', 'und-icon-button', 'und-link', 'und-progress', 'und-radio', 'und-radio-group', 'und-skeleton', 'und-slider', 'und-spinner', 'und-switch', 'und-text-field', 'und-textarea', 'und-visually-hidden'] as const;

/**
 * For `compilerOptions.isCustomElement` (Vite: `vue({ template: { compilerOptions } })`)
 * when you use the raw `<und-*>` tags in templates.
 */
export const isUndCustomElement = (tag: string): boolean => tag.startsWith('und-');

/** Registers every wrapper globally: `app.use(UndUi)`. */
export const UndUi: Plugin = {
  install(app: App) {
    app.component('UndAvatar', UndAvatar);
    app.component('UndAvatarGroup', UndAvatarGroup);
    app.component('UndBadge', UndBadge);
    app.component('UndButton', UndButton);
    app.component('UndCard', UndCard);
    app.component('UndCheckbox', UndCheckbox);
    app.component('UndDivider', UndDivider);
    app.component('UndFormField', UndFormField);
    app.component('UndIconButton', UndIconButton);
    app.component('UndLink', UndLink);
    app.component('UndProgress', UndProgress);
    app.component('UndRadio', UndRadio);
    app.component('UndRadioGroup', UndRadioGroup);
    app.component('UndSkeleton', UndSkeleton);
    app.component('UndSlider', UndSlider);
    app.component('UndSpinner', UndSpinner);
    app.component('UndSwitch', UndSwitch);
    app.component('UndTextField', UndTextField);
    app.component('UndTextarea', UndTextarea);
    app.component('UndVisuallyHidden', UndVisuallyHidden);
  },
};

declare module 'vue' {
  export interface GlobalComponents {
    UndAvatar: typeof UndAvatar;
    UndAvatarGroup: typeof UndAvatarGroup;
    UndBadge: typeof UndBadge;
    UndButton: typeof UndButton;
    UndCard: typeof UndCard;
    UndCheckbox: typeof UndCheckbox;
    UndDivider: typeof UndDivider;
    UndFormField: typeof UndFormField;
    UndIconButton: typeof UndIconButton;
    UndLink: typeof UndLink;
    UndProgress: typeof UndProgress;
    UndRadio: typeof UndRadio;
    UndRadioGroup: typeof UndRadioGroup;
    UndSkeleton: typeof UndSkeleton;
    UndSlider: typeof UndSlider;
    UndSpinner: typeof UndSpinner;
    UndSwitch: typeof UndSwitch;
    UndTextField: typeof UndTextField;
    UndTextarea: typeof UndTextarea;
    UndVisuallyHidden: typeof UndVisuallyHidden;
  }
}
