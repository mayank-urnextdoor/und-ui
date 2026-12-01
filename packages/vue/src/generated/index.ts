// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import type { App, Plugin } from 'vue';
import { UndButton } from './und-button.js';
import { UndDialog } from './und-dialog.js';
import { UndDrawer } from './und-drawer.js';
import { UndMenu } from './und-menu.js';
import { UndMenuGroup } from './und-menu-group.js';
import { UndMenuItem } from './und-menu-item.js';
import { UndMenuSeparator } from './und-menu-separator.js';
import { UndPopover } from './und-popover.js';
import { UndToast } from './und-toast.js';
import { UndToaster } from './und-toaster.js';
import { UndTooltip } from './und-tooltip.js';
import { UndVisuallyHidden } from './und-visually-hidden.js';

export { UndButton } from './und-button.js';
export { UndDialog } from './und-dialog.js';
export { UndDrawer } from './und-drawer.js';
export { UndMenu } from './und-menu.js';
export { UndMenuGroup } from './und-menu-group.js';
export { UndMenuItem } from './und-menu-item.js';
export { UndMenuSeparator } from './und-menu-separator.js';
export { UndPopover } from './und-popover.js';
export { UndToast } from './und-toast.js';
export { UndToaster } from './und-toaster.js';
export { UndTooltip } from './und-tooltip.js';
export { UndVisuallyHidden } from './und-visually-hidden.js';

/** Tag names of every UND UI element. */
export const undTagNames = ['und-button', 'und-dialog', 'und-drawer', 'und-menu', 'und-menu-group', 'und-menu-item', 'und-menu-separator', 'und-popover', 'und-toast', 'und-toaster', 'und-tooltip', 'und-visually-hidden'] as const;

/**
 * For `compilerOptions.isCustomElement` (Vite: `vue({ template: { compilerOptions } })`)
 * when you use the raw `<und-*>` tags in templates.
 */
export const isUndCustomElement = (tag: string): boolean => tag.startsWith('und-');

/** Registers every wrapper globally: `app.use(UndUi)`. */
export const UndUi: Plugin = {
  install(app: App) {
    app.component('UndButton', UndButton);
    app.component('UndDialog', UndDialog);
    app.component('UndDrawer', UndDrawer);
    app.component('UndMenu', UndMenu);
    app.component('UndMenuGroup', UndMenuGroup);
    app.component('UndMenuItem', UndMenuItem);
    app.component('UndMenuSeparator', UndMenuSeparator);
    app.component('UndPopover', UndPopover);
    app.component('UndToast', UndToast);
    app.component('UndToaster', UndToaster);
    app.component('UndTooltip', UndTooltip);
    app.component('UndVisuallyHidden', UndVisuallyHidden);
  },
};

declare module 'vue' {
  export interface GlobalComponents {
    UndButton: typeof UndButton;
    UndDialog: typeof UndDialog;
    UndDrawer: typeof UndDrawer;
    UndMenu: typeof UndMenu;
    UndMenuGroup: typeof UndMenuGroup;
    UndMenuItem: typeof UndMenuItem;
    UndMenuSeparator: typeof UndMenuSeparator;
    UndPopover: typeof UndPopover;
    UndToast: typeof UndToast;
    UndToaster: typeof UndToaster;
    UndTooltip: typeof UndTooltip;
    UndVisuallyHidden: typeof UndVisuallyHidden;
  }
}
