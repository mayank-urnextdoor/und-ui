// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import type { App, Plugin } from 'vue';
import { UndAvatar } from './und-avatar.js';
import { UndAvatarGroup } from './und-avatar-group.js';
import { UndBadge } from './und-badge.js';
import { UndButton } from './und-button.js';
import { UndCard } from './und-card.js';
import { UndDivider } from './und-divider.js';
import { UndIconButton } from './und-icon-button.js';
import { UndLink } from './und-link.js';
import { UndProgress } from './und-progress.js';
import { UndSkeleton } from './und-skeleton.js';
import { UndSpinner } from './und-spinner.js';
import { UndVisuallyHidden } from './und-visually-hidden.js';

export { UndAvatar } from './und-avatar.js';
export { UndAvatarGroup } from './und-avatar-group.js';
export { UndBadge } from './und-badge.js';
export { UndButton } from './und-button.js';
export { UndCard } from './und-card.js';
export { UndDivider } from './und-divider.js';
export { UndIconButton } from './und-icon-button.js';
export { UndLink } from './und-link.js';
export { UndProgress } from './und-progress.js';
export { UndSkeleton } from './und-skeleton.js';
export { UndSpinner } from './und-spinner.js';
export { UndVisuallyHidden } from './und-visually-hidden.js';

/** Tag names of every UND UI element. */
export const undTagNames = ['und-avatar', 'und-avatar-group', 'und-badge', 'und-button', 'und-card', 'und-divider', 'und-icon-button', 'und-link', 'und-progress', 'und-skeleton', 'und-spinner', 'und-visually-hidden'] as const;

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
    app.component('UndDivider', UndDivider);
    app.component('UndIconButton', UndIconButton);
    app.component('UndLink', UndLink);
    app.component('UndProgress', UndProgress);
    app.component('UndSkeleton', UndSkeleton);
    app.component('UndSpinner', UndSpinner);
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
    UndDivider: typeof UndDivider;
    UndIconButton: typeof UndIconButton;
    UndLink: typeof UndLink;
    UndProgress: typeof UndProgress;
    UndSkeleton: typeof UndSkeleton;
    UndSpinner: typeof UndSpinner;
    UndVisuallyHidden: typeof UndVisuallyHidden;
  }
}
