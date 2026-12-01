// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
// Svelte 5 sets props on custom elements as properties when the element
// defines them, so both camelCase properties and kebab-case attributes are typed.
import type { HTMLAttributes } from 'svelte/elements';
import type { UndAvatar as UndAvatarElement, UndAvatarGroup as UndAvatarGroupElement, UndBadge as UndBadgeElement, UndButton as UndButtonElement, UndCard as UndCardElement, UndCheckbox as UndCheckboxElement, UndDialog as UndDialogElement, UndDivider as UndDividerElement, UndDrawer as UndDrawerElement, UndFormField as UndFormFieldElement, UndIconButton as UndIconButtonElement, UndLink as UndLinkElement, UndMenu as UndMenuElement, UndMenuGroup as UndMenuGroupElement, UndMenuItem as UndMenuItemElement, UndMenuSeparator as UndMenuSeparatorElement, UndPopover as UndPopoverElement, UndProgress as UndProgressElement, UndRadio as UndRadioElement, UndRadioGroup as UndRadioGroupElement, UndSkeleton as UndSkeletonElement, UndSlider as UndSliderElement, UndSpinner as UndSpinnerElement, UndSwitch as UndSwitchElement, UndTextField as UndTextFieldElement, UndTextarea as UndTextareaElement, UndToast as UndToastElement, UndToaster as UndToasterElement, UndTooltip as UndTooltipElement, UndVisuallyHidden as UndVisuallyHiddenElement } from '@und-ui/core';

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
    'und-checkbox': Omit<HTMLAttributes<UndCheckboxElement>, 'indeterminate' | 'checked' | 'defaultChecked' | 'default-checked' | 'value' | 'label' | 'description' | 'error' | 'required' | 'optional' | 'disabled' | 'name'> & {
      /** Mixed state (`aria-checked="mixed"`), for a parent of partly checked children. Cleared when the user toggles the checkbox. */
      indeterminate?: UndCheckboxElement['indeterminate'];
      /** Whether the control is checked. The `checked` attribute also sets the default restored by a form reset, as on a native checkbox. */
      checked?: UndCheckboxElement['checked'];
      /** Checked state restored on form reset (defaults to the initial `checked`). */
      defaultChecked?: UndCheckboxElement['defaultChecked'];
      /** Value submitted with `name` when checked. */
      value?: UndCheckboxElement['value'];
      /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
      label?: UndCheckboxElement['label'];
      /** Help text under the label, referenced by `aria-describedby`. */
      description?: UndCheckboxElement['description'];
      /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
      error?: UndCheckboxElement['error'];
      /** Requires a value before the form submits (native constraint validation). */
      required?: UndCheckboxElement['required'];
      /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
      optional?: UndCheckboxElement['optional'];
      /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
      disabled?: UndCheckboxElement['disabled'];
      /** Name submitted with the form data. */
      name?: UndCheckboxElement['name'];
      'default-checked'?: UndCheckboxElement['defaultChecked'];
      'oninput'?: (event: InputEvent) => void;
      'onchange'?: (event: Event) => void;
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
    'und-form-field': Omit<HTMLAttributes<UndFormFieldElement>, 'label' | 'description' | 'error' | 'required' | 'optional'> & {
      /** Visible label text. */
      label?: UndFormFieldElement['label'];
      /** Help text under the label, referenced by `aria-describedby`. */
      description?: UndFormFieldElement['description'];
      /** Error message. Marks the control invalid and shows the message, prefixed with a visually hidden "Error:". */
      error?: UndFormFieldElement['error'];
      /** Marks the control required (also sets `required` on a native control). */
      required?: UndFormFieldElement['required'];
      /** Shows an "(optional)" marker after the label. */
      optional?: UndFormFieldElement['optional'];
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
    'und-radio': Omit<HTMLAttributes<UndRadioElement>, 'value' | 'label' | 'description' | 'checked' | 'disabled'> & {
      /** Value submitted, and the group's `value`, when this option is checked. */
      value?: UndRadioElement['value'];
      /** Visible label text (or pass the label as children). */
      label?: UndRadioElement['label'];
      /** Help text under the option label. */
      description?: UndRadioElement['description'];
      /** Whether this option is checked. The group keeps it in sync; as an attribute it marks the option checked by default. */
      checked?: UndRadioElement['checked'];
      /** Disables this option only. */
      disabled?: UndRadioElement['disabled'];
    };
    'und-radio-group': Omit<HTMLAttributes<UndRadioGroupElement>, 'label' | 'description' | 'error' | 'value' | 'defaultValue' | 'default-value' | 'name' | 'required' | 'disabled' | 'orientation'> & {
      /** Visible group label (referenced by `aria-labelledby`). */
      label?: UndRadioGroupElement['label'];
      /** Help text for the group, referenced by `aria-describedby`. */
      description?: UndRadioGroupElement['description'];
      /** Error message for the group. Setting it marks the group invalid. */
      error?: UndRadioGroupElement['error'];
      /** Value of the checked option (`''` when none is checked). */
      value?: UndRadioGroupElement['value'];
      /** Value checked after a form reset (defaults to the initial value). */
      defaultValue?: UndRadioGroupElement['defaultValue'];
      /** Name shared by the options and submitted with the form data. */
      name?: UndRadioGroupElement['name'];
      /** Requires a choice before the form submits. */
      required?: UndRadioGroupElement['required'];
      /** Disables every option. */
      disabled?: UndRadioGroupElement['disabled'];
      /** Layout of the options. Arrow keys work in both directions either way. */
      orientation?: UndRadioGroupElement['orientation'];
      'default-value'?: UndRadioGroupElement['defaultValue'];
      'oninput'?: (event: InputEvent) => void;
      'onchange'?: (event: Event) => void;
    };
    'und-skeleton': Omit<HTMLAttributes<UndSkeletonElement>, 'shape' | 'lines'> & {
      /** Placeholder shape. */
      shape?: UndSkeletonElement['shape'];
      /** Number of text lines (`text` shape). The last of several lines is shorter. */
      lines?: UndSkeletonElement['lines'];
    };
    'und-slider': Omit<HTMLAttributes<UndSliderElement>, 'value' | 'valueEnd' | 'value-end' | 'min' | 'max' | 'step' | 'largeStep' | 'large-step' | 'range' | 'startLabel' | 'start-label' | 'endLabel' | 'end-label' | 'formatOptions' | 'valueText' | 'label' | 'description' | 'error' | 'required' | 'optional' | 'disabled' | 'name'> & {
      /** The value (single mode) or the start of the range (range mode). */
      value?: UndSliderElement['value'];
      /** The end of the range (range mode). Defaults to `max`. */
      valueEnd?: UndSliderElement['valueEnd'];
      /** Smallest value. */
      min?: UndSliderElement['min'];
      /** Largest value. */
      max?: UndSliderElement['max'];
      /** Granularity of the value (arrow keys move one step). */
      step?: UndSliderElement['step'];
      /** Step for PageUp/PageDown. Defaults to 10% of the range, rounded to `step`. */
      largeStep?: UndSliderElement['largeStep'];
      /** Two thumbs: `value` is the start and `value-end` the end of the range. */
      range?: UndSliderElement['range'];
      /** Accessible name suffix of the start thumb in range mode. */
      startLabel?: UndSliderElement['startLabel'];
      /** Accessible name suffix of the end thumb in range mode. */
      endLabel?: UndSliderElement['endLabel'];
      /** `Intl.NumberFormat` options for `aria-valuetext`, in the element's language, for example `{ style: 'currency', currency: 'INR' }` gives "₹1,50,000" in `en-IN`. */
      formatOptions?: UndSliderElement['formatOptions'];
      /** Custom `aria-valuetext` formatter; wins over `formatOptions`. */
      valueText?: UndSliderElement['valueText'];
      /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
      label?: UndSliderElement['label'];
      /** Help text under the label, referenced by `aria-describedby`. */
      description?: UndSliderElement['description'];
      /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
      error?: UndSliderElement['error'];
      /** Requires a value before the form submits (native constraint validation). */
      required?: UndSliderElement['required'];
      /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
      optional?: UndSliderElement['optional'];
      /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
      disabled?: UndSliderElement['disabled'];
      /** Name submitted with the form data. */
      name?: UndSliderElement['name'];
      'value-end'?: UndSliderElement['valueEnd'];
      'large-step'?: UndSliderElement['largeStep'];
      'start-label'?: UndSliderElement['startLabel'];
      'end-label'?: UndSliderElement['endLabel'];
      'oninput'?: (event: InputEvent) => void;
      'onchange'?: (event: Event) => void;
    };
    'und-spinner': Omit<HTMLAttributes<UndSpinnerElement>, 'size' | 'label' | 'decorative'> & {
      /** Size of the spinner. */
      size?: UndSpinnerElement['size'];
      /** Accessible name. Localize it. */
      label?: UndSpinnerElement['label'];
      /** Hides the spinner from assistive technology, for places that already expose the busy state (a loading button, an `aria-busy` region). */
      decorative?: UndSpinnerElement['decorative'];
    };
    'und-switch': Omit<HTMLAttributes<UndSwitchElement>, 'checked' | 'defaultChecked' | 'default-checked' | 'value' | 'label' | 'description' | 'error' | 'required' | 'optional' | 'disabled' | 'name'> & {
      /** Whether the control is checked. The `checked` attribute also sets the default restored by a form reset, as on a native checkbox. */
      checked?: UndSwitchElement['checked'];
      /** Checked state restored on form reset (defaults to the initial `checked`). */
      defaultChecked?: UndSwitchElement['defaultChecked'];
      /** Value submitted with `name` when checked. */
      value?: UndSwitchElement['value'];
      /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
      label?: UndSwitchElement['label'];
      /** Help text under the label, referenced by `aria-describedby`. */
      description?: UndSwitchElement['description'];
      /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
      error?: UndSwitchElement['error'];
      /** Requires a value before the form submits (native constraint validation). */
      required?: UndSwitchElement['required'];
      /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
      optional?: UndSwitchElement['optional'];
      /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
      disabled?: UndSwitchElement['disabled'];
      /** Name submitted with the form data. */
      name?: UndSwitchElement['name'];
      'default-checked'?: UndSwitchElement['defaultChecked'];
      'oninput'?: (event: InputEvent) => void;
      'onchange'?: (event: Event) => void;
    };
    'und-text-field': Omit<HTMLAttributes<UndTextFieldElement>, 'type' | 'value' | 'defaultValue' | 'default-value' | 'size' | 'readOnly' | 'readonly' | 'placeholder' | 'autocomplete' | 'inputMode' | 'inputmode' | 'enterKeyHint' | 'enterkeyhint' | 'minLength' | 'minlength' | 'maxLength' | 'maxlength' | 'pattern' | 'min' | 'max' | 'step' | 'label' | 'description' | 'error' | 'required' | 'optional' | 'disabled' | 'name'> & {
      /** Input type. */
      type?: UndTextFieldElement['type'];
      /** Current value. The `value` attribute also sets the default value that a form reset restores, as on a native input. */
      value?: UndTextFieldElement['value'];
      /** Value restored on form reset (defaults to the initial `value`). */
      defaultValue?: UndTextFieldElement['defaultValue'];
      /** Size of the field. */
      size?: UndTextFieldElement['size'];
      /** Makes the value read-only (still focusable and submitted). */
      readOnly?: UndTextFieldElement['readOnly'];
      /** Placeholder hint. Never a substitute for a label. */
      placeholder?: UndTextFieldElement['placeholder'];
      /** Autofill hint, passed through (WCAG 1.3.5), for example `email` or `name`. */
      autocomplete?: UndTextFieldElement['autocomplete'];
      /** Virtual keyboard hint (`numeric`, `decimal`, `tel`, `email`, ...). */
      inputMode?: UndTextFieldElement['inputMode'];
      /** Label of the virtual keyboard's Enter key (`search`, `next`, `send`, ...). */
      enterKeyHint?: UndTextFieldElement['enterKeyHint'];
      /** Minimum length (native validation). */
      minLength?: UndTextFieldElement['minLength'];
      /** Maximum length (native, counted in UTF-16 code units). */
      maxLength?: UndTextFieldElement['maxLength'];
      /** Pattern the value must match (native validation). */
      pattern?: UndTextFieldElement['pattern'];
      /** Minimum for `type="number"`. */
      min?: UndTextFieldElement['min'];
      /** Maximum for `type="number"`. */
      max?: UndTextFieldElement['max'];
      /** Step for `type="number"`. */
      step?: UndTextFieldElement['step'];
      /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
      label?: UndTextFieldElement['label'];
      /** Help text under the label, referenced by `aria-describedby`. */
      description?: UndTextFieldElement['description'];
      /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
      error?: UndTextFieldElement['error'];
      /** Requires a value before the form submits (native constraint validation). */
      required?: UndTextFieldElement['required'];
      /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
      optional?: UndTextFieldElement['optional'];
      /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
      disabled?: UndTextFieldElement['disabled'];
      /** Name submitted with the form data. */
      name?: UndTextFieldElement['name'];
      'default-value'?: UndTextFieldElement['defaultValue'];
      readonly?: boolean;
      inputmode?: UndTextFieldElement['inputMode'];
      enterkeyhint?: UndTextFieldElement['enterKeyHint'];
      minlength?: UndTextFieldElement['minLength'];
      maxlength?: UndTextFieldElement['maxLength'];
      'oninput'?: (event: InputEvent) => void;
      'onchange'?: (event: Event) => void;
    };
    'und-textarea': Omit<HTMLAttributes<UndTextareaElement>, 'value' | 'defaultValue' | 'default-value' | 'rows' | 'autoResize' | 'auto-resize' | 'resize' | 'readOnly' | 'readonly' | 'placeholder' | 'autocomplete' | 'minLength' | 'minlength' | 'maxLength' | 'maxlength' | 'label' | 'description' | 'error' | 'required' | 'optional' | 'disabled' | 'name'> & {
      /** Current value. The initial value is also the default restored by a form reset, as on a native textarea. */
      value?: UndTextareaElement['value'];
      /** Value restored on form reset (defaults to the initial `value`). */
      defaultValue?: UndTextareaElement['defaultValue'];
      /** Visible rows (the minimum while auto-resizing). */
      rows?: UndTextareaElement['rows'];
      /** Grows the field with its content (up to `--und-textarea-max-height`). */
      autoResize?: UndTextareaElement['autoResize'];
      /** Which directions the user can resize the field in. */
      resize?: UndTextareaElement['resize'];
      /** Makes the value read-only (still focusable and submitted). */
      readOnly?: UndTextareaElement['readOnly'];
      /** Placeholder hint. Never a substitute for a label. */
      placeholder?: UndTextareaElement['placeholder'];
      /** Autofill hint, passed through (WCAG 1.3.5). */
      autocomplete?: UndTextareaElement['autocomplete'];
      /** Minimum length (native validation). */
      minLength?: UndTextareaElement['minLength'];
      /** Maximum length (native, counted in UTF-16 code units). */
      maxLength?: UndTextareaElement['maxLength'];
      /** Visible label text. Rich content (links) can be passed as children instead on choice controls. */
      label?: UndTextareaElement['label'];
      /** Help text under the label, referenced by `aria-describedby`. */
      description?: UndTextareaElement['description'];
      /** Error message. Setting it marks the control invalid (`aria-invalid`, `setCustomValidity`) and shows the message, prefixed with a visually hidden "Error:". Native validation messages are shown automatically after a failed submit and cleared once the value is valid. */
      error?: UndTextareaElement['error'];
      /** Requires a value before the form submits (native constraint validation). */
      required?: UndTextareaElement['required'];
      /** Shows an "(optional)" marker after the label (GOV.UK style). Ignored when `required` is set. */
      optional?: UndTextareaElement['optional'];
      /** Disables the control. A disabled ancestor `<fieldset>` also disables it. */
      disabled?: UndTextareaElement['disabled'];
      /** Name submitted with the form data. */
      name?: UndTextareaElement['name'];
      'default-value'?: UndTextareaElement['defaultValue'];
      'auto-resize'?: boolean;
      readonly?: boolean;
      minlength?: UndTextareaElement['minLength'];
      maxlength?: UndTextareaElement['maxLength'];
      'oninput'?: (event: InputEvent) => void;
      'onchange'?: (event: Event) => void;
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
export const undTagNames = ['und-avatar', 'und-avatar-group', 'und-badge', 'und-button', 'und-card', 'und-checkbox', 'und-dialog', 'und-divider', 'und-drawer', 'und-form-field', 'und-icon-button', 'und-link', 'und-menu', 'und-menu-group', 'und-menu-item', 'und-menu-separator', 'und-popover', 'und-progress', 'und-radio', 'und-radio-group', 'und-skeleton', 'und-slider', 'und-spinner', 'und-switch', 'und-text-field', 'und-textarea', 'und-toast', 'und-toaster', 'und-tooltip', 'und-visually-hidden'] as const;
