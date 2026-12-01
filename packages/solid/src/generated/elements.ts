// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
// Solid 2: plain keys set attributes, `prop:` keys set properties, and
// `on` + capitalised event name (`onUnd-change`) listens to `und-change`.
import type { JSX } from '@solidjs/web/jsx-runtime';
import type { UndAvatar as UndAvatarElement, UndAvatarGroup as UndAvatarGroupElement, UndBadge as UndBadgeElement, UndButton as UndButtonElement, UndCard as UndCardElement, UndCheckbox as UndCheckboxElement, UndDialog as UndDialogElement, UndDivider as UndDividerElement, UndDrawer as UndDrawerElement, UndFormField as UndFormFieldElement, UndIconButton as UndIconButtonElement, UndLink as UndLinkElement, UndMenu as UndMenuElement, UndMenuGroup as UndMenuGroupElement, UndMenuItem as UndMenuItemElement, UndMenuSeparator as UndMenuSeparatorElement, UndPopover as UndPopoverElement, UndProgress as UndProgressElement, UndRadio as UndRadioElement, UndRadioGroup as UndRadioGroupElement, UndSkeleton as UndSkeletonElement, UndSlider as UndSliderElement, UndSpinner as UndSpinnerElement, UndSwitch as UndSwitchElement, UndTextField as UndTextFieldElement, UndTextarea as UndTextareaElement, UndToast as UndToastElement, UndToaster as UndToasterElement, UndTooltip as UndTooltipElement, UndVisuallyHidden as UndVisuallyHiddenElement } from '@und-ui/core';

declare module '@solidjs/web/jsx-runtime' {
  namespace JSX {
    interface IntrinsicElements {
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
      'und-checkbox': JSX.HTMLAttributes<UndCheckboxElement> & {
        /** Mixed state (`aria-checked="mixed"`), for a parent of partly checked children. Cleared when the user toggles the checkbox. */
        indeterminate?: boolean;
        'prop:indeterminate'?: UndCheckboxElement['indeterminate'];
        /** Whether the control is checked. The `checked` attribute also sets the default restored by a form reset, as on a native checkbox. */
        checked?: boolean;
        'prop:checked'?: UndCheckboxElement['checked'];
        /** Checked state restored on form reset (defaults to the initial `checked`). */
        'default-checked'?: UndCheckboxElement['defaultChecked'];
        'prop:defaultChecked'?: UndCheckboxElement['defaultChecked'];
        /** Value submitted with `name` when checked. */
        value?: UndCheckboxElement['value'];
        'prop:value'?: UndCheckboxElement['value'];
        /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
        label?: UndCheckboxElement['label'];
        'prop:label'?: UndCheckboxElement['label'];
        /** Help text under the label, referenced by `aria-describedby`. */
        description?: UndCheckboxElement['description'];
        'prop:description'?: UndCheckboxElement['description'];
        /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
        error?: UndCheckboxElement['error'];
        'prop:error'?: UndCheckboxElement['error'];
        /** Requires a value before the form submits (native constraint validation). */
        required?: boolean;
        'prop:required'?: UndCheckboxElement['required'];
        /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
        optional?: boolean;
        'prop:optional'?: UndCheckboxElement['optional'];
        /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
        disabled?: boolean;
        'prop:disabled'?: UndCheckboxElement['disabled'];
        /** Name submitted with the form data. */
        name?: UndCheckboxElement['name'];
        'prop:name'?: UndCheckboxElement['name'];
        'onInput'?: (event: InputEvent) => void;
        'onChange'?: (event: Event) => void;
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
      'und-form-field': JSX.HTMLAttributes<UndFormFieldElement> & {
        /** Visible label text. */
        label?: UndFormFieldElement['label'];
        'prop:label'?: UndFormFieldElement['label'];
        /** Help text under the label, referenced by `aria-describedby`. */
        description?: UndFormFieldElement['description'];
        'prop:description'?: UndFormFieldElement['description'];
        /** Error message. Marks the control invalid and shows the message, prefixed with a visually hidden "Error:". */
        error?: UndFormFieldElement['error'];
        'prop:error'?: UndFormFieldElement['error'];
        /** Marks the control required (also sets `required` on a native control). */
        required?: boolean;
        'prop:required'?: UndFormFieldElement['required'];
        /** Shows an "(optional)" marker after the label. */
        optional?: boolean;
        'prop:optional'?: UndFormFieldElement['optional'];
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
      'und-radio': JSX.HTMLAttributes<UndRadioElement> & {
        /** Value submitted, and the group's `value`, when this option is checked. */
        value?: UndRadioElement['value'];
        'prop:value'?: UndRadioElement['value'];
        /** Visible label text (or pass the label as children). */
        label?: UndRadioElement['label'];
        'prop:label'?: UndRadioElement['label'];
        /** Help text under the option label. */
        description?: UndRadioElement['description'];
        'prop:description'?: UndRadioElement['description'];
        /** Whether this option is checked. The group keeps it in sync; as an attribute it marks the option checked by default. */
        checked?: boolean;
        'prop:checked'?: UndRadioElement['checked'];
        /** Disables this option only. */
        disabled?: boolean;
        'prop:disabled'?: UndRadioElement['disabled'];
      };
      'und-radio-group': JSX.HTMLAttributes<UndRadioGroupElement> & {
        /** Visible group label (referenced by `aria-labelledby`). */
        label?: UndRadioGroupElement['label'];
        'prop:label'?: UndRadioGroupElement['label'];
        /** Help text for the group, referenced by `aria-describedby`. */
        description?: UndRadioGroupElement['description'];
        'prop:description'?: UndRadioGroupElement['description'];
        /** Error message for the group. Setting it marks the group invalid. */
        error?: UndRadioGroupElement['error'];
        'prop:error'?: UndRadioGroupElement['error'];
        /** Value of the checked option (`''` when none is checked). */
        value?: UndRadioGroupElement['value'];
        'prop:value'?: UndRadioGroupElement['value'];
        /** Value checked after a form reset (defaults to the initial value). */
        'default-value'?: UndRadioGroupElement['defaultValue'];
        'prop:defaultValue'?: UndRadioGroupElement['defaultValue'];
        /** Name shared by the options and submitted with the form data. */
        name?: UndRadioGroupElement['name'];
        'prop:name'?: UndRadioGroupElement['name'];
        /** Requires a choice before the form submits. */
        required?: boolean;
        'prop:required'?: UndRadioGroupElement['required'];
        /** Disables every option. */
        disabled?: boolean;
        'prop:disabled'?: UndRadioGroupElement['disabled'];
        /** Layout of the options. Arrow keys work in both directions either way. */
        orientation?: UndRadioGroupElement['orientation'];
        'prop:orientation'?: UndRadioGroupElement['orientation'];
        'onInput'?: (event: InputEvent) => void;
        'onChange'?: (event: Event) => void;
      };
      'und-skeleton': JSX.HTMLAttributes<UndSkeletonElement> & {
        /** Placeholder shape. */
        shape?: UndSkeletonElement['shape'];
        'prop:shape'?: UndSkeletonElement['shape'];
        /** Number of text lines (`text` shape). The last of several lines is shorter. */
        lines?: UndSkeletonElement['lines'];
        'prop:lines'?: UndSkeletonElement['lines'];
      };
      'und-slider': JSX.HTMLAttributes<UndSliderElement> & {
        /** The value (single mode) or the start of the range (range mode). */
        value?: UndSliderElement['value'];
        'prop:value'?: UndSliderElement['value'];
        /** The end of the range (range mode). Defaults to `max`. */
        'value-end'?: UndSliderElement['valueEnd'];
        'prop:valueEnd'?: UndSliderElement['valueEnd'];
        /** Smallest value. */
        min?: UndSliderElement['min'];
        'prop:min'?: UndSliderElement['min'];
        /** Largest value. */
        max?: UndSliderElement['max'];
        'prop:max'?: UndSliderElement['max'];
        /** Granularity of the value (arrow keys move one step). */
        step?: UndSliderElement['step'];
        'prop:step'?: UndSliderElement['step'];
        /** Step for PageUp/PageDown. Defaults to 10% of the range, rounded to `step`. */
        'large-step'?: UndSliderElement['largeStep'];
        'prop:largeStep'?: UndSliderElement['largeStep'];
        /** Two thumbs: `value` is the start and `value-end` the end of the range. */
        range?: boolean;
        'prop:range'?: UndSliderElement['range'];
        /** Accessible name suffix of the start thumb in range mode. */
        'start-label'?: UndSliderElement['startLabel'];
        'prop:startLabel'?: UndSliderElement['startLabel'];
        /** Accessible name suffix of the end thumb in range mode. */
        'end-label'?: UndSliderElement['endLabel'];
        'prop:endLabel'?: UndSliderElement['endLabel'];
        /** `Intl.NumberFormat` options for `aria-valuetext`, in the element's language, for example `{ style: 'currency', currency: 'INR' }` gives "₹1,50,000" in `en-IN`. */
        formatOptions?: UndSliderElement['formatOptions'];
        'prop:formatOptions'?: UndSliderElement['formatOptions'];
        /** Custom `aria-valuetext` formatter; wins over `formatOptions`. */
        valueText?: UndSliderElement['valueText'];
        'prop:valueText'?: UndSliderElement['valueText'];
        /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
        label?: UndSliderElement['label'];
        'prop:label'?: UndSliderElement['label'];
        /** Help text under the label, referenced by `aria-describedby`. */
        description?: UndSliderElement['description'];
        'prop:description'?: UndSliderElement['description'];
        /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
        error?: UndSliderElement['error'];
        'prop:error'?: UndSliderElement['error'];
        /** Requires a value before the form submits (native constraint validation). */
        required?: boolean;
        'prop:required'?: UndSliderElement['required'];
        /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
        optional?: boolean;
        'prop:optional'?: UndSliderElement['optional'];
        /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
        disabled?: boolean;
        'prop:disabled'?: UndSliderElement['disabled'];
        /** Name submitted with the form data. */
        name?: UndSliderElement['name'];
        'prop:name'?: UndSliderElement['name'];
        'onInput'?: (event: InputEvent) => void;
        'onChange'?: (event: Event) => void;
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
      'und-switch': JSX.HTMLAttributes<UndSwitchElement> & {
        /** Whether the control is checked. The `checked` attribute also sets the default restored by a form reset, as on a native checkbox. */
        checked?: boolean;
        'prop:checked'?: UndSwitchElement['checked'];
        /** Checked state restored on form reset (defaults to the initial `checked`). */
        'default-checked'?: UndSwitchElement['defaultChecked'];
        'prop:defaultChecked'?: UndSwitchElement['defaultChecked'];
        /** Value submitted with `name` when checked. */
        value?: UndSwitchElement['value'];
        'prop:value'?: UndSwitchElement['value'];
        /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
        label?: UndSwitchElement['label'];
        'prop:label'?: UndSwitchElement['label'];
        /** Help text under the label, referenced by `aria-describedby`. */
        description?: UndSwitchElement['description'];
        'prop:description'?: UndSwitchElement['description'];
        /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
        error?: UndSwitchElement['error'];
        'prop:error'?: UndSwitchElement['error'];
        /** Requires a value before the form submits (native constraint validation). */
        required?: boolean;
        'prop:required'?: UndSwitchElement['required'];
        /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
        optional?: boolean;
        'prop:optional'?: UndSwitchElement['optional'];
        /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
        disabled?: boolean;
        'prop:disabled'?: UndSwitchElement['disabled'];
        /** Name submitted with the form data. */
        name?: UndSwitchElement['name'];
        'prop:name'?: UndSwitchElement['name'];
        'onInput'?: (event: InputEvent) => void;
        'onChange'?: (event: Event) => void;
      };
      'und-text-field': JSX.HTMLAttributes<UndTextFieldElement> & {
        /** Input type. */
        type?: UndTextFieldElement['type'];
        'prop:type'?: UndTextFieldElement['type'];
        /** Current value. The `value` attribute also sets the default value that a form reset restores, as on a native input. */
        value?: UndTextFieldElement['value'];
        'prop:value'?: UndTextFieldElement['value'];
        /** Value restored on form reset (defaults to the initial `value`). */
        'default-value'?: UndTextFieldElement['defaultValue'];
        'prop:defaultValue'?: UndTextFieldElement['defaultValue'];
        /** Size of the field. */
        size?: UndTextFieldElement['size'];
        'prop:size'?: UndTextFieldElement['size'];
        /** Makes the value read-only (still focusable and submitted). */
        readonly?: boolean;
        'prop:readOnly'?: UndTextFieldElement['readOnly'];
        /** Placeholder hint. Never a substitute for a label. */
        placeholder?: UndTextFieldElement['placeholder'];
        'prop:placeholder'?: UndTextFieldElement['placeholder'];
        /** Autofill hint, passed through (WCAG 1.3.5), for example `email` or `name`. */
        autocomplete?: UndTextFieldElement['autocomplete'];
        'prop:autocomplete'?: UndTextFieldElement['autocomplete'];
        /** Virtual keyboard hint (`numeric`, `decimal`, `tel`, `email`, ...). */
        inputmode?: UndTextFieldElement['inputMode'];
        'prop:inputMode'?: UndTextFieldElement['inputMode'];
        /** Label of the virtual keyboard's Enter key (`search`, `next`, `send`, ...). */
        enterkeyhint?: UndTextFieldElement['enterKeyHint'];
        'prop:enterKeyHint'?: UndTextFieldElement['enterKeyHint'];
        /** Minimum length (native validation). */
        minlength?: UndTextFieldElement['minLength'];
        'prop:minLength'?: UndTextFieldElement['minLength'];
        /** Maximum length (native, counted in UTF-16 code units). */
        maxlength?: UndTextFieldElement['maxLength'];
        'prop:maxLength'?: UndTextFieldElement['maxLength'];
        /** Pattern the value must match (native validation). */
        pattern?: UndTextFieldElement['pattern'];
        'prop:pattern'?: UndTextFieldElement['pattern'];
        /** Minimum for `type="number"`. */
        min?: UndTextFieldElement['min'];
        'prop:min'?: UndTextFieldElement['min'];
        /** Maximum for `type="number"`. */
        max?: UndTextFieldElement['max'];
        'prop:max'?: UndTextFieldElement['max'];
        /** Step for `type="number"`. */
        step?: UndTextFieldElement['step'];
        'prop:step'?: UndTextFieldElement['step'];
        /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
        label?: UndTextFieldElement['label'];
        'prop:label'?: UndTextFieldElement['label'];
        /** Help text under the label, referenced by `aria-describedby`. */
        description?: UndTextFieldElement['description'];
        'prop:description'?: UndTextFieldElement['description'];
        /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
        error?: UndTextFieldElement['error'];
        'prop:error'?: UndTextFieldElement['error'];
        /** Requires a value before the form submits (native constraint validation). */
        required?: boolean;
        'prop:required'?: UndTextFieldElement['required'];
        /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
        optional?: boolean;
        'prop:optional'?: UndTextFieldElement['optional'];
        /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
        disabled?: boolean;
        'prop:disabled'?: UndTextFieldElement['disabled'];
        /** Name submitted with the form data. */
        name?: UndTextFieldElement['name'];
        'prop:name'?: UndTextFieldElement['name'];
        'onInput'?: (event: InputEvent) => void;
        'onChange'?: (event: Event) => void;
      };
      'und-textarea': JSX.HTMLAttributes<UndTextareaElement> & {
        /** Current value. The initial value is also the default restored by a form reset, as on a native textarea. */
        value?: UndTextareaElement['value'];
        'prop:value'?: UndTextareaElement['value'];
        /** Value restored on form reset (defaults to the initial `value`). */
        'default-value'?: UndTextareaElement['defaultValue'];
        'prop:defaultValue'?: UndTextareaElement['defaultValue'];
        /** Visible rows (the minimum while auto-resizing). */
        rows?: UndTextareaElement['rows'];
        'prop:rows'?: UndTextareaElement['rows'];
        /** Grows the field with its content (up to `--und-textarea-max-height`). */
        'auto-resize'?: boolean;
        'prop:autoResize'?: UndTextareaElement['autoResize'];
        /** Which directions the user can resize the field in. */
        resize?: UndTextareaElement['resize'];
        'prop:resize'?: UndTextareaElement['resize'];
        /** Makes the value read-only (still focusable and submitted). */
        readonly?: boolean;
        'prop:readOnly'?: UndTextareaElement['readOnly'];
        /** Placeholder hint. Never a substitute for a label. */
        placeholder?: UndTextareaElement['placeholder'];
        'prop:placeholder'?: UndTextareaElement['placeholder'];
        /** Autofill hint, passed through (WCAG 1.3.5). */
        autocomplete?: UndTextareaElement['autocomplete'];
        'prop:autocomplete'?: UndTextareaElement['autocomplete'];
        /** Minimum length (native validation). */
        minlength?: UndTextareaElement['minLength'];
        'prop:minLength'?: UndTextareaElement['minLength'];
        /** Maximum length (native, counted in UTF-16 code units). */
        maxlength?: UndTextareaElement['maxLength'];
        'prop:maxLength'?: UndTextareaElement['maxLength'];
        /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
        label?: UndTextareaElement['label'];
        'prop:label'?: UndTextareaElement['label'];
        /** Help text under the label, referenced by `aria-describedby`. */
        description?: UndTextareaElement['description'];
        'prop:description'?: UndTextareaElement['description'];
        /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
        error?: UndTextareaElement['error'];
        'prop:error'?: UndTextareaElement['error'];
        /** Requires a value before the form submits (native constraint validation). */
        required?: boolean;
        'prop:required'?: UndTextareaElement['required'];
        /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
        optional?: boolean;
        'prop:optional'?: UndTextareaElement['optional'];
        /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
        disabled?: boolean;
        'prop:disabled'?: UndTextareaElement['disabled'];
        /** Name submitted with the form data. */
        name?: UndTextareaElement['name'];
        'prop:name'?: UndTextareaElement['name'];
        'onInput'?: (event: InputEvent) => void;
        'onChange'?: (event: Event) => void;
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
export const undTagNames = ['und-avatar', 'und-avatar-group', 'und-badge', 'und-button', 'und-card', 'und-checkbox', 'und-dialog', 'und-divider', 'und-drawer', 'und-form-field', 'und-icon-button', 'und-link', 'und-menu', 'und-menu-group', 'und-menu-item', 'und-menu-separator', 'und-popover', 'und-progress', 'und-radio', 'und-radio-group', 'und-skeleton', 'und-slider', 'und-spinner', 'und-switch', 'und-text-field', 'und-textarea', 'und-toast', 'und-toaster', 'und-tooltip', 'und-visually-hidden'] as const;
