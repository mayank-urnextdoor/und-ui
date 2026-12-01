// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import type { App, Plugin } from 'vue';
import { UndAccordion } from './und-accordion.js';
import { UndAlert } from './und-alert.js';
import { UndBreadcrumb } from './und-breadcrumb.js';
import { UndBreadcrumbItem } from './und-breadcrumb-item.js';
import { UndButton } from './und-button.js';
import { UndCombobox } from './und-combobox.js';
import { UndPagination } from './und-pagination.js';
import { UndSelect } from './und-select.js';
import { UndTab } from './und-tab.js';
import { UndTabPanel } from './und-tab-panel.js';
import { UndTable } from './und-table.js';
import { UndTabs } from './und-tabs.js';
import { UndVisuallyHidden } from './und-visually-hidden.js';

export { UndAccordion } from './und-accordion.js';
export { UndAlert } from './und-alert.js';
export { UndBreadcrumb } from './und-breadcrumb.js';
export { UndBreadcrumbItem } from './und-breadcrumb-item.js';
export { UndButton } from './und-button.js';
export { UndCombobox } from './und-combobox.js';
export { UndPagination } from './und-pagination.js';
export { UndSelect } from './und-select.js';
export { UndTab } from './und-tab.js';
export { UndTabPanel } from './und-tab-panel.js';
export { UndTable } from './und-table.js';
export { UndTabs } from './und-tabs.js';
export { UndVisuallyHidden } from './und-visually-hidden.js';

/** Tag names of every UND UI element. */
export const undTagNames = ['und-accordion', 'und-alert', 'und-breadcrumb', 'und-breadcrumb-item', 'und-button', 'und-combobox', 'und-pagination', 'und-select', 'und-tab', 'und-tab-panel', 'und-table', 'und-tabs', 'und-visually-hidden'] as const;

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
    app.component('UndBreadcrumb', UndBreadcrumb);
    app.component('UndBreadcrumbItem', UndBreadcrumbItem);
    app.component('UndButton', UndButton);
    app.component('UndCombobox', UndCombobox);
    app.component('UndPagination', UndPagination);
    app.component('UndSelect', UndSelect);
    app.component('UndTab', UndTab);
    app.component('UndTabPanel', UndTabPanel);
    app.component('UndTable', UndTable);
    app.component('UndTabs', UndTabs);
    app.component('UndVisuallyHidden', UndVisuallyHidden);
  },
};

declare module 'vue' {
  export interface GlobalComponents {
    UndAccordion: typeof UndAccordion;
    UndAlert: typeof UndAlert;
    UndBreadcrumb: typeof UndBreadcrumb;
    UndBreadcrumbItem: typeof UndBreadcrumbItem;
    UndButton: typeof UndButton;
    UndCombobox: typeof UndCombobox;
    UndPagination: typeof UndPagination;
    UndSelect: typeof UndSelect;
    UndTab: typeof UndTab;
    UndTabPanel: typeof UndTabPanel;
    UndTable: typeof UndTable;
    UndTabs: typeof UndTabs;
    UndVisuallyHidden: typeof UndVisuallyHidden;
  }
}
