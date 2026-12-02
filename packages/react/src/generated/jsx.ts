// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
// Types for the raw `<und-*>` tags in TSX. The wrappers are still preferred:
// they map `onUndOpenChange` to `und-open-change` and support controlled props.
import type { HTMLAttributes } from 'react';
import type { UndAccordion as UndAccordionElement, UndAlert as UndAlertElement, UndAvatar as UndAvatarElement, UndAvatarGroup as UndAvatarGroupElement, UndBadge as UndBadgeElement, UndBreadcrumb as UndBreadcrumbElement, UndBreadcrumbItem as UndBreadcrumbItemElement, UndButton as UndButtonElement, UndCard as UndCardElement, UndCarousel as UndCarouselElement, UndChatComposer as UndChatComposerElement, UndChatLayout as UndChatLayoutElement, UndChatMessage as UndChatMessageElement, UndCheckbox as UndCheckboxElement, UndCitation as UndCitationElement, UndCollapsible as UndCollapsibleElement, UndCombobox as UndComboboxElement, UndDialog as UndDialogElement, UndDivider as UndDividerElement, UndDrawer as UndDrawerElement, UndFormField as UndFormFieldElement, UndIconButton as UndIconButtonElement, UndLink as UndLinkElement, UndMarkdown as UndMarkdownElement, UndMenu as UndMenuElement, UndMenuGroup as UndMenuGroupElement, UndMenuItem as UndMenuItemElement, UndMenuSeparator as UndMenuSeparatorElement, UndPagination as UndPaginationElement, UndPopover as UndPopoverElement, UndProgress as UndProgressElement, UndRadio as UndRadioElement, UndRadioGroup as UndRadioGroupElement, UndSelect as UndSelectElement, UndSkeleton as UndSkeletonElement, UndSlider as UndSliderElement, UndSpinner as UndSpinnerElement, UndSwitch as UndSwitchElement, UndTab as UndTabElement, UndTabPanel as UndTabPanelElement, UndTable as UndTableElement, UndTabs as UndTabsElement, UndTextField as UndTextFieldElement, UndTextarea as UndTextareaElement, UndTimer as UndTimerElement, UndToast as UndToastElement, UndToaster as UndToasterElement, UndTooltip as UndTooltipElement, UndVisuallyHidden as UndVisuallyHiddenElement } from '@und-ui/core';
import type { UndEvent } from './shared.js';
import type { UndAccordionProps } from './und-accordion.js';
import type { UndAlertProps } from './und-alert.js';
import type { UndAvatarProps } from './und-avatar.js';
import type { UndAvatarGroupProps } from './und-avatar-group.js';
import type { UndBadgeProps } from './und-badge.js';
import type { UndBreadcrumbProps } from './und-breadcrumb.js';
import type { UndBreadcrumbItemProps } from './und-breadcrumb-item.js';
import type { UndButtonProps } from './und-button.js';
import type { UndCardProps } from './und-card.js';
import type { UndCarouselProps } from './und-carousel.js';
import type { UndChatComposerProps } from './und-chat-composer.js';
import type { UndChatLayoutProps } from './und-chat-layout.js';
import type { UndChatMessageProps } from './und-chat-message.js';
import type { UndCheckboxProps } from './und-checkbox.js';
import type { UndCitationProps } from './und-citation.js';
import type { UndCollapsibleProps } from './und-collapsible.js';
import type { UndComboboxProps } from './und-combobox.js';
import type { UndDialogProps } from './und-dialog.js';
import type { UndDividerProps } from './und-divider.js';
import type { UndDrawerProps } from './und-drawer.js';
import type { UndFormFieldProps } from './und-form-field.js';
import type { UndIconButtonProps } from './und-icon-button.js';
import type { UndLinkProps } from './und-link.js';
import type { UndMarkdownProps } from './und-markdown.js';
import type { UndMenuProps } from './und-menu.js';
import type { UndMenuGroupProps } from './und-menu-group.js';
import type { UndMenuItemProps } from './und-menu-item.js';
import type { UndMenuSeparatorProps } from './und-menu-separator.js';
import type { UndPaginationProps } from './und-pagination.js';
import type { UndPopoverProps } from './und-popover.js';
import type { UndProgressProps } from './und-progress.js';
import type { UndRadioProps } from './und-radio.js';
import type { UndRadioGroupProps } from './und-radio-group.js';
import type { UndSelectProps } from './und-select.js';
import type { UndSkeletonProps } from './und-skeleton.js';
import type { UndSliderProps } from './und-slider.js';
import type { UndSpinnerProps } from './und-spinner.js';
import type { UndSwitchProps } from './und-switch.js';
import type { UndTabProps } from './und-tab.js';
import type { UndTabPanelProps } from './und-tab-panel.js';
import type { UndTableProps } from './und-table.js';
import type { UndTabsProps } from './und-tabs.js';
import type { UndTextFieldProps } from './und-text-field.js';
import type { UndTextareaProps } from './und-textarea.js';
import type { UndTimerProps } from './und-timer.js';
import type { UndToastProps } from './und-toast.js';
import type { UndToasterProps } from './und-toaster.js';
import type { UndTooltipProps } from './und-tooltip.js';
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
  'und-card': UndCardProps;
  'und-carousel': Omit<UndCarouselProps, 'onUndSlideChange'> & {
    /** The current slide changed. */
    'onund-slide-change'?: (event: UndEvent<CustomEvent<{ index: number, count: number }>, UndCarouselElement>) => void;
  };
  'und-chat-composer': Omit<UndChatComposerProps, 'onUndSend' | 'onUndStop'> & {
    /** The user sent a message (cancelable). */
    'onund-send'?: (event: UndEvent<CustomEvent<{ value: string }>, UndChatComposerElement>) => void;
    /** The user pressed the stop-generation button. */
    'onund-stop'?: (event: UndEvent<CustomEvent<unknown>, UndChatComposerElement>) => void;
  };
  'und-chat-layout': Omit<UndChatLayoutProps, 'onUndScrollState'> & {
    /** The reader scrolled away from or back to the bottom. */
    'onund-scroll-state'?: (event: UndEvent<CustomEvent<{ pinned: boolean }>, UndChatLayoutElement>) => void;
  };
  'und-chat-message': Omit<UndChatMessageProps, 'onUndMessageStreaming' | 'onUndMessageComplete'> & {
    /** `streaming` changed. */
    'onund-message-streaming'?: (event: UndEvent<CustomEvent<{ streaming: boolean }>, UndChatMessageElement>) => void;
    /** Streaming finished. */
    'onund-message-complete'?: (event: UndEvent<CustomEvent<{ author: string, text: string }>, UndChatMessageElement>) => void;
  };
  'und-checkbox': Omit<UndCheckboxProps, 'onInput' | 'onChange'> &
    Pick<HTMLAttributes<UndCheckboxElement>, 'onInput' | 'onChange'>;
  'und-citation': UndCitationProps;
  'und-collapsible': Omit<UndCollapsibleProps, 'onUndToggle'> & {
    /** The section opened or closed. */
    'onund-toggle'?: (event: UndEvent<CustomEvent<{ open: boolean }>, UndCollapsibleElement>) => void;
  };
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
  'und-form-field': UndFormFieldProps;
  'und-icon-button': Omit<UndIconButtonProps, 'onUndPressedChange'> & {
    /** A toggle button is about to change its pressed state. Cancelable. */
    'onund-pressed-change'?: (event: UndEvent<CustomEvent<{ pressed: boolean }>, UndIconButtonElement>) => void;
  };
  'und-link': UndLinkProps;
  'und-markdown': UndMarkdownProps;
  'und-menu': Omit<UndMenuProps, 'onUndOpenChange' | 'onUndSelect'> & {
    /** The menu opened or closed. */
    'onund-open-change'?: (event: UndEvent<CustomEvent<{ open: boolean }>, UndMenuElement>) => void;
    /** An item was chosen (dispatched on the item, bubbles). Cancelable: `preventDefault()` keeps the menu open. */
    'onund-select'?: (event: UndEvent<CustomEvent<{ value: string; checked: boolean }>, UndMenuElement>) => void;
  };
  'und-menu-group': UndMenuGroupProps;
  'und-menu-item': UndMenuItemProps;
  'und-menu-separator': UndMenuSeparatorProps;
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
  'und-select': Omit<UndSelectProps, 'onInput' | 'onChange' | 'onUndOpenChange'> &
    Pick<HTMLAttributes<UndSelectElement>, 'onInput' | 'onChange'> & {
    /** The custom listbox opened or closed. */
    'onund-open-change'?: (event: UndEvent<CustomEvent<unknown>, UndSelectElement>) => void;
  };
  'und-skeleton': UndSkeletonProps;
  'und-slider': Omit<UndSliderProps, 'onInput' | 'onChange'> &
    Pick<HTMLAttributes<UndSliderElement>, 'onInput' | 'onChange'>;
  'und-spinner': UndSpinnerProps;
  'und-switch': Omit<UndSwitchProps, 'onInput' | 'onChange'> &
    Pick<HTMLAttributes<UndSwitchElement>, 'onInput' | 'onChange'>;
  'und-tab': UndTabProps;
  'und-tab-panel': UndTabPanelProps;
  'und-table': Omit<UndTableProps, 'onUndSort'> & {
    /** A sortable header was activated. Cancel it to sort the data yourself; `aria-sort` and the announcement still update. */
    'onund-sort'?: (event: UndEvent<CustomEvent<unknown>, UndTableElement>) => void;
  };
  'und-tabs': Omit<UndTabsProps, 'onUndChange'> & {
    /** The user selected another tab. */
    'onund-change'?: (event: UndEvent<CustomEvent<unknown>, UndTabsElement>) => void;
  };
  'und-text-field': Omit<UndTextFieldProps, 'onInput' | 'onChange'> &
    Pick<HTMLAttributes<UndTextFieldElement>, 'onInput' | 'onChange'>;
  'und-textarea': Omit<UndTextareaProps, 'onInput' | 'onChange'> &
    Pick<HTMLAttributes<UndTextareaElement>, 'onInput' | 'onChange'>;
  'und-timer': Omit<UndTimerProps, 'onUndTick' | 'onUndComplete'> & {
    /** The displayed second changed. */
    'onund-tick'?: (event: UndEvent<CustomEvent<unknown>, UndTimerElement>) => void;
    /** A countdown reached zero. */
    'onund-complete'?: (event: UndEvent<CustomEvent<unknown>, UndTimerElement>) => void;
  };
  'und-toast': Omit<UndToastProps, 'onUndDismiss'> & {
    /** The toast is closing (`timeout`, `close-button`, `escape`, `swipe` or `programmatic`). It is removed after its exit animation. */
    'onund-dismiss'?: (event: UndEvent<CustomEvent<{ reason: string }>, UndToastElement>) => void;
  };
  'und-toaster': UndToasterProps;
  'und-tooltip': Omit<UndTooltipProps, 'onUndOpenChange'> & {
    /** The tooltip was shown or hidden. */
    'onund-open-change'?: (event: UndEvent<CustomEvent<{ open: boolean; reason: string }>, UndTooltipElement>) => void;
  };
  'und-visually-hidden': UndVisuallyHiddenProps;
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements extends UndIntrinsicElements {}
  }
}
