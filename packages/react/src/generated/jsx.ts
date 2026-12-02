// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
// Types for the raw `<und-*>` tags in TSX. The wrappers are still preferred:
// they map `onUndOpenChange` to `und-open-change` and support controlled props.
import type { HTMLAttributes } from 'react';
import type { UndAccordion as UndAccordionElement, UndAlert as UndAlertElement, UndAvatar as UndAvatarElement, UndAvatarGroup as UndAvatarGroupElement, UndBadge as UndBadgeElement, UndBreadcrumb as UndBreadcrumbElement, UndBreadcrumbItem as UndBreadcrumbItemElement, UndButton as UndButtonElement, UndButtonGroup as UndButtonGroupElement, UndCard as UndCardElement, UndCheckbox as UndCheckboxElement, UndCheckboxList as UndCheckboxListElement, UndClickableCard as UndClickableCardElement, UndCombobox as UndComboboxElement, UndDialog as UndDialogElement, UndDivider as UndDividerElement, UndDrawer as UndDrawerElement, UndFileInput as UndFileInputElement, UndFormField as UndFormFieldElement, UndIconButton as UndIconButtonElement, UndInputGroup as UndInputGroupElement, UndLink as UndLinkElement, UndMenu as UndMenuElement, UndMenuGroup as UndMenuGroupElement, UndMenuItem as UndMenuItemElement, UndMenuSeparator as UndMenuSeparatorElement, UndMultiSelect as UndMultiSelectElement, UndNumberInput as UndNumberInputElement, UndPagination as UndPaginationElement, UndPopover as UndPopoverElement, UndProgress as UndProgressElement, UndRadio as UndRadioElement, UndRadioGroup as UndRadioGroupElement, UndRadioList as UndRadioListElement, UndSegmentedControl as UndSegmentedControlElement, UndSegmentedControlItem as UndSegmentedControlItemElement, UndSelect as UndSelectElement, UndSelectableCard as UndSelectableCardElement, UndSkeleton as UndSkeletonElement, UndSlider as UndSliderElement, UndSpinner as UndSpinnerElement, UndStep as UndStepElement, UndStepper as UndStepperElement, UndSwitch as UndSwitchElement, UndTab as UndTabElement, UndTabPanel as UndTabPanelElement, UndTable as UndTableElement, UndTabs as UndTabsElement, UndTextField as UndTextFieldElement, UndTextarea as UndTextareaElement, UndToast as UndToastElement, UndToaster as UndToasterElement, UndToggleButtonGroup as UndToggleButtonGroupElement, UndToken as UndTokenElement, UndTokenizer as UndTokenizerElement, UndToolbar as UndToolbarElement, UndTooltip as UndTooltipElement, UndTypeahead as UndTypeaheadElement, UndVisuallyHidden as UndVisuallyHiddenElement } from '@und-ui/core';
import type { UndEvent } from './shared.js';
import type { UndAccordionProps } from './und-accordion.js';
import type { UndAlertProps } from './und-alert.js';
import type { UndAvatarProps } from './und-avatar.js';
import type { UndAvatarGroupProps } from './und-avatar-group.js';
import type { UndBadgeProps } from './und-badge.js';
import type { UndBreadcrumbProps } from './und-breadcrumb.js';
import type { UndBreadcrumbItemProps } from './und-breadcrumb-item.js';
import type { UndButtonProps } from './und-button.js';
import type { UndButtonGroupProps } from './und-button-group.js';
import type { UndCardProps } from './und-card.js';
import type { UndCheckboxProps } from './und-checkbox.js';
import type { UndCheckboxListProps } from './und-checkbox-list.js';
import type { UndClickableCardProps } from './und-clickable-card.js';
import type { UndComboboxProps } from './und-combobox.js';
import type { UndDialogProps } from './und-dialog.js';
import type { UndDividerProps } from './und-divider.js';
import type { UndDrawerProps } from './und-drawer.js';
import type { UndFileInputProps } from './und-file-input.js';
import type { UndFormFieldProps } from './und-form-field.js';
import type { UndIconButtonProps } from './und-icon-button.js';
import type { UndInputGroupProps } from './und-input-group.js';
import type { UndLinkProps } from './und-link.js';
import type { UndMenuProps } from './und-menu.js';
import type { UndMenuGroupProps } from './und-menu-group.js';
import type { UndMenuItemProps } from './und-menu-item.js';
import type { UndMenuSeparatorProps } from './und-menu-separator.js';
import type { UndMultiSelectProps } from './und-multi-select.js';
import type { UndNumberInputProps } from './und-number-input.js';
import type { UndPaginationProps } from './und-pagination.js';
import type { UndPopoverProps } from './und-popover.js';
import type { UndProgressProps } from './und-progress.js';
import type { UndRadioProps } from './und-radio.js';
import type { UndRadioGroupProps } from './und-radio-group.js';
import type { UndRadioListProps } from './und-radio-list.js';
import type { UndSegmentedControlProps } from './und-segmented-control.js';
import type { UndSegmentedControlItemProps } from './und-segmented-control-item.js';
import type { UndSelectProps } from './und-select.js';
import type { UndSelectableCardProps } from './und-selectable-card.js';
import type { UndSkeletonProps } from './und-skeleton.js';
import type { UndSliderProps } from './und-slider.js';
import type { UndSpinnerProps } from './und-spinner.js';
import type { UndStepProps } from './und-step.js';
import type { UndStepperProps } from './und-stepper.js';
import type { UndSwitchProps } from './und-switch.js';
import type { UndTabProps } from './und-tab.js';
import type { UndTabPanelProps } from './und-tab-panel.js';
import type { UndTableProps } from './und-table.js';
import type { UndTabsProps } from './und-tabs.js';
import type { UndTextFieldProps } from './und-text-field.js';
import type { UndTextareaProps } from './und-textarea.js';
import type { UndToastProps } from './und-toast.js';
import type { UndToasterProps } from './und-toaster.js';
import type { UndToggleButtonGroupProps } from './und-toggle-button-group.js';
import type { UndTokenProps } from './und-token.js';
import type { UndTokenizerProps } from './und-tokenizer.js';
import type { UndToolbarProps } from './und-toolbar.js';
import type { UndTooltipProps } from './und-tooltip.js';
import type { UndTypeaheadProps } from './und-typeahead.js';
import type { UndVisuallyHiddenProps } from './und-visually-hidden.js';

/** Props of every raw `<und-*>` tag, merged into `React.JSX.IntrinsicElements`. */
export interface UndIntrinsicElements {
  'und-accordion': UndAccordionProps;
  'und-alert': Omit<UndAlertProps, 'onUndDismiss'> & {
    /** Before the alert hides after the dismiss button is pressed. Cancelable: call `preventDefault()` to keep it visible. */
    'onund-dismiss'?: (event: UndEvent<CustomEvent<unknown>, UndAlertElement>) => void;
  };
  'und-avatar': UndAvatarProps;
  'und-avatar-group': UndAvatarGroupProps;
  'und-badge': UndBadgeProps;
  'und-breadcrumb': UndBreadcrumbProps;
  'und-breadcrumb-item': UndBreadcrumbItemProps;
  'und-button': Omit<UndButtonProps, 'onUndPressedChange'> & {
    /** A toggle button is about to change its pressed state. Cancelable: `preventDefault()` keeps the current state (controlled mode). */
    'onund-pressed-change'?: (event: UndEvent<CustomEvent<{ pressed: boolean }>, UndButtonElement>) => void;
  };
  'und-button-group': UndButtonGroupProps;
  'und-card': UndCardProps;
  'und-checkbox': Omit<UndCheckboxProps, 'onInput' | 'onChange'> &
    Pick<HTMLAttributes<UndCheckboxElement>, 'onInput' | 'onChange'>;
  'und-checkbox-list': Omit<UndCheckboxListProps, 'onChange'> &
    Pick<HTMLAttributes<UndCheckboxListElement>, 'onChange'>;
  'und-clickable-card': UndClickableCardProps;
  'und-combobox': Omit<UndComboboxProps, 'onChange' | 'onInput' | 'onUndSearch' | 'onUndOpenChange'> &
    Pick<HTMLAttributes<UndComboboxElement>, 'onChange' | 'onInput'> & {
    /** The user typed; use it to load options asynchronously. */
    'onund-search'?: (event: UndEvent<CustomEvent<unknown>, UndComboboxElement>) => void;
    /** The listbox opened or closed. */
    'onund-open-change'?: (event: UndEvent<CustomEvent<unknown>, UndComboboxElement>) => void;
  };
  'und-dialog': Omit<UndDialogProps, 'onUndOpenChange' | 'onUndAfterOpen' | 'onUndAfterClose'> & {
    /** The user asked to open or close the dialog (Escape, backdrop, close button, invoker command, `method="dialog"` form). Cancelable: call `preventDefault()` to keep the current state. */
    'onund-open-change'?: (event: UndEvent<CustomEvent<{ open: boolean; reason: string }>, UndDialogElement>) => void;
    /** The dialog opened and its entry animation finished. */
    'onund-after-open'?: (event: UndEvent<CustomEvent<undefined>, UndDialogElement>) => void;
    /** The dialog closed and its exit animation finished. */
    'onund-after-close'?: (event: UndEvent<CustomEvent<undefined>, UndDialogElement>) => void;
  };
  'und-divider': UndDividerProps;
  'und-drawer': Omit<UndDrawerProps, 'onUndOpenChange' | 'onUndAfterOpen' | 'onUndAfterClose'> & {
    /** The user asked to open or close the drawer. Cancelable. */
    'onund-open-change'?: (event: UndEvent<CustomEvent<{ open: boolean; reason: string }>, UndDrawerElement>) => void;
    /** The drawer opened and its entry animation finished. */
    'onund-after-open'?: (event: UndEvent<CustomEvent<undefined>, UndDrawerElement>) => void;
    /** The drawer closed and its exit animation finished. */
    'onund-after-close'?: (event: UndEvent<CustomEvent<undefined>, UndDrawerElement>) => void;
  };
  'und-file-input': Omit<UndFileInputProps, 'onChange' | 'onUndReject'> &
    Pick<HTMLAttributes<UndFileInputElement>, 'onChange'> & {
    /** Some files were left out; the detail names them and why. */
    'onund-reject'?: (event: UndEvent<CustomEvent<unknown>, UndFileInputElement>) => void;
  };
  'und-form-field': UndFormFieldProps;
  'und-icon-button': Omit<UndIconButtonProps, 'onUndPressedChange'> & {
    /** A toggle button is about to change its pressed state. Cancelable. */
    'onund-pressed-change'?: (event: UndEvent<CustomEvent<{ pressed: boolean }>, UndIconButtonElement>) => void;
  };
  'und-input-group': Omit<UndInputGroupProps, 'onInput' | 'onChange'> &
    Pick<HTMLAttributes<UndInputGroupElement>, 'onInput' | 'onChange'>;
  'und-link': UndLinkProps;
  'und-menu': Omit<UndMenuProps, 'onUndOpenChange' | 'onUndSelect'> & {
    /** The menu opened or closed. */
    'onund-open-change'?: (event: UndEvent<CustomEvent<{ open: boolean }>, UndMenuElement>) => void;
    /** An item was chosen (dispatched on the item, bubbles). Cancelable: `preventDefault()` keeps the menu open. */
    'onund-select'?: (event: UndEvent<CustomEvent<{ value: string; checked: boolean }>, UndMenuElement>) => void;
  };
  'und-menu-group': UndMenuGroupProps;
  'und-menu-item': UndMenuItemProps;
  'und-menu-separator': UndMenuSeparatorProps;
  'und-multi-select': Omit<UndMultiSelectProps, 'onInput' | 'onChange' | 'onUndOpenChange'> &
    Pick<HTMLAttributes<UndMultiSelectElement>, 'onInput' | 'onChange'> & {
    /** The listbox opened or closed. */
    'onund-open-change'?: (event: UndEvent<CustomEvent<unknown>, UndMultiSelectElement>) => void;
  };
  'und-number-input': Omit<UndNumberInputProps, 'onInput' | 'onChange' | 'onUndValueChange'> &
    Pick<HTMLAttributes<UndNumberInputElement>, 'onInput' | 'onChange'> & {
    /** The numeric value changed by user input. */
    'onund-value-change'?: (event: UndEvent<CustomEvent<unknown>, UndNumberInputElement>) => void;
  };
  'und-pagination': Omit<UndPaginationProps, 'onUndPageChange'> & {
    /** Before the page changes. Cancelable: call `preventDefault()` to handle navigation yourself. */
    'onund-page-change'?: (event: UndEvent<CustomEvent<unknown>, UndPaginationElement>) => void;
  };
  'und-popover': Omit<UndPopoverProps, 'onUndOpenChange' | 'onUndAfterOpen' | 'onUndAfterClose'> & {
    /** The popover is about to open or close. Cancelable only when opening. */
    'onund-open-change'?: (event: UndEvent<CustomEvent<{ open: boolean; reason: string }>, UndPopoverElement>) => void;
    /** The popover opened and its entry animation finished. */
    'onund-after-open'?: (event: UndEvent<CustomEvent<undefined>, UndPopoverElement>) => void;
    /** The popover closed and its exit animation finished. */
    'onund-after-close'?: (event: UndEvent<CustomEvent<undefined>, UndPopoverElement>) => void;
  };
  'und-progress': UndProgressProps;
  'und-radio': UndRadioProps;
  'und-radio-group': Omit<UndRadioGroupProps, 'onInput' | 'onChange'> &
    Pick<HTMLAttributes<UndRadioGroupElement>, 'onInput' | 'onChange'>;
  'und-radio-list': Omit<UndRadioListProps, 'onInput' | 'onChange'> &
    Pick<HTMLAttributes<UndRadioListElement>, 'onInput' | 'onChange'>;
  'und-segmented-control': Omit<UndSegmentedControlProps, 'onInput' | 'onChange'> &
    Pick<HTMLAttributes<UndSegmentedControlElement>, 'onInput' | 'onChange'>;
  'und-segmented-control-item': UndSegmentedControlItemProps;
  'und-select': Omit<UndSelectProps, 'onInput' | 'onChange' | 'onUndOpenChange'> &
    Pick<HTMLAttributes<UndSelectElement>, 'onInput' | 'onChange'> & {
    /** The custom listbox opened or closed. */
    'onund-open-change'?: (event: UndEvent<CustomEvent<unknown>, UndSelectElement>) => void;
  };
  'und-selectable-card': Omit<UndSelectableCardProps, 'onInput' | 'onChange'> &
    Pick<HTMLAttributes<UndSelectableCardElement>, 'onInput' | 'onChange'>;
  'und-skeleton': UndSkeletonProps;
  'und-slider': Omit<UndSliderProps, 'onInput' | 'onChange'> &
    Pick<HTMLAttributes<UndSliderElement>, 'onInput' | 'onChange'>;
  'und-spinner': UndSpinnerProps;
  'und-step': UndStepProps;
  'und-stepper': Omit<UndStepperProps, 'onUndStepSelect'> & {
    /** The user chose a step. Cancelable: `preventDefault()` keeps `current` where it is. */
    'onund-step-select'?: (event: UndEvent<CustomEvent<unknown>, UndStepperElement>) => void;
  };
  'und-switch': Omit<UndSwitchProps, 'onInput' | 'onChange'> &
    Pick<HTMLAttributes<UndSwitchElement>, 'onInput' | 'onChange'>;
  'und-tab': UndTabProps;
  'und-tab-panel': UndTabPanelProps;
  'und-table': Omit<UndTableProps, 'onUndSort' | 'onUndSelectionChange' | 'onUndColumnResize' | 'onUndExpandChange'> & {
    /** A sortable header was activated. Cancel it to sort the data yourself; `aria-sort` and the announcement still update. */
    'onund-sort'?: (event: UndEvent<CustomEvent<unknown>, UndTableElement>) => void;
    /** The user changed the row selection. */
    'onund-selection-change'?: (event: UndEvent<CustomEvent<unknown>, UndTableElement>) => void;
    /** The user resized a column. */
    'onund-column-resize'?: (event: UndEvent<CustomEvent<unknown>, UndTableElement>) => void;
    /** The user expanded or collapsed a row. */
    'onund-expand-change'?: (event: UndEvent<CustomEvent<unknown>, UndTableElement>) => void;
  };
  'und-tabs': Omit<UndTabsProps, 'onUndChange'> & {
    /** The user selected another tab. */
    'onund-change'?: (event: UndEvent<CustomEvent<unknown>, UndTabsElement>) => void;
  };
  'und-text-field': Omit<UndTextFieldProps, 'onInput' | 'onChange'> &
    Pick<HTMLAttributes<UndTextFieldElement>, 'onInput' | 'onChange'>;
  'und-textarea': Omit<UndTextareaProps, 'onInput' | 'onChange'> &
    Pick<HTMLAttributes<UndTextareaElement>, 'onInput' | 'onChange'>;
  'und-toast': Omit<UndToastProps, 'onUndDismiss'> & {
    /** The toast is closing (`timeout`, `close-button`, `escape`, `swipe` or `programmatic`). It is removed after its exit animation. */
    'onund-dismiss'?: (event: UndEvent<CustomEvent<{ reason: string }>, UndToastElement>) => void;
  };
  'und-toaster': UndToasterProps;
  'und-toggle-button-group': Omit<UndToggleButtonGroupProps, 'onUndChange'> & {
    /** The user changed the selection. */
    'onund-change'?: (event: UndEvent<CustomEvent<unknown>, UndToggleButtonGroupElement>) => void;
  };
  'und-token': Omit<UndTokenProps, 'onUndRemove'> & {
    /** The remove button was activated. */
    'onund-remove'?: (event: UndEvent<CustomEvent<unknown>, UndTokenElement>) => void;
  };
  'und-tokenizer': Omit<UndTokenizerProps, 'onInput' | 'onChange' | 'onUndChange' | 'onUndOpenChange'> &
    Pick<HTMLAttributes<UndTokenizerElement>, 'onInput' | 'onChange'> & {
    /** Tokens were added or removed; the detail says which. (`change` fires as well.) */
    'onund-change'?: (event: UndEvent<CustomEvent<unknown>, UndTokenizerElement>) => void;
    /** The suggestions opened or closed. */
    'onund-open-change'?: (event: UndEvent<CustomEvent<{ open: boolean }>, UndTokenizerElement>) => void;
  };
  'und-toolbar': UndToolbarProps;
  'und-tooltip': Omit<UndTooltipProps, 'onUndOpenChange'> & {
    /** The tooltip was shown or hidden. */
    'onund-open-change'?: (event: UndEvent<CustomEvent<{ open: boolean; reason: string }>, UndTooltipElement>) => void;
  };
  'und-typeahead': Omit<UndTypeaheadProps, 'onUndSearch' | 'onChange' | 'onInput' | 'onUndOpenChange'> &
    Pick<HTMLAttributes<UndTypeaheadElement>, 'onChange' | 'onInput'> & {
    /** The user typed; load options for `detail.query`. `detail.signal` aborts when the search is superseded. */
    'onund-search'?: (event: UndEvent<CustomEvent<unknown>, UndTypeaheadElement>) => void;
    /** The listbox opened or closed. */
    'onund-open-change'?: (event: UndEvent<CustomEvent<unknown>, UndTypeaheadElement>) => void;
  };
  'und-visually-hidden': UndVisuallyHiddenProps;
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements extends UndIntrinsicElements {}
  }
}
