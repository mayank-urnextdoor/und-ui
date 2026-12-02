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
import { UndCalendar } from './und-calendar.js';
import { UndCard } from './und-card.js';
import { UndCheckbox } from './und-checkbox.js';
import { UndCombobox } from './und-combobox.js';
import { UndDateInput } from './und-date-input.js';
import { UndDateRangeInput } from './und-date-range-input.js';
import { UndDateTimeInput } from './und-date-time-input.js';
import { UndDialog } from './und-dialog.js';
import { UndDivider } from './und-divider.js';
import { UndDrawer } from './und-drawer.js';
import { UndFormField } from './und-form-field.js';
import { UndIconButton } from './und-icon-button.js';
import { UndLink } from './und-link.js';
import { UndMenu } from './und-menu.js';
import { UndMenuGroup } from './und-menu-group.js';
import { UndMenuItem } from './und-menu-item.js';
import { UndMenuSeparator } from './und-menu-separator.js';
import { UndPagination } from './und-pagination.js';
import { UndPopover } from './und-popover.js';
import { UndProgress } from './und-progress.js';
import { UndRadio } from './und-radio.js';
import { UndRadioGroup } from './und-radio-group.js';
import { UndSelect } from './und-select.js';
import { UndSkeleton } from './und-skeleton.js';
import { UndSlider } from './und-slider.js';
import { UndSpinner } from './und-spinner.js';
import { UndSwitch } from './und-switch.js';
import { UndTab } from './und-tab.js';
import { UndTabPanel } from './und-tab-panel.js';
import { UndTable } from './und-table.js';
import { UndTabs } from './und-tabs.js';
import { UndTextField } from './und-text-field.js';
import { UndTextarea } from './und-textarea.js';
import { UndTimeInput } from './und-time-input.js';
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
export { UndCalendar } from './und-calendar.js';
export { UndCard } from './und-card.js';
export { UndCheckbox } from './und-checkbox.js';
export { UndCombobox } from './und-combobox.js';
export { UndDateInput } from './und-date-input.js';
export { UndDateRangeInput } from './und-date-range-input.js';
export { UndDateTimeInput } from './und-date-time-input.js';
export { UndDialog } from './und-dialog.js';
export { UndDivider } from './und-divider.js';
export { UndDrawer } from './und-drawer.js';
export { UndFormField } from './und-form-field.js';
export { UndIconButton } from './und-icon-button.js';
export { UndLink } from './und-link.js';
export { UndMenu } from './und-menu.js';
export { UndMenuGroup } from './und-menu-group.js';
export { UndMenuItem } from './und-menu-item.js';
export { UndMenuSeparator } from './und-menu-separator.js';
export { UndPagination } from './und-pagination.js';
export { UndPopover } from './und-popover.js';
export { UndProgress } from './und-progress.js';
export { UndRadio } from './und-radio.js';
export { UndRadioGroup } from './und-radio-group.js';
export { UndSelect } from './und-select.js';
export { UndSkeleton } from './und-skeleton.js';
export { UndSlider } from './und-slider.js';
export { UndSpinner } from './und-spinner.js';
export { UndSwitch } from './und-switch.js';
export { UndTab } from './und-tab.js';
export { UndTabPanel } from './und-tab-panel.js';
export { UndTable } from './und-table.js';
export { UndTabs } from './und-tabs.js';
export { UndTextField } from './und-text-field.js';
export { UndTextarea } from './und-textarea.js';
export { UndTimeInput } from './und-time-input.js';
export { UndToast } from './und-toast.js';
export { UndToaster } from './und-toaster.js';
export { UndTooltip } from './und-tooltip.js';
export { UndVisuallyHidden } from './und-visually-hidden.js';

/** Tag names of every UND UI element. */
export const undTagNames = ['und-accordion', 'und-alert', 'und-avatar', 'und-avatar-group', 'und-badge', 'und-breadcrumb', 'und-breadcrumb-item', 'und-button', 'und-calendar', 'und-card', 'und-checkbox', 'und-combobox', 'und-date-input', 'und-date-range-input', 'und-date-time-input', 'und-dialog', 'und-divider', 'und-drawer', 'und-form-field', 'und-icon-button', 'und-link', 'und-menu', 'und-menu-group', 'und-menu-item', 'und-menu-separator', 'und-pagination', 'und-popover', 'und-progress', 'und-radio', 'und-radio-group', 'und-select', 'und-skeleton', 'und-slider', 'und-spinner', 'und-switch', 'und-tab', 'und-tab-panel', 'und-table', 'und-tabs', 'und-text-field', 'und-textarea', 'und-time-input', 'und-toast', 'und-toaster', 'und-tooltip', 'und-visually-hidden'] as const;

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
    app.component('UndCalendar', UndCalendar);
    app.component('UndCard', UndCard);
    app.component('UndCheckbox', UndCheckbox);
    app.component('UndCombobox', UndCombobox);
    app.component('UndDateInput', UndDateInput);
    app.component('UndDateRangeInput', UndDateRangeInput);
    app.component('UndDateTimeInput', UndDateTimeInput);
    app.component('UndDialog', UndDialog);
    app.component('UndDivider', UndDivider);
    app.component('UndDrawer', UndDrawer);
    app.component('UndFormField', UndFormField);
    app.component('UndIconButton', UndIconButton);
    app.component('UndLink', UndLink);
    app.component('UndMenu', UndMenu);
    app.component('UndMenuGroup', UndMenuGroup);
    app.component('UndMenuItem', UndMenuItem);
    app.component('UndMenuSeparator', UndMenuSeparator);
    app.component('UndPagination', UndPagination);
    app.component('UndPopover', UndPopover);
    app.component('UndProgress', UndProgress);
    app.component('UndRadio', UndRadio);
    app.component('UndRadioGroup', UndRadioGroup);
    app.component('UndSelect', UndSelect);
    app.component('UndSkeleton', UndSkeleton);
    app.component('UndSlider', UndSlider);
    app.component('UndSpinner', UndSpinner);
    app.component('UndSwitch', UndSwitch);
    app.component('UndTab', UndTab);
    app.component('UndTabPanel', UndTabPanel);
    app.component('UndTable', UndTable);
    app.component('UndTabs', UndTabs);
    app.component('UndTextField', UndTextField);
    app.component('UndTextarea', UndTextarea);
    app.component('UndTimeInput', UndTimeInput);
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
    UndCalendar: typeof UndCalendar;
    UndCard: typeof UndCard;
    UndCheckbox: typeof UndCheckbox;
    UndCombobox: typeof UndCombobox;
    UndDateInput: typeof UndDateInput;
    UndDateRangeInput: typeof UndDateRangeInput;
    UndDateTimeInput: typeof UndDateTimeInput;
    UndDialog: typeof UndDialog;
    UndDivider: typeof UndDivider;
    UndDrawer: typeof UndDrawer;
    UndFormField: typeof UndFormField;
    UndIconButton: typeof UndIconButton;
    UndLink: typeof UndLink;
    UndMenu: typeof UndMenu;
    UndMenuGroup: typeof UndMenuGroup;
    UndMenuItem: typeof UndMenuItem;
    UndMenuSeparator: typeof UndMenuSeparator;
    UndPagination: typeof UndPagination;
    UndPopover: typeof UndPopover;
    UndProgress: typeof UndProgress;
    UndRadio: typeof UndRadio;
    UndRadioGroup: typeof UndRadioGroup;
    UndSelect: typeof UndSelect;
    UndSkeleton: typeof UndSkeleton;
    UndSlider: typeof UndSlider;
    UndSpinner: typeof UndSpinner;
    UndSwitch: typeof UndSwitch;
    UndTab: typeof UndTab;
    UndTabPanel: typeof UndTabPanel;
    UndTable: typeof UndTable;
    UndTabs: typeof UndTabs;
    UndTextField: typeof UndTextField;
    UndTextarea: typeof UndTextarea;
    UndTimeInput: typeof UndTimeInput;
    UndToast: typeof UndToast;
    UndToaster: typeof UndToaster;
    UndTooltip: typeof UndTooltip;
    UndVisuallyHidden: typeof UndVisuallyHidden;
  }
}
