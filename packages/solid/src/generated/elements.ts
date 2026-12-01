// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
// Solid 2: plain keys set attributes, `prop:` keys set properties, and
// `on` + capitalised event name (`onUnd-change`) listens to `und-change`.
import type { JSX } from '@solidjs/web/jsx-runtime';
import type { UndAccordion as UndAccordionElement, UndAlert as UndAlertElement, UndAvatar as UndAvatarElement, UndAvatarGroup as UndAvatarGroupElement, UndBadge as UndBadgeElement, UndBreadcrumb as UndBreadcrumbElement, UndBreadcrumbItem as UndBreadcrumbItemElement, UndButton as UndButtonElement, UndCard as UndCardElement, UndCombobox as UndComboboxElement, UndDialog as UndDialogElement, UndDivider as UndDividerElement, UndDrawer as UndDrawerElement, UndIconButton as UndIconButtonElement, UndLink as UndLinkElement, UndMenu as UndMenuElement, UndMenuGroup as UndMenuGroupElement, UndMenuItem as UndMenuItemElement, UndMenuSeparator as UndMenuSeparatorElement, UndPagination as UndPaginationElement, UndPopover as UndPopoverElement, UndProgress as UndProgressElement, UndSelect as UndSelectElement, UndSkeleton as UndSkeletonElement, UndSpinner as UndSpinnerElement, UndTab as UndTabElement, UndTabPanel as UndTabPanelElement, UndTable as UndTableElement, UndTabs as UndTabsElement, UndToast as UndToastElement, UndToaster as UndToasterElement, UndTooltip as UndTooltipElement, UndVisuallyHidden as UndVisuallyHiddenElement } from '@und-ui/core';

declare module '@solidjs/web/jsx-runtime' {
  namespace JSX {
    interface IntrinsicElements {
      'und-accordion': JSX.HTMLAttributes<UndAccordionElement> & {
        /** `single` keeps at most one item open; `multiple` lets items open independently. */
        type?: UndAccordionElement['type'];
        'prop:type'?: UndAccordionElement['type'];
      };
      'und-alert': JSX.HTMLAttributes<UndAlertElement> & {
        /** Color intent and default icon. */
        tone?: UndAlertElement['tone'];
        'prop:tone'?: UndAlertElement['tone'];
        /** Live region behaviour. `off` (default) for content present on load; `polite` (role `status`) or `assertive` (role `alert`) for messages that appear or change while the user works. */
        live?: UndAlertElement['live'];
        'prop:live'?: UndAlertElement['live'];
        /** Shows a dismiss button. Pressing it fires `und-dismiss` and hides the alert. */
        dismissible?: boolean;
        'prop:dismissible'?: UndAlertElement['dismissible'];
        /** Accessible name of the dismiss button (localise it). */
        'dismiss-label'?: UndAlertElement['dismissLabel'];
        'prop:dismissLabel'?: UndAlertElement['dismissLabel'];
        'onUnd-dismiss'?: (event: CustomEvent<unknown>) => void;
      };
      'und-avatar': JSX.HTMLAttributes<UndAvatarElement> & {
        /** Image URL. Loaded lazily; on error the initials are shown. */
        src?: UndAvatarElement['src'];
        'prop:src'?: UndAvatarElement['src'];
        /** Name of the person or entity: the accessible name and the source of the initials. */
        name?: UndAvatarElement['name'];
        'prop:name'?: UndAvatarElement['name'];
        /** Size of the avatar. */
        size?: UndAvatarElement['size'];
        'prop:size'?: UndAvatarElement['size'];
        /** Corner style. */
        shape?: UndAvatarElement['shape'];
        'prop:shape'?: UndAvatarElement['shape'];
        /** Presence indicator. It is part of the accessible name, not color only. */
        status?: UndAvatarElement['status'];
        'prop:status'?: UndAvatarElement['status'];
        /** Spoken text for `status` (defaults to the status value). Localize it. */
        'status-label'?: UndAvatarElement['statusLabel'];
        'prop:statusLabel'?: UndAvatarElement['statusLabel'];
        /** Hides the avatar from assistive technology (it sits next to a visible name). */
        decorative?: boolean;
        'prop:decorative'?: UndAvatarElement['decorative'];
        /** Image loading strategy. */
        loading?: UndAvatarElement['loading'];
        'prop:loading'?: UndAvatarElement['loading'];
        /** Referrer policy for the image request. */
        referrerpolicy?: UndAvatarElement['referrerPolicy'];
        'prop:referrerPolicy'?: UndAvatarElement['referrerPolicy'];
      };
      'und-avatar-group': JSX.HTMLAttributes<UndAvatarGroupElement> & {
        /** Accessible name of the group, such as "Project members". */
        label?: UndAvatarGroupElement['label'];
        'prop:label'?: UndAvatarGroupElement['label'];
        /** Maximum number of avatars shown before the "+N" counter. */
        max?: UndAvatarGroupElement['max'];
        'prop:max'?: UndAvatarGroupElement['max'];
        /** Size of the "+N" counter; match it to the avatars. */
        size?: UndAvatarGroupElement['size'];
        'prop:size'?: UndAvatarGroupElement['size'];
        /** Spoken text of the counter; `{count}` is replaced by the hidden count. */
        'more-label'?: UndAvatarGroupElement['moreLabel'];
        'prop:moreLabel'?: UndAvatarGroupElement['moreLabel'];
      };
      'und-badge': JSX.HTMLAttributes<UndBadgeElement> & {
        /** Color intent. */
        tone?: UndBadgeElement['tone'];
        'prop:tone'?: UndBadgeElement['tone'];
        /** Visual style. */
        variant?: UndBadgeElement['variant'];
        'prop:variant'?: UndBadgeElement['variant'];
        /** Size of the badge. */
        size?: UndBadgeElement['size'];
        'prop:size'?: UndBadgeElement['size'];
        /** Shows a status dot before the text (decorative; the text carries the meaning). */
        dot?: boolean;
        'prop:dot'?: UndBadgeElement['dot'];
      };
      'und-breadcrumb': JSX.HTMLAttributes<UndBreadcrumbElement> & {
        /** Accessible name of the navigation landmark (localise it). */
        label?: UndBreadcrumbElement['label'];
        'prop:label'?: UndBreadcrumbElement['label'];
      };
      'und-breadcrumb-item': JSX.HTMLAttributes<UndBreadcrumbItemElement> & {
        /** Link target. Without it the item renders as plain text. */
        href?: UndBreadcrumbItemElement['href'];
        'prop:href'?: UndBreadcrumbItemElement['href'];
        /** Marks this item as the current page. By default the last item is current. */
        current?: boolean;
        'prop:current'?: UndBreadcrumbItemElement['current'];
      };
      'und-button': JSX.HTMLAttributes<UndButtonElement> & {
        /** Visual style. */
        variant?: UndButtonElement['variant'];
        'prop:variant'?: UndButtonElement['variant'];
        /** Color intent. */
        tone?: UndButtonElement['tone'];
        'prop:tone'?: UndButtonElement['tone'];
        /** Size of the button. */
        size?: UndButtonElement['size'];
        'prop:size'?: UndButtonElement['size'];
        /** Behaviour inside a form, as on a native button. Ignored in link mode. */
        type?: UndButtonElement['type'];
        'prop:type'?: UndButtonElement['type'];
        /** Disables the button. It is removed from the tab order, as natively. */
        disabled?: boolean;
        'prop:disabled'?: UndButtonElement['disabled'];
        /** Blocks activation but keeps the button in the tab order (`aria-disabled="true"`), so it can be found and explain why it is unavailable. */
        'disabled-focusable'?: boolean;
        'prop:disabledFocusable'?: UndButtonElement['disabledFocusable'];
        /** Shows a spinner, sets `aria-busy` and blocks activation while keeping focus on the button. */
        loading?: boolean;
        'prop:loading'?: UndButtonElement['loading'];
        /** Text announced through a polite live region when `loading` turns on. */
        'loading-label'?: UndButtonElement['loadingLabel'];
        'prop:loadingLabel'?: UndButtonElement['loadingLabel'];
        /** Accessible name for icon-only buttons (forwarded as `aria-label` to the inner control). Prefer visible text when you can. */
        label?: UndButtonElement['label'];
        'prop:label'?: UndButtonElement['label'];
        /** Name submitted with the form data when this button submits the form. */
        name?: UndButtonElement['name'];
        'prop:name'?: UndButtonElement['name'];
        /** Value submitted with `name` when this button submits the form. */
        value?: UndButtonElement['value'];
        'prop:value'?: UndButtonElement['value'];
        /** Stretches the button to the inline size of its container. */
        'full-width'?: boolean;
        'prop:fullWidth'?: UndButtonElement['fullWidth'];
        /** Makes it a toggle button: it exposes `aria-pressed` and flips `pressed` on activation, after a cancelable `und-pressed-change`. */
        toggle?: boolean;
        'prop:toggle'?: UndButtonElement['toggle'];
        /** Pressed state of a toggle button. Setting it also exposes `aria-pressed`. */
        pressed?: boolean;
        'prop:pressed'?: UndButtonElement['pressed'];
        /** Renders a native link (`<a href>`) styled as a button. `javascript:`, `data:` and `vbscript:` URLs are rejected. */
        href?: UndButtonElement['href'];
        'prop:href'?: UndButtonElement['href'];
        /** Link target (link mode). `_blank` adds `rel="noopener noreferrer"`. */
        target?: UndButtonElement['target'];
        'prop:target'?: UndButtonElement['target'];
        /** Link relationship (link mode). */
        rel?: UndButtonElement['rel'];
        'prop:rel'?: UndButtonElement['rel'];
        /** Downloads the linked resource, optionally under this file name (link mode). */
        download?: UndButtonElement['download'];
        'prop:download'?: UndButtonElement['download'];
        /** Invoker command run on the `commandfor` element: `show-modal`, `close`, `request-close`, `toggle-popover`, `show-popover`, `hide-popover` or a `--custom` command. */
        command?: UndButtonElement['command'];
        'prop:command'?: UndButtonElement['command'];
        /** Id of the element that `command` acts on, looked up in the button's own tree (document or shadow root). */
        commandfor?: UndButtonElement['commandFor'];
        'prop:commandFor'?: UndButtonElement['commandFor'];
        'onUnd-pressed-change'?: (event: CustomEvent<{ pressed: boolean }>) => void;
      };
      'und-card': JSX.HTMLAttributes<UndCardElement> & {
        /** Surface style. */
        variant?: UndCardElement['variant'];
        'prop:variant'?: UndCardElement['variant'];
        /** Level of the heading (1 to 6), so the card fits the page outline. */
        'heading-level'?: UndCardElement['headingLevel'];
        'prop:headingLevel'?: UndCardElement['headingLevel'];
        /** Makes the card interactive: the heading becomes a link whose hit area covers the card. `javascript:`, `data:` and `vbscript:` URLs are rejected. */
        href?: UndCardElement['href'];
        'prop:href'?: UndCardElement['href'];
        /** Link target (with `href`). `_blank` adds `rel="noopener noreferrer"`. */
        target?: UndCardElement['target'];
        'prop:target'?: UndCardElement['target'];
        /** Link relationship (with `href`). */
        rel?: UndCardElement['rel'];
        'prop:rel'?: UndCardElement['rel'];
      };
      'und-combobox': JSX.HTMLAttributes<UndComboboxElement> & {
        /** The committed value: the selected option's `value`, or the typed text with `allow-custom-value`. The attribute sets the initial (and reset) value. */
        value?: UndComboboxElement['value'];
        'prop:value'?: UndComboboxElement['value'];
        /** Accessible name when there is no `<label for>` pointing at the element. */
        label?: UndComboboxElement['label'];
        'prop:label'?: UndComboboxElement['label'];
        /** Placeholder text of the input. */
        placeholder?: UndComboboxElement['placeholder'];
        'prop:placeholder'?: UndComboboxElement['placeholder'];
        /** Form field name. */
        name?: UndComboboxElement['name'];
        'prop:name'?: UndComboboxElement['name'];
        /** Size of the control. */
        size?: UndComboboxElement['size'];
        'prop:size'?: UndComboboxElement['size'];
        /** Disables the control. */
        disabled?: boolean;
        'prop:disabled'?: UndComboboxElement['disabled'];
        /** Requires a non-empty value. */
        required?: boolean;
        'prop:required'?: UndComboboxElement['required'];
        /** Whether the listbox is open. */
        open?: boolean;
        'prop:open'?: UndComboboxElement['open'];
        /** How typed text filters the options. `none` shows every option, for filtering on the server through `und-search`. */
        filter?: UndComboboxElement['filter'];
        'prop:filter'?: UndComboboxElement['filter'];
        /** Accept free text as the value instead of only listed options. */
        'allow-custom-value'?: boolean;
        'prop:allowCustomValue'?: UndComboboxElement['allowCustomValue'];
        /** Shows a loading state in the popup (sets `aria-busy` on the listbox). */
        loading?: boolean;
        'prop:loading'?: UndComboboxElement['loading'];
        /** Delay in ms before `und-search` fires after typing (0 fires at once). */
        debounce?: UndComboboxElement['debounce'];
        'prop:debounce'?: UndComboboxElement['debounce'];
        /** Text shown (and announced) when no option matches. */
        'no-results-text'?: UndComboboxElement['noResultsText'];
        'prop:noResultsText'?: UndComboboxElement['noResultsText'];
        /** Text shown while `loading`. */
        'loading-text'?: UndComboboxElement['loadingText'];
        'prop:loadingText'?: UndComboboxElement['loadingText'];
        /** Options as data. When set, light-DOM options are ignored. */
        options?: UndComboboxElement['options'];
        'prop:options'?: UndComboboxElement['options'];
        /** The text currently in the input. */
        inputValue?: UndComboboxElement['inputValue'];
        'prop:inputValue'?: UndComboboxElement['inputValue'];
        /** Builds the polite announcement for the number of visible options. Override it to localise. */
        resultsMessage?: UndComboboxElement['resultsMessage'];
        'prop:resultsMessage'?: UndComboboxElement['resultsMessage'];
        'onChange'?: (event: Event) => void;
        'onInput'?: (event: Event) => void;
        'onUnd-search'?: (event: CustomEvent<unknown>) => void;
        'onUnd-open-change'?: (event: CustomEvent<unknown>) => void;
      };
      'und-dialog': JSX.HTMLAttributes<UndDialogElement> & {
        /** Whether the dialog is open. Setting it opens or closes the dialog without firing `und-open-change`. */
        open?: boolean;
        'prop:open'?: UndDialogElement['open'];
        /** Modal (default): the page behind is inert and scrolling is locked. Set `modal="false"` for a non-modal dialog that leaves the page usable. */
        modal?: boolean;
        'prop:modal'?: UndDialogElement['modal'];
        /** `alert` renders an alert dialog (`role="alertdialog"`) for confirmations: no close button, and the backdrop does not dismiss it. */
        variant?: UndDialogElement['variant'];
        'prop:variant'?: UndDialogElement['variant'];
        /** Preferred width. */
        size?: UndDialogElement['size'];
        'prop:size'?: UndDialogElement['size'];
        /** Which user actions close the dialog, as on the native attribute: `any` (Escape, backdrop click or outside click), `closerequest` (Escape only) or `none`. Defaults to `any`, or `closerequest` for `variant="alert"`. */
        closedby?: UndDialogElement['closedBy'];
        'prop:closedBy'?: UndDialogElement['closedBy'];
        /** The title, rendered as the heading that names the dialog. Use the `label` slot for rich content. */
        label?: UndDialogElement['label'];
        'prop:label'?: UndDialogElement['label'];
        /** CSS selector (inside the dialog content) of the element to focus on open. Defaults to an `[autofocus]` element, then the first focusable element. */
        'initial-focus'?: UndDialogElement['initialFocus'];
        'prop:initialFocus'?: UndDialogElement['initialFocus'];
        /** Accessible name of the close button. */
        'close-label'?: UndDialogElement['closeLabel'];
        'prop:closeLabel'?: UndDialogElement['closeLabel'];
        /** Hides the close button. Make sure another way to close remains. */
        'no-close-button'?: boolean;
        'prop:noCloseButton'?: UndDialogElement['noCloseButton'];
        /** The value passed to `close(value)` or submitted by a `method="dialog"` form. */
        returnValue?: UndDialogElement['returnValue'];
        'prop:returnValue'?: UndDialogElement['returnValue'];
        'onUnd-open-change'?: (event: CustomEvent<{ open: boolean; reason: string }>) => void;
        'onUnd-after-open'?: (event: CustomEvent<undefined>) => void;
        'onUnd-after-close'?: (event: CustomEvent<undefined>) => void;
      };
      'und-divider': JSX.HTMLAttributes<UndDividerElement> & {
        /** Direction of the line. */
        orientation?: UndDividerElement['orientation'];
        'prop:orientation'?: UndDividerElement['orientation'];
        /** Purely visual: hides the divider from assistive technology. */
        decorative?: boolean;
        'prop:decorative'?: UndDividerElement['decorative'];
      };
      'und-drawer': JSX.HTMLAttributes<UndDrawerElement> & {
        /** The edge the drawer is attached to. `start` and `end` follow the text direction. */
        placement?: UndDrawerElement['placement'];
        'prop:placement'?: UndDrawerElement['placement'];
        /** Whether the dialog is open. Setting it opens or closes the dialog without firing `und-open-change`. */
        open?: boolean;
        'prop:open'?: UndDrawerElement['open'];
        /** Modal (default): the page behind is inert and scrolling is locked. Set `modal="false"` for a non-modal dialog that leaves the page usable. */
        modal?: boolean;
        'prop:modal'?: UndDrawerElement['modal'];
        /** `alert` renders an alert dialog (`role="alertdialog"`) for confirmations: no close button, and the backdrop does not dismiss it. */
        variant?: UndDrawerElement['variant'];
        'prop:variant'?: UndDrawerElement['variant'];
        /** Preferred width. */
        size?: UndDrawerElement['size'];
        'prop:size'?: UndDrawerElement['size'];
        /** Which user actions close the dialog, as on the native attribute: `any` (Escape, backdrop click or outside click), `closerequest` (Escape only) or `none`. Defaults to `any`, or `closerequest` for `variant="alert"`. */
        closedby?: UndDrawerElement['closedBy'];
        'prop:closedBy'?: UndDrawerElement['closedBy'];
        /** The title, rendered as the heading that names the dialog. Use the `label` slot for rich content. */
        label?: UndDrawerElement['label'];
        'prop:label'?: UndDrawerElement['label'];
        /** CSS selector (inside the dialog content) of the element to focus on open. Defaults to an `[autofocus]` element, then the first focusable element. */
        'initial-focus'?: UndDrawerElement['initialFocus'];
        'prop:initialFocus'?: UndDrawerElement['initialFocus'];
        /** Accessible name of the close button. */
        'close-label'?: UndDrawerElement['closeLabel'];
        'prop:closeLabel'?: UndDrawerElement['closeLabel'];
        /** Hides the close button. Make sure another way to close remains. */
        'no-close-button'?: boolean;
        'prop:noCloseButton'?: UndDrawerElement['noCloseButton'];
        /** The value passed to `close(value)` or submitted by a `method="dialog"` form. */
        returnValue?: UndDrawerElement['returnValue'];
        'prop:returnValue'?: UndDrawerElement['returnValue'];
        'onUnd-open-change'?: (event: CustomEvent<{ open: boolean; reason: string }>) => void;
        'onUnd-after-open'?: (event: CustomEvent<undefined>) => void;
        'onUnd-after-close'?: (event: CustomEvent<undefined>) => void;
      };
      'und-icon-button': JSX.HTMLAttributes<UndIconButtonElement> & {
        /** Visual style. */
        variant?: UndIconButtonElement['variant'];
        'prop:variant'?: UndIconButtonElement['variant'];
        /** Color intent. */
        tone?: UndIconButtonElement['tone'];
        'prop:tone'?: UndIconButtonElement['tone'];
        /** Size of the button. */
        size?: UndIconButtonElement['size'];
        'prop:size'?: UndIconButtonElement['size'];
        /** Behaviour inside a form, as on a native button. Ignored in link mode. */
        type?: UndIconButtonElement['type'];
        'prop:type'?: UndIconButtonElement['type'];
        /** Disables the button. It is removed from the tab order, as natively. */
        disabled?: boolean;
        'prop:disabled'?: UndIconButtonElement['disabled'];
        /** Blocks activation but keeps the button in the tab order (`aria-disabled="true"`), so it can be found and explain why it is unavailable. */
        'disabled-focusable'?: boolean;
        'prop:disabledFocusable'?: UndIconButtonElement['disabledFocusable'];
        /** Shows a spinner, sets `aria-busy` and blocks activation while keeping focus on the button. */
        loading?: boolean;
        'prop:loading'?: UndIconButtonElement['loading'];
        /** Text announced through a polite live region when `loading` turns on. */
        'loading-label'?: UndIconButtonElement['loadingLabel'];
        'prop:loadingLabel'?: UndIconButtonElement['loadingLabel'];
        /** Accessible name for icon-only buttons (forwarded as `aria-label` to the inner control). Prefer visible text when you can. */
        label?: UndIconButtonElement['label'];
        'prop:label'?: UndIconButtonElement['label'];
        /** Name submitted with the form data when this button submits the form. */
        name?: UndIconButtonElement['name'];
        'prop:name'?: UndIconButtonElement['name'];
        /** Value submitted with `name` when this button submits the form. */
        value?: UndIconButtonElement['value'];
        'prop:value'?: UndIconButtonElement['value'];
        /** Stretches the button to the inline size of its container. */
        'full-width'?: boolean;
        'prop:fullWidth'?: UndIconButtonElement['fullWidth'];
        /** Makes it a toggle button: it exposes `aria-pressed` and flips `pressed` on activation, after a cancelable `und-pressed-change`. */
        toggle?: boolean;
        'prop:toggle'?: UndIconButtonElement['toggle'];
        /** Pressed state of a toggle button. Setting it also exposes `aria-pressed`. */
        pressed?: boolean;
        'prop:pressed'?: UndIconButtonElement['pressed'];
        /** Renders a native link (`<a href>`) styled as a button. `javascript:`, `data:` and `vbscript:` URLs are rejected. */
        href?: UndIconButtonElement['href'];
        'prop:href'?: UndIconButtonElement['href'];
        /** Link target (link mode). `_blank` adds `rel="noopener noreferrer"`. */
        target?: UndIconButtonElement['target'];
        'prop:target'?: UndIconButtonElement['target'];
        /** Link relationship (link mode). */
        rel?: UndIconButtonElement['rel'];
        'prop:rel'?: UndIconButtonElement['rel'];
        /** Downloads the linked resource, optionally under this file name (link mode). */
        download?: UndIconButtonElement['download'];
        'prop:download'?: UndIconButtonElement['download'];
        /** Invoker command run on the `commandfor` element: `show-modal`, `close`, `request-close`, `toggle-popover`, `show-popover`, `hide-popover` or a `--custom` command. */
        command?: UndIconButtonElement['command'];
        'prop:command'?: UndIconButtonElement['command'];
        /** Id of the element that `command` acts on, looked up in the button's own tree (document or shadow root). */
        commandfor?: UndIconButtonElement['commandFor'];
        'prop:commandFor'?: UndIconButtonElement['commandFor'];
        'onUnd-pressed-change'?: (event: CustomEvent<{ pressed: boolean }>) => void;
      };
      'und-link': JSX.HTMLAttributes<UndLinkElement> & {
        /** Destination URL. `javascript:`, `data:` and `vbscript:` URLs are rejected. */
        href?: UndLinkElement['href'];
        'prop:href'?: UndLinkElement['href'];
        /** Browsing context. `_blank` adds `rel="noopener noreferrer"`, an icon and a "(opens in new tab)" note for assistive technology. */
        target?: UndLinkElement['target'];
        'prop:target'?: UndLinkElement['target'];
        /** Link relationship tokens. */
        rel?: UndLinkElement['rel'];
        'prop:rel'?: UndLinkElement['rel'];
        /** Downloads the resource, optionally under this file name. */
        download?: UndLinkElement['download'];
        'prop:download'?: UndLinkElement['download'];
        /** `inline` sits in running text and is always underlined; `standalone` is a link on its own line (underline on hover); `subtle` takes the surrounding text color. */
        variant?: UndLinkElement['variant'];
        'prop:variant'?: UndLinkElement['variant'];
        /** Overrides the variant's underline. Inline links in body text should stay underlined (WCAG 1.4.1). */
        underline?: UndLinkElement['underline'];
        'prop:underline'?: UndLinkElement['underline'];
        /** Text appended for assistive technology when `target="_blank"`. Localize it. */
        'new-tab-label'?: UndLinkElement['newTabLabel'];
        'prop:newTabLabel'?: UndLinkElement['newTabLabel'];
      };
      'und-menu': JSX.HTMLAttributes<UndMenuElement> & {
        /** Whether the menu is open. */
        open?: boolean;
        'prop:open'?: UndMenuElement['open'];
        /** Preferred position relative to the trigger; flips when there is no room. Submenus always open beside their item. */
        placement?: UndMenuElement['placement'];
        'prop:placement'?: UndMenuElement['placement'];
        /** Accessible name of the menu. Defaults to the trigger's name. */
        label?: UndMenuElement['label'];
        'prop:label'?: UndMenuElement['label'];
        'onUnd-open-change'?: (event: CustomEvent<{ open: boolean }>) => void;
        'onUnd-select'?: (event: CustomEvent<{ value: string; checked: boolean }>) => void;
      };
      'und-menu-group': JSX.HTMLAttributes<UndMenuGroupElement> & {
        /** The group label, shown above the items and used as the group's name. */
        label?: UndMenuGroupElement['label'];
        'prop:label'?: UndMenuGroupElement['label'];
      };
      'und-menu-item': JSX.HTMLAttributes<UndMenuItemElement> & {
        /** `normal` runs a command; `checkbox` toggles; `radio` picks one of the items that share a `name` (or an `und-menu-group`). */
        type?: UndMenuItemElement['type'];
        'prop:type'?: UndMenuItemElement['type'];
        /** Value reported by `und-select`. Defaults to the label text. */
        value?: UndMenuItemElement['value'];
        'prop:value'?: UndMenuItemElement['value'];
        /** Checked state of checkbox and radio items. */
        checked?: boolean;
        'prop:checked'?: UndMenuItemElement['checked'];
        /** Disables the item. Arrow keys skip it. */
        disabled?: boolean;
        'prop:disabled'?: UndMenuItemElement['disabled'];
        /** Radio group name (radio items only). */
        name?: UndMenuItemElement['name'];
        'prop:name'?: UndMenuItemElement['name'];
        /** Keeps the menu open after a normal item is chosen. Checkbox and radio items always keep it open. */
        'keep-open'?: boolean;
        'prop:keepOpen'?: UndMenuItemElement['keepOpen'];
      };
      'und-menu-separator': JSX.HTMLAttributes<UndMenuSeparatorElement> & {
      };
      'und-pagination': JSX.HTMLAttributes<UndPaginationElement> & {
        /** The current page (1-based). */
        page?: UndPaginationElement['page'];
        'prop:page'?: UndPaginationElement['page'];
        /** Number of pages. */
        total?: UndPaginationElement['total'];
        'prop:total'?: UndPaginationElement['total'];
        /** Pages shown on each side of the current page. */
        siblings?: UndPaginationElement['siblings'];
        'prop:siblings'?: UndPaginationElement['siblings'];
        /** Pages always shown at the start and the end. */
        boundaries?: UndPaginationElement['boundaries'];
        'prop:boundaries'?: UndPaginationElement['boundaries'];
        /** URL pattern for page links; `{page}` is replaced by the page number (for example `?page={page}`). Without it, pages are buttons. */
        'href-template'?: UndPaginationElement['hrefTemplate'];
        'prop:hrefTemplate'?: UndPaginationElement['hrefTemplate'];
        /** Accessible name of the navigation landmark (localise it). */
        label?: UndPaginationElement['label'];
        'prop:label'?: UndPaginationElement['label'];
        /** Accessible name of the previous-page control (localise it). */
        'previous-label'?: UndPaginationElement['previousLabel'];
        'prop:previousLabel'?: UndPaginationElement['previousLabel'];
        /** Accessible name of the next-page control (localise it). */
        'next-label'?: UndPaginationElement['nextLabel'];
        'prop:nextLabel'?: UndPaginationElement['nextLabel'];
        /** Accessible name of each page; `{page}` is replaced by the formatted number. */
        'page-label'?: UndPaginationElement['pageLabel'];
        'prop:pageLabel'?: UndPaginationElement['pageLabel'];
        'onUnd-page-change'?: (event: CustomEvent<unknown>) => void;
      };
      'und-popover': JSX.HTMLAttributes<UndPopoverElement> & {
        /** Whether the popover is open. Mirrors the native popover state. */
        open?: boolean;
        'prop:open'?: UndPopoverElement['open'];
        /** Preferred side and alignment relative to the trigger. It flips when there is not enough room. `-start`/`-end` follow the text direction. */
        placement?: UndPopoverElement['placement'];
        'prop:placement'?: UndPopoverElement['placement'];
        /** Gap between the trigger and the popover, in pixels. */
        offset?: UndPopoverElement['offset'];
        'prop:offset'?: UndPopoverElement['offset'];
        /** Id of the trigger in the same tree. The trigger becomes a native popover invoker (it toggles the popover and exposes `aria-expanded`). Without it, the first `[popovertarget]` or `[commandfor]` pointing at the popover is used. */
        for?: UndPopoverElement['htmlFor'];
        'prop:htmlFor'?: UndPopoverElement['htmlFor'];
        /** `auto` (default): light dismiss (Escape, outside click) and one auto popover open at a time. `manual`: only explicit actions open and close it. */
        mode?: UndPopoverElement['mode'];
        'prop:mode'?: UndPopoverElement['mode'];
        /** Accessible name of the popover (it is exposed as a non-modal dialog). */
        label?: UndPopoverElement['label'];
        'prop:label'?: UndPopoverElement['label'];
        'onUnd-open-change'?: (event: CustomEvent<{ open: boolean; reason: string }>) => void;
        'onUnd-after-open'?: (event: CustomEvent<undefined>) => void;
        'onUnd-after-close'?: (event: CustomEvent<undefined>) => void;
      };
      'und-progress': JSX.HTMLAttributes<UndProgressElement> & {
        /** Current value, from 0 to `max`. Leave it unset for an indeterminate indicator. */
        value?: UndProgressElement['value'];
        'prop:value'?: UndProgressElement['value'];
        /** Value at completion. */
        max?: UndProgressElement['max'];
        'prop:max'?: UndProgressElement['max'];
        /** A horizontal bar or a ring. */
        variant?: UndProgressElement['variant'];
        'prop:variant'?: UndProgressElement['variant'];
        /** Color intent of the indicator. */
        tone?: UndProgressElement['tone'];
        'prop:tone'?: UndProgressElement['tone'];
        /** Thickness (linear) or diameter (circular). */
        size?: UndProgressElement['size'];
        'prop:size'?: UndProgressElement['size'];
        /** Accessible name, such as "Uploading photo". Required. */
        label?: UndProgressElement['label'];
        'prop:label'?: UndProgressElement['label'];
        /** Overrides the spoken value, such as "3 of 10 files". */
        'value-text'?: UndProgressElement['valueText'];
        'prop:valueText'?: UndProgressElement['valueText'];
      };
      'und-select': JSX.HTMLAttributes<UndSelectElement> & {
        /** `auto` chooses per browser; `native` always keeps the native select; `custom` always renders the ARIA listbox. */
        mode?: UndSelectElement['mode'];
        'prop:mode'?: UndSelectElement['mode'];
        /** Size of the control. */
        size?: UndSelectElement['size'];
        'prop:size'?: UndSelectElement['size'];
        /** Accessible name when there is no `<label>` for the inner select. */
        label?: UndSelectElement['label'];
        'prop:label'?: UndSelectElement['label'];
        /** Text shown in the custom trigger while the value is empty. */
        placeholder?: UndSelectElement['placeholder'];
        'prop:placeholder'?: UndSelectElement['placeholder'];
        /** Form field name in custom mode. Defaults to the inner select's `name`. */
        name?: UndSelectElement['name'];
        'prop:name'?: UndSelectElement['name'];
        /** Disables the control. */
        disabled?: boolean;
        'prop:disabled'?: UndSelectElement['disabled'];
        /** Requires a non-empty value (the inner select's `required` also counts). */
        required?: boolean;
        'prop:required'?: UndSelectElement['required'];
        /** Whether the custom listbox is open. */
        open?: boolean;
        'prop:open'?: UndSelectElement['open'];
        /** The current value: the `value` of the selected option. */
        value?: UndSelectElement['value'];
        'prop:value'?: UndSelectElement['value'];
        'onInput'?: (event: Event) => void;
        'onChange'?: (event: Event) => void;
        'onUnd-open-change'?: (event: CustomEvent<unknown>) => void;
      };
      'und-skeleton': JSX.HTMLAttributes<UndSkeletonElement> & {
        /** Placeholder shape. */
        shape?: UndSkeletonElement['shape'];
        'prop:shape'?: UndSkeletonElement['shape'];
        /** Number of text lines (`text` shape). The last of several lines is shorter. */
        lines?: UndSkeletonElement['lines'];
        'prop:lines'?: UndSkeletonElement['lines'];
      };
      'und-spinner': JSX.HTMLAttributes<UndSpinnerElement> & {
        /** Size of the spinner. */
        size?: UndSpinnerElement['size'];
        'prop:size'?: UndSpinnerElement['size'];
        /** Accessible name. Localize it. */
        label?: UndSpinnerElement['label'];
        'prop:label'?: UndSpinnerElement['label'];
        /** Hides the spinner from assistive technology, for places that already expose the busy state (a loading button, an `aria-busy` region). */
        decorative?: boolean;
        'prop:decorative'?: UndSpinnerElement['decorative'];
      };
      'und-tab': JSX.HTMLAttributes<UndTabElement> & {
        /** Identifies the tab and its panel (the `und-tab-panel` with the same value). Defaults to the tab's position. */
        value?: UndTabElement['value'];
        'prop:value'?: UndTabElement['value'];
        /** Disables the tab. Arrow keys skip it and it cannot be selected. */
        disabled?: boolean;
        'prop:disabled'?: UndTabElement['disabled'];
        /** Whether the tab is selected. Managed by `und-tabs`; set `value` on the parent instead. */
        selected?: boolean;
        'prop:selected'?: UndTabElement['selected'];
      };
      'und-tab-panel': JSX.HTMLAttributes<UndTabPanelElement> & {
        /** Matches the `value` of the tab that controls this panel. Defaults to the panel's position. */
        value?: UndTabPanelElement['value'];
        'prop:value'?: UndTabPanelElement['value'];
      };
      'und-table': JSX.HTMLAttributes<UndTableElement> & {
        /** Accessible name of the scroll region. Defaults to the caption text. */
        label?: UndTableElement['label'];
        'prop:label'?: UndTableElement['label'];
        /** Cell spacing. */
        density?: UndTableElement['density'];
        'prop:density'?: UndTableElement['density'];
        /** Shades every other body row. */
        striped?: boolean;
        'prop:striped'?: UndTableElement['striped'];
        /** Keeps the header row visible while the region scrolls vertically. Set a maximum height with `--und-table-max-height`. */
        'sticky-header'?: boolean;
        'prop:stickyHeader'?: UndTableElement['stickyHeader'];
        /** Announcement after sorting; `{column}` and `{direction}` are replaced. */
        'sort-message'?: UndTableElement['sortMessage'];
        'prop:sortMessage'?: UndTableElement['sortMessage'];
        /** Word used for `{direction}` when sorting ascending. */
        'ascending-label'?: UndTableElement['ascendingLabel'];
        'prop:ascendingLabel'?: UndTableElement['ascendingLabel'];
        /** Word used for `{direction}` when sorting descending. */
        'descending-label'?: UndTableElement['descendingLabel'];
        'prop:descendingLabel'?: UndTableElement['descendingLabel'];
        'onUnd-sort'?: (event: CustomEvent<unknown>) => void;
      };
      'und-tabs': JSX.HTMLAttributes<UndTabsElement> & {
        /** Value of the selected tab (its `value`, or its position). Defaults to the first enabled tab. */
        value?: UndTabsElement['value'];
        'prop:value'?: UndTabsElement['value'];
        /** Layout and arrow-key axis of the tab list. */
        orientation?: UndTabsElement['orientation'];
        'prop:orientation'?: UndTabsElement['orientation'];
        /** `automatic` selects a tab when it receives focus; `manual` waits for Enter or Space. */
        activation?: UndTabsElement['activation'];
        'prop:activation'?: UndTabsElement['activation'];
        /** Accessible name of the tab list. */
        label?: UndTabsElement['label'];
        'prop:label'?: UndTabsElement['label'];
        'onUnd-change'?: (event: CustomEvent<unknown>) => void;
      };
      'und-toast': JSX.HTMLAttributes<UndToastElement> & {
        /** The title. */
        label?: UndToastElement['label'];
        'prop:label'?: UndToastElement['label'];
        /** Color intent. */
        tone?: UndToastElement['tone'];
        'prop:tone'?: UndToastElement['tone'];
        /** Time in ms before the toast dismisses itself; `0` keeps it until closed. Defaults to 5000, or 0 when the toast has an action. */
        duration?: UndToastElement['duration'];
        'prop:duration'?: UndToastElement['duration'];
        /** `assertive` interrupts the screen reader; reserve it for errors. */
        priority?: UndToastElement['priority'];
        'prop:priority'?: UndToastElement['priority'];
        /** Shows the close button (default). Set `dismissible="false"` to hide it; Escape and swipe still work. */
        dismissible?: boolean;
        'prop:dismissible'?: UndToastElement['dismissible'];
        /** Accessible name of the close button. */
        'close-label'?: UndToastElement['closeLabel'];
        'prop:closeLabel'?: UndToastElement['closeLabel'];
        'onUnd-dismiss'?: (event: CustomEvent<{ reason: string }>) => void;
      };
      'und-toaster': JSX.HTMLAttributes<UndToasterElement> & {
        /** Corner or edge of the viewport where toasts appear. */
        placement?: UndToasterElement['placement'];
        'prop:placement'?: UndToasterElement['placement'];
        /** Accessible name of the region. */
        label?: UndToasterElement['label'];
        'prop:label'?: UndToasterElement['label'];
        /** Key (with optional `Alt+`, `Ctrl+`, `Shift+`, `Meta+`) that moves focus to the newest toast. Set it to an empty string to turn it off. */
        hotkey?: UndToasterElement['hotkey'];
        'prop:hotkey'?: UndToasterElement['hotkey'];
      };
      'und-tooltip': JSX.HTMLAttributes<UndTooltipElement> & {
        /** Whether the tooltip is visible. Set it to show or hide the tooltip from code. */
        open?: boolean;
        'prop:open'?: UndTooltipElement['open'];
        /** Id of the trigger element, in the same tree as the tooltip. Defaults to the previous sibling element. */
        for?: UndTooltipElement['htmlFor'];
        'prop:htmlFor'?: UndTooltipElement['htmlFor'];
        /** Preferred side; flips when there is not enough room. */
        placement?: UndTooltipElement['placement'];
        'prop:placement'?: UndTooltipElement['placement'];
        /** Gap between the trigger and the tooltip, in pixels. */
        offset?: UndTooltipElement['offset'];
        'prop:offset'?: UndTooltipElement['offset'];
        /** Hover delay before showing, in ms. Keyboard focus shows it immediately. */
        'open-delay'?: UndTooltipElement['openDelay'];
        'prop:openDelay'?: UndTooltipElement['openDelay'];
        /** Delay before hiding after the pointer leaves, in ms, so the pointer can reach the tooltip. */
        'close-delay'?: UndTooltipElement['closeDelay'];
        'prop:closeDelay'?: UndTooltipElement['closeDelay'];
        /** Stops the tooltip from showing. */
        disabled?: boolean;
        'prop:disabled'?: UndTooltipElement['disabled'];
        'onUnd-open-change'?: (event: CustomEvent<{ open: boolean; reason: string }>) => void;
      };
      'und-visually-hidden': JSX.HTMLAttributes<UndVisuallyHiddenElement> & {
        /** Show the content while something inside it has focus (skip links). */
        focusable?: boolean;
        'prop:focusable'?: UndVisuallyHiddenElement['focusable'];
      };
    }
  }
}

/** Tag names of every UND UI element. */
export const undTagNames = ['und-accordion', 'und-alert', 'und-avatar', 'und-avatar-group', 'und-badge', 'und-breadcrumb', 'und-breadcrumb-item', 'und-button', 'und-card', 'und-combobox', 'und-dialog', 'und-divider', 'und-drawer', 'und-icon-button', 'und-link', 'und-menu', 'und-menu-group', 'und-menu-item', 'und-menu-separator', 'und-pagination', 'und-popover', 'und-progress', 'und-select', 'und-skeleton', 'und-spinner', 'und-tab', 'und-tab-panel', 'und-table', 'und-tabs', 'und-toast', 'und-toaster', 'und-tooltip', 'und-visually-hidden'] as const;
