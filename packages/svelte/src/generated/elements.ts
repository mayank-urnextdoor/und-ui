// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
// Svelte 5 sets props on custom elements as properties when the element
// defines them, so both camelCase properties and kebab-case attributes are typed.
import type { HTMLAttributes } from 'svelte/elements';
import type { UndAvatar as UndAvatarElement, UndAvatarGroup as UndAvatarGroupElement, UndBadge as UndBadgeElement, UndButton as UndButtonElement, UndCard as UndCardElement, UndDialog as UndDialogElement, UndDivider as UndDividerElement, UndDrawer as UndDrawerElement, UndIconButton as UndIconButtonElement, UndLink as UndLinkElement, UndMenu as UndMenuElement, UndMenuGroup as UndMenuGroupElement, UndMenuItem as UndMenuItemElement, UndMenuSeparator as UndMenuSeparatorElement, UndPopover as UndPopoverElement, UndProgress as UndProgressElement, UndSkeleton as UndSkeletonElement, UndSpinner as UndSpinnerElement, UndToast as UndToastElement, UndToaster as UndToasterElement, UndTooltip as UndTooltipElement, UndVisuallyHidden as UndVisuallyHiddenElement } from '@und-ui/core';

declare module 'svelte/elements' {
  export interface SvelteHTMLElements {
    'und-avatar': Omit<HTMLAttributes<UndAvatarElement>, 'src' | 'name' | 'size' | 'shape' | 'status' | 'statusLabel' | 'status-label' | 'decorative' | 'loading' | 'referrerPolicy' | 'referrerpolicy'> & {
      /** Image URL. Loaded lazily; on error the initials are shown. */
      src?: UndAvatarElement['src'];
      /** Name of the person or entity: the accessible name and the source of the initials. */
      name?: UndAvatarElement['name'];
      /** Size of the avatar. */
      size?: UndAvatarElement['size'];
      /** Corner style. */
      shape?: UndAvatarElement['shape'];
      /** Presence indicator. It is part of the accessible name, not color only. */
      status?: UndAvatarElement['status'];
      /** Spoken text for `status` (defaults to the status value). Localize it. */
      statusLabel?: UndAvatarElement['statusLabel'];
      /** Hides the avatar from assistive technology (it sits next to a visible name). */
      decorative?: UndAvatarElement['decorative'];
      /** Image loading strategy. */
      loading?: UndAvatarElement['loading'];
      /** Referrer policy for the image request. */
      referrerPolicy?: UndAvatarElement['referrerPolicy'];
      'status-label'?: UndAvatarElement['statusLabel'];
      referrerpolicy?: UndAvatarElement['referrerPolicy'];
    };
    'und-avatar-group': Omit<HTMLAttributes<UndAvatarGroupElement>, 'label' | 'max' | 'size' | 'moreLabel' | 'more-label'> & {
      /** Accessible name of the group, such as "Project members". */
      label?: UndAvatarGroupElement['label'];
      /** Maximum number of avatars shown before the "+N" counter. */
      max?: UndAvatarGroupElement['max'];
      /** Size of the "+N" counter; match it to the avatars. */
      size?: UndAvatarGroupElement['size'];
      /** Spoken text of the counter; `{count}` is replaced by the hidden count. */
      moreLabel?: UndAvatarGroupElement['moreLabel'];
      'more-label'?: UndAvatarGroupElement['moreLabel'];
    };
    'und-badge': Omit<HTMLAttributes<UndBadgeElement>, 'tone' | 'variant' | 'size' | 'dot'> & {
      /** Color intent. */
      tone?: UndBadgeElement['tone'];
      /** Visual style. */
      variant?: UndBadgeElement['variant'];
      /** Size of the badge. */
      size?: UndBadgeElement['size'];
      /** Shows a status dot before the text (decorative; the text carries the meaning). */
      dot?: UndBadgeElement['dot'];
    };
    'und-button': Omit<HTMLAttributes<UndButtonElement>, 'variant' | 'tone' | 'size' | 'type' | 'disabled' | 'disabledFocusable' | 'disabled-focusable' | 'loading' | 'loadingLabel' | 'loading-label' | 'label' | 'name' | 'value' | 'fullWidth' | 'full-width' | 'toggle' | 'pressed' | 'href' | 'target' | 'rel' | 'download' | 'command' | 'commandFor' | 'commandfor'> & {
      /** Visual style. */
      variant?: UndButtonElement['variant'];
      /** Color intent. */
      tone?: UndButtonElement['tone'];
      /** Size of the button. */
      size?: UndButtonElement['size'];
      /** Behaviour inside a form, as on a native button. Ignored in link mode. */
      type?: UndButtonElement['type'];
      /** Disables the button. It is removed from the tab order, as natively. */
      disabled?: UndButtonElement['disabled'];
      /** Blocks activation but keeps the button in the tab order (`aria-disabled="true"`), so it can be found and explain why it is unavailable. */
      disabledFocusable?: UndButtonElement['disabledFocusable'];
      /** Shows a spinner, sets `aria-busy` and blocks activation while keeping focus on the button. */
      loading?: UndButtonElement['loading'];
      /** Text announced through a polite live region when `loading` turns on. */
      loadingLabel?: UndButtonElement['loadingLabel'];
      /** Accessible name for icon-only buttons (forwarded as `aria-label` to the inner control). Prefer visible text when you can. */
      label?: UndButtonElement['label'];
      /** Name submitted with the form data when this button submits the form. */
      name?: UndButtonElement['name'];
      /** Value submitted with `name` when this button submits the form. */
      value?: UndButtonElement['value'];
      /** Stretches the button to the inline size of its container. */
      fullWidth?: UndButtonElement['fullWidth'];
      /** Makes it a toggle button: it exposes `aria-pressed` and flips `pressed` on activation, after a cancelable `und-pressed-change`. */
      toggle?: UndButtonElement['toggle'];
      /** Pressed state of a toggle button. Setting it also exposes `aria-pressed`. */
      pressed?: UndButtonElement['pressed'];
      /** Renders a native link (`<a href>`) styled as a button. `javascript:`, `data:` and `vbscript:` URLs are rejected. */
      href?: UndButtonElement['href'];
      /** Link target (link mode). `_blank` adds `rel="noopener noreferrer"`. */
      target?: UndButtonElement['target'];
      /** Link relationship (link mode). */
      rel?: UndButtonElement['rel'];
      /** Downloads the linked resource, optionally under this file name (link mode). */
      download?: UndButtonElement['download'];
      /** Invoker command run on the `commandfor` element: `show-modal`, `close`, `request-close`, `toggle-popover`, `show-popover`, `hide-popover` or a `--custom` command. */
      command?: UndButtonElement['command'];
      /** Id of the element that `command` acts on, looked up in the button's own tree (document or shadow root). */
      commandFor?: UndButtonElement['commandFor'];
      'disabled-focusable'?: boolean;
      'loading-label'?: UndButtonElement['loadingLabel'];
      'full-width'?: boolean;
      commandfor?: UndButtonElement['commandFor'];
      'onund-pressed-change'?: (event: CustomEvent<{ pressed: boolean }>) => void;
    };
    'und-card': Omit<HTMLAttributes<UndCardElement>, 'variant' | 'headingLevel' | 'heading-level' | 'href' | 'target' | 'rel'> & {
      /** Surface style. */
      variant?: UndCardElement['variant'];
      /** Level of the heading (1 to 6), so the card fits the page outline. */
      headingLevel?: UndCardElement['headingLevel'];
      /** Makes the card interactive: the heading becomes a link whose hit area covers the card. `javascript:`, `data:` and `vbscript:` URLs are rejected. */
      href?: UndCardElement['href'];
      /** Link target (with `href`). `_blank` adds `rel="noopener noreferrer"`. */
      target?: UndCardElement['target'];
      /** Link relationship (with `href`). */
      rel?: UndCardElement['rel'];
      'heading-level'?: UndCardElement['headingLevel'];
    };
    'und-dialog': Omit<HTMLAttributes<UndDialogElement>, 'open' | 'modal' | 'variant' | 'size' | 'closedBy' | 'closedby' | 'label' | 'initialFocus' | 'initial-focus' | 'closeLabel' | 'close-label' | 'noCloseButton' | 'no-close-button' | 'returnValue'> & {
      /** Whether the dialog is open. Setting it opens or closes the dialog without firing `und-open-change`. */
      open?: UndDialogElement['open'];
      /** Modal (default): the page behind is inert and scrolling is locked. Set `modal="false"` for a non-modal dialog that leaves the page usable. */
      modal?: UndDialogElement['modal'];
      /** `alert` renders an alert dialog (`role="alertdialog"`) for confirmations: no close button, and the backdrop does not dismiss it. */
      variant?: UndDialogElement['variant'];
      /** Preferred width. */
      size?: UndDialogElement['size'];
      /** Which user actions close the dialog, as on the native attribute: `any` (Escape, backdrop click or outside click), `closerequest` (Escape only) or `none`. Defaults to `any`, or `closerequest` for `variant="alert"`. */
      closedBy?: UndDialogElement['closedBy'];
      /** The title, rendered as the heading that names the dialog. Use the `label` slot for rich content. */
      label?: UndDialogElement['label'];
      /** CSS selector (inside the dialog content) of the element to focus on open. Defaults to an `[autofocus]` element, then the first focusable element. */
      initialFocus?: UndDialogElement['initialFocus'];
      /** Accessible name of the close button. */
      closeLabel?: UndDialogElement['closeLabel'];
      /** Hides the close button. Make sure another way to close remains. */
      noCloseButton?: UndDialogElement['noCloseButton'];
      /** The value passed to `close(value)` or submitted by a `method="dialog"` form. */
      returnValue?: UndDialogElement['returnValue'];
      closedby?: UndDialogElement['closedBy'];
      'initial-focus'?: UndDialogElement['initialFocus'];
      'close-label'?: UndDialogElement['closeLabel'];
      'no-close-button'?: boolean;
      'onund-open-change'?: (event: CustomEvent<{ open: boolean; reason: string }>) => void;
      'onund-after-open'?: (event: CustomEvent<undefined>) => void;
      'onund-after-close'?: (event: CustomEvent<undefined>) => void;
    };
    'und-divider': Omit<HTMLAttributes<UndDividerElement>, 'orientation' | 'decorative'> & {
      /** Direction of the line. */
      orientation?: UndDividerElement['orientation'];
      /** Purely visual: hides the divider from assistive technology. */
      decorative?: UndDividerElement['decorative'];
    };
    'und-drawer': Omit<HTMLAttributes<UndDrawerElement>, 'placement' | 'open' | 'modal' | 'variant' | 'size' | 'closedBy' | 'closedby' | 'label' | 'initialFocus' | 'initial-focus' | 'closeLabel' | 'close-label' | 'noCloseButton' | 'no-close-button' | 'returnValue'> & {
      /** The edge the drawer is attached to. `start` and `end` follow the text direction. */
      placement?: UndDrawerElement['placement'];
      /** Whether the dialog is open. Setting it opens or closes the dialog without firing `und-open-change`. */
      open?: UndDrawerElement['open'];
      /** Modal (default): the page behind is inert and scrolling is locked. Set `modal="false"` for a non-modal dialog that leaves the page usable. */
      modal?: UndDrawerElement['modal'];
      /** `alert` renders an alert dialog (`role="alertdialog"`) for confirmations: no close button, and the backdrop does not dismiss it. */
      variant?: UndDrawerElement['variant'];
      /** Preferred width. */
      size?: UndDrawerElement['size'];
      /** Which user actions close the dialog, as on the native attribute: `any` (Escape, backdrop click or outside click), `closerequest` (Escape only) or `none`. Defaults to `any`, or `closerequest` for `variant="alert"`. */
      closedBy?: UndDrawerElement['closedBy'];
      /** The title, rendered as the heading that names the dialog. Use the `label` slot for rich content. */
      label?: UndDrawerElement['label'];
      /** CSS selector (inside the dialog content) of the element to focus on open. Defaults to an `[autofocus]` element, then the first focusable element. */
      initialFocus?: UndDrawerElement['initialFocus'];
      /** Accessible name of the close button. */
      closeLabel?: UndDrawerElement['closeLabel'];
      /** Hides the close button. Make sure another way to close remains. */
      noCloseButton?: UndDrawerElement['noCloseButton'];
      /** The value passed to `close(value)` or submitted by a `method="dialog"` form. */
      returnValue?: UndDrawerElement['returnValue'];
      closedby?: UndDrawerElement['closedBy'];
      'initial-focus'?: UndDrawerElement['initialFocus'];
      'close-label'?: UndDrawerElement['closeLabel'];
      'no-close-button'?: boolean;
      'onund-open-change'?: (event: CustomEvent<{ open: boolean; reason: string }>) => void;
      'onund-after-open'?: (event: CustomEvent<undefined>) => void;
      'onund-after-close'?: (event: CustomEvent<undefined>) => void;
    };
    'und-icon-button': Omit<HTMLAttributes<UndIconButtonElement>, 'variant' | 'tone' | 'size' | 'type' | 'disabled' | 'disabledFocusable' | 'disabled-focusable' | 'loading' | 'loadingLabel' | 'loading-label' | 'label' | 'name' | 'value' | 'fullWidth' | 'full-width' | 'toggle' | 'pressed' | 'href' | 'target' | 'rel' | 'download' | 'command' | 'commandFor' | 'commandfor'> & {
      /** Visual style. */
      variant?: UndIconButtonElement['variant'];
      /** Color intent. */
      tone?: UndIconButtonElement['tone'];
      /** Size of the button. */
      size?: UndIconButtonElement['size'];
      /** Behaviour inside a form, as on a native button. Ignored in link mode. */
      type?: UndIconButtonElement['type'];
      /** Disables the button. It is removed from the tab order, as natively. */
      disabled?: UndIconButtonElement['disabled'];
      /** Blocks activation but keeps the button in the tab order (`aria-disabled="true"`), so it can be found and explain why it is unavailable. */
      disabledFocusable?: UndIconButtonElement['disabledFocusable'];
      /** Shows a spinner, sets `aria-busy` and blocks activation while keeping focus on the button. */
      loading?: UndIconButtonElement['loading'];
      /** Text announced through a polite live region when `loading` turns on. */
      loadingLabel?: UndIconButtonElement['loadingLabel'];
      /** Accessible name for icon-only buttons (forwarded as `aria-label` to the inner control). Prefer visible text when you can. */
      label?: UndIconButtonElement['label'];
      /** Name submitted with the form data when this button submits the form. */
      name?: UndIconButtonElement['name'];
      /** Value submitted with `name` when this button submits the form. */
      value?: UndIconButtonElement['value'];
      /** Stretches the button to the inline size of its container. */
      fullWidth?: UndIconButtonElement['fullWidth'];
      /** Makes it a toggle button: it exposes `aria-pressed` and flips `pressed` on activation, after a cancelable `und-pressed-change`. */
      toggle?: UndIconButtonElement['toggle'];
      /** Pressed state of a toggle button. Setting it also exposes `aria-pressed`. */
      pressed?: UndIconButtonElement['pressed'];
      /** Renders a native link (`<a href>`) styled as a button. `javascript:`, `data:` and `vbscript:` URLs are rejected. */
      href?: UndIconButtonElement['href'];
      /** Link target (link mode). `_blank` adds `rel="noopener noreferrer"`. */
      target?: UndIconButtonElement['target'];
      /** Link relationship (link mode). */
      rel?: UndIconButtonElement['rel'];
      /** Downloads the linked resource, optionally under this file name (link mode). */
      download?: UndIconButtonElement['download'];
      /** Invoker command run on the `commandfor` element: `show-modal`, `close`, `request-close`, `toggle-popover`, `show-popover`, `hide-popover` or a `--custom` command. */
      command?: UndIconButtonElement['command'];
      /** Id of the element that `command` acts on, looked up in the button's own tree (document or shadow root). */
      commandFor?: UndIconButtonElement['commandFor'];
      'disabled-focusable'?: boolean;
      'loading-label'?: UndIconButtonElement['loadingLabel'];
      'full-width'?: boolean;
      commandfor?: UndIconButtonElement['commandFor'];
      'onund-pressed-change'?: (event: CustomEvent<{ pressed: boolean }>) => void;
    };
    'und-link': Omit<HTMLAttributes<UndLinkElement>, 'href' | 'target' | 'rel' | 'download' | 'variant' | 'underline' | 'newTabLabel' | 'new-tab-label'> & {
      /** Destination URL. `javascript:`, `data:` and `vbscript:` URLs are rejected. */
      href?: UndLinkElement['href'];
      /** Browsing context. `_blank` adds `rel="noopener noreferrer"`, an icon and a "(opens in new tab)" note for assistive technology. */
      target?: UndLinkElement['target'];
      /** Link relationship tokens. */
      rel?: UndLinkElement['rel'];
      /** Downloads the resource, optionally under this file name. */
      download?: UndLinkElement['download'];
      /** `inline` sits in running text and is always underlined; `standalone` is a link on its own line (underline on hover); `subtle` takes the surrounding text color. */
      variant?: UndLinkElement['variant'];
      /** Overrides the variant's underline. Inline links in body text should stay underlined (WCAG 1.4.1). */
      underline?: UndLinkElement['underline'];
      /** Text appended for assistive technology when `target="_blank"`. Localize it. */
      newTabLabel?: UndLinkElement['newTabLabel'];
      'new-tab-label'?: UndLinkElement['newTabLabel'];
    };
    'und-menu': Omit<HTMLAttributes<UndMenuElement>, 'open' | 'placement' | 'label'> & {
      /** Whether the menu is open. */
      open?: UndMenuElement['open'];
      /** Preferred position relative to the trigger; flips when there is no room. Submenus always open beside their item. */
      placement?: UndMenuElement['placement'];
      /** Accessible name of the menu. Defaults to the trigger's name. */
      label?: UndMenuElement['label'];
      'onund-open-change'?: (event: CustomEvent<{ open: boolean }>) => void;
      'onund-select'?: (event: CustomEvent<{ value: string; checked: boolean }>) => void;
    };
    'und-menu-group': Omit<HTMLAttributes<UndMenuGroupElement>, 'label'> & {
      /** The group label, shown above the items and used as the group's name. */
      label?: UndMenuGroupElement['label'];
    };
    'und-menu-item': Omit<HTMLAttributes<UndMenuItemElement>, 'type' | 'value' | 'checked' | 'disabled' | 'name' | 'keepOpen' | 'keep-open'> & {
      /** `normal` runs a command; `checkbox` toggles; `radio` picks one of the items that share a `name` (or an `und-menu-group`). */
      type?: UndMenuItemElement['type'];
      /** Value reported by `und-select`. Defaults to the label text. */
      value?: UndMenuItemElement['value'];
      /** Checked state of checkbox and radio items. */
      checked?: UndMenuItemElement['checked'];
      /** Disables the item. Arrow keys skip it. */
      disabled?: UndMenuItemElement['disabled'];
      /** Radio group name (radio items only). */
      name?: UndMenuItemElement['name'];
      /** Keeps the menu open after a normal item is chosen. Checkbox and radio items always keep it open. */
      keepOpen?: UndMenuItemElement['keepOpen'];
      'keep-open'?: boolean;
    };
    'und-menu-separator': Omit<HTMLAttributes<UndMenuSeparatorElement>, never> & {
    };
    'und-popover': Omit<HTMLAttributes<UndPopoverElement>, 'open' | 'placement' | 'offset' | 'htmlFor' | 'for' | 'mode' | 'label'> & {
      /** Whether the popover is open. Mirrors the native popover state. */
      open?: UndPopoverElement['open'];
      /** Preferred side and alignment relative to the trigger. It flips when there is not enough room. `-start`/`-end` follow the text direction. */
      placement?: UndPopoverElement['placement'];
      /** Gap between the trigger and the popover, in pixels. */
      offset?: UndPopoverElement['offset'];
      /** Id of the trigger in the same tree. The trigger becomes a native popover invoker (it toggles the popover and exposes `aria-expanded`). Without it, the first `[popovertarget]` or `[commandfor]` pointing at the popover is used. */
      htmlFor?: UndPopoverElement['htmlFor'];
      /** `auto` (default): light dismiss (Escape, outside click) and one auto popover open at a time. `manual`: only explicit actions open and close it. */
      mode?: UndPopoverElement['mode'];
      /** Accessible name of the popover (it is exposed as a non-modal dialog). */
      label?: UndPopoverElement['label'];
      for?: UndPopoverElement['htmlFor'];
      'onund-open-change'?: (event: CustomEvent<{ open: boolean; reason: string }>) => void;
      'onund-after-open'?: (event: CustomEvent<undefined>) => void;
      'onund-after-close'?: (event: CustomEvent<undefined>) => void;
    };
    'und-progress': Omit<HTMLAttributes<UndProgressElement>, 'value' | 'max' | 'variant' | 'tone' | 'size' | 'label' | 'valueText' | 'value-text'> & {
      /** Current value, from 0 to `max`. Leave it unset for an indeterminate indicator. */
      value?: UndProgressElement['value'];
      /** Value at completion. */
      max?: UndProgressElement['max'];
      /** A horizontal bar or a ring. */
      variant?: UndProgressElement['variant'];
      /** Color intent of the indicator. */
      tone?: UndProgressElement['tone'];
      /** Thickness (linear) or diameter (circular). */
      size?: UndProgressElement['size'];
      /** Accessible name, such as "Uploading photo". Required. */
      label?: UndProgressElement['label'];
      /** Overrides the spoken value, such as "3 of 10 files". */
      valueText?: UndProgressElement['valueText'];
      'value-text'?: UndProgressElement['valueText'];
    };
    'und-skeleton': Omit<HTMLAttributes<UndSkeletonElement>, 'shape' | 'lines'> & {
      /** Placeholder shape. */
      shape?: UndSkeletonElement['shape'];
      /** Number of text lines (`text` shape). The last of several lines is shorter. */
      lines?: UndSkeletonElement['lines'];
    };
    'und-spinner': Omit<HTMLAttributes<UndSpinnerElement>, 'size' | 'label' | 'decorative'> & {
      /** Size of the spinner. */
      size?: UndSpinnerElement['size'];
      /** Accessible name. Localize it. */
      label?: UndSpinnerElement['label'];
      /** Hides the spinner from assistive technology, for places that already expose the busy state (a loading button, an `aria-busy` region). */
      decorative?: UndSpinnerElement['decorative'];
    };
    'und-toast': Omit<HTMLAttributes<UndToastElement>, 'label' | 'tone' | 'duration' | 'priority' | 'dismissible' | 'closeLabel' | 'close-label'> & {
      /** The title. */
      label?: UndToastElement['label'];
      /** Color intent. */
      tone?: UndToastElement['tone'];
      /** Time in ms before the toast dismisses itself; `0` keeps it until closed. Defaults to 5000, or 0 when the toast has an action. */
      duration?: UndToastElement['duration'];
      /** `assertive` interrupts the screen reader; reserve it for errors. */
      priority?: UndToastElement['priority'];
      /** Shows the close button (default). Set `dismissible="false"` to hide it; Escape and swipe still work. */
      dismissible?: UndToastElement['dismissible'];
      /** Accessible name of the close button. */
      closeLabel?: UndToastElement['closeLabel'];
      'close-label'?: UndToastElement['closeLabel'];
      'onund-dismiss'?: (event: CustomEvent<{ reason: string }>) => void;
    };
    'und-toaster': Omit<HTMLAttributes<UndToasterElement>, 'placement' | 'label' | 'hotkey'> & {
      /** Corner or edge of the viewport where toasts appear. */
      placement?: UndToasterElement['placement'];
      /** Accessible name of the region. */
      label?: UndToasterElement['label'];
      /** Key (with optional `Alt+`, `Ctrl+`, `Shift+`, `Meta+`) that moves focus to the newest toast. Set it to an empty string to turn it off. */
      hotkey?: UndToasterElement['hotkey'];
    };
    'und-tooltip': Omit<HTMLAttributes<UndTooltipElement>, 'open' | 'htmlFor' | 'for' | 'placement' | 'offset' | 'openDelay' | 'open-delay' | 'closeDelay' | 'close-delay' | 'disabled'> & {
      /** Whether the tooltip is visible. Set it to show or hide the tooltip from code. */
      open?: UndTooltipElement['open'];
      /** Id of the trigger element, in the same tree as the tooltip. Defaults to the previous sibling element. */
      htmlFor?: UndTooltipElement['htmlFor'];
      /** Preferred side; flips when there is not enough room. */
      placement?: UndTooltipElement['placement'];
      /** Gap between the trigger and the tooltip, in pixels. */
      offset?: UndTooltipElement['offset'];
      /** Hover delay before showing, in ms. Keyboard focus shows it immediately. */
      openDelay?: UndTooltipElement['openDelay'];
      /** Delay before hiding after the pointer leaves, in ms, so the pointer can reach the tooltip. */
      closeDelay?: UndTooltipElement['closeDelay'];
      /** Stops the tooltip from showing. */
      disabled?: UndTooltipElement['disabled'];
      for?: UndTooltipElement['htmlFor'];
      'open-delay'?: UndTooltipElement['openDelay'];
      'close-delay'?: UndTooltipElement['closeDelay'];
      'onund-open-change'?: (event: CustomEvent<{ open: boolean; reason: string }>) => void;
    };
    'und-visually-hidden': Omit<HTMLAttributes<UndVisuallyHiddenElement>, 'focusable'> & {
      /** Show the content while something inside it has focus (skip links). */
      focusable?: UndVisuallyHiddenElement['focusable'];
    };
  }
}

/** Tag names of every UND UI element. */
export const undTagNames = ['und-avatar', 'und-avatar-group', 'und-badge', 'und-button', 'und-card', 'und-dialog', 'und-divider', 'und-drawer', 'und-icon-button', 'und-link', 'und-menu', 'und-menu-group', 'und-menu-item', 'und-menu-separator', 'und-popover', 'und-progress', 'und-skeleton', 'und-spinner', 'und-toast', 'und-toaster', 'und-tooltip', 'und-visually-hidden'] as const;
