// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import type { App, Plugin } from 'vue';
import { UndAccordion } from './und-accordion.js';
import { UndAlert } from './und-alert.js';
import { UndAvatar } from './und-avatar.js';
import { UndAvatarGroup } from './und-avatar-group.js';
import { UndBadge } from './und-badge.js';
import { UndBreadcrumb } from './und-breadcrumb.js';
import { UndBreadcrumbItem } from './und-breadcrumb-item.js';
import { UndButton } from './und-button.js';
import { UndCard } from './und-card.js';
import { UndCombobox } from './und-combobox.js';
import { UndDialog } from './und-dialog.js';
import { UndDivider } from './und-divider.js';
import { UndDrawer } from './und-drawer.js';
import { UndIconButton } from './und-icon-button.js';
import { UndLink } from './und-link.js';
import { UndMenu } from './und-menu.js';
import { UndMenuGroup } from './und-menu-group.js';
import { UndMenuItem } from './und-menu-item.js';
import { UndMenuSeparator } from './und-menu-separator.js';
import { UndPagination } from './und-pagination.js';
import { UndPopover } from './und-popover.js';
import { UndProgress } from './und-progress.js';
import { UndSelect } from './und-select.js';
import { UndSkeleton } from './und-skeleton.js';
import { UndSpinner } from './und-spinner.js';
import { UndTab } from './und-tab.js';
import { UndTabPanel } from './und-tab-panel.js';
import { UndTable } from './und-table.js';
import { UndTabs } from './und-tabs.js';
import { UndToast } from './und-toast.js';
import { UndToaster } from './und-toaster.js';
import { UndTooltip } from './und-tooltip.js';
import { UndVisuallyHidden } from './und-visually-hidden.js';

export { UndAccordion } from './und-accordion.js';
export { UndAlert } from './und-alert.js';
export { UndAvatar } from './und-avatar.js';
export { UndAvatarGroup } from './und-avatar-group.js';
export { UndBadge } from './und-badge.js';
export { UndBreadcrumb } from './und-breadcrumb.js';
export { UndBreadcrumbItem } from './und-breadcrumb-item.js';
export { UndButton } from './und-button.js';
export { UndCard } from './und-card.js';
export { UndCombobox } from './und-combobox.js';
export { UndDialog } from './und-dialog.js';
export { UndDivider } from './und-divider.js';
export { UndDrawer } from './und-drawer.js';
export { UndIconButton } from './und-icon-button.js';
export { UndLink } from './und-link.js';
export { UndMenu } from './und-menu.js';
export { UndMenuGroup } from './und-menu-group.js';
export { UndMenuItem } from './und-menu-item.js';
export { UndMenuSeparator } from './und-menu-separator.js';
export { UndPagination } from './und-pagination.js';
export { UndPopover } from './und-popover.js';
export { UndProgress } from './und-progress.js';
export { UndSelect } from './und-select.js';
export { UndSkeleton } from './und-skeleton.js';
export { UndSpinner } from './und-spinner.js';
export { UndTab } from './und-tab.js';
export { UndTabPanel } from './und-tab-panel.js';
export { UndTable } from './und-table.js';
export { UndTabs } from './und-tabs.js';
export { UndToast } from './und-toast.js';
export { UndToaster } from './und-toaster.js';
export { UndTooltip } from './und-tooltip.js';
export { UndVisuallyHidden } from './und-visually-hidden.js';

/** Tag names of every UND UI element. */
export const undTagNames = ['und-accordion', 'und-alert', 'und-avatar', 'und-avatar-group', 'und-badge', 'und-breadcrumb', 'und-breadcrumb-item', 'und-button', 'und-card', 'und-combobox', 'und-dialog', 'und-divider', 'und-drawer', 'und-icon-button', 'und-link', 'und-menu', 'und-menu-group', 'und-menu-item', 'und-menu-separator', 'und-pagination', 'und-popover', 'und-progress', 'und-select', 'und-skeleton', 'und-spinner', 'und-tab', 'und-tab-panel', 'und-table', 'und-tabs', 'und-toast', 'und-toaster', 'und-tooltip', 'und-visually-hidden'] as const;

/**
 * For `compilerOptions.isCustomElement` (Vite: `vue({ template: { compilerOptions } })`)
 * when you use the raw `<und-*>` tags in templates.
 */
export const isUndCustomElement = (tag: string): boolean => tag.startsWith('und-');

/** Registers every wrapper globally: `app.use(UndUi)`. */
export const UndUi: Plugin = {
  install(app: App) {
    app.component('UndAccordion', UndAccordion);
    app.component('UndAlert', UndAlert);
    app.component('UndAvatar', UndAvatar);
    app.component('UndAvatarGroup', UndAvatarGroup);
    app.component('UndBadge', UndBadge);
    app.component('UndBreadcrumb', UndBreadcrumb);
    app.component('UndBreadcrumbItem', UndBreadcrumbItem);
    app.component('UndButton', UndButton);
    app.component('UndCard', UndCard);
    app.component('UndCombobox', UndCombobox);
    app.component('UndDialog', UndDialog);
    app.component('UndDivider', UndDivider);
    app.component('UndDrawer', UndDrawer);
    app.component('UndIconButton', UndIconButton);
    app.component('UndLink', UndLink);
    app.component('UndMenu', UndMenu);
    app.component('UndMenuGroup', UndMenuGroup);
    app.component('UndMenuItem', UndMenuItem);
    app.component('UndMenuSeparator', UndMenuSeparator);
    app.component('UndPagination', UndPagination);
    app.component('UndPopover', UndPopover);
    app.component('UndProgress', UndProgress);
    app.component('UndSelect', UndSelect);
    app.component('UndSkeleton', UndSkeleton);
    app.component('UndSpinner', UndSpinner);
    app.component('UndTab', UndTab);
    app.component('UndTabPanel', UndTabPanel);
    app.component('UndTable', UndTable);
    app.component('UndTabs', UndTabs);
    app.component('UndToast', UndToast);
    app.component('UndToaster', UndToaster);
    app.component('UndTooltip', UndTooltip);
    app.component('UndVisuallyHidden', UndVisuallyHidden);
  },
};

declare module 'vue' {
  export interface GlobalComponents {
    UndAccordion: typeof UndAccordion;
    UndAlert: typeof UndAlert;
    UndAvatar: typeof UndAvatar;
    UndAvatarGroup: typeof UndAvatarGroup;
    UndBadge: typeof UndBadge;
    UndBreadcrumb: typeof UndBreadcrumb;
    UndBreadcrumbItem: typeof UndBreadcrumbItem;
    UndButton: typeof UndButton;
    UndCard: typeof UndCard;
    UndCombobox: typeof UndCombobox;
    UndDialog: typeof UndDialog;
    UndDivider: typeof UndDivider;
    UndDrawer: typeof UndDrawer;
    UndIconButton: typeof UndIconButton;
    UndLink: typeof UndLink;
    UndMenu: typeof UndMenu;
    UndMenuGroup: typeof UndMenuGroup;
    UndMenuItem: typeof UndMenuItem;
    UndMenuSeparator: typeof UndMenuSeparator;
    UndPagination: typeof UndPagination;
    UndPopover: typeof UndPopover;
    UndProgress: typeof UndProgress;
    UndSelect: typeof UndSelect;
    UndSkeleton: typeof UndSkeleton;
    UndSpinner: typeof UndSpinner;
    UndTab: typeof UndTab;
    UndTabPanel: typeof UndTabPanel;
    UndTable: typeof UndTable;
    UndTabs: typeof UndTabs;
    UndToast: typeof UndToast;
    UndToaster: typeof UndToaster;
    UndTooltip: typeof UndTooltip;
    UndVisuallyHidden: typeof UndVisuallyHidden;
  }
}
