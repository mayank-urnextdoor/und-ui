// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
// Solid 2: plain keys set attributes, `prop:` keys set properties, and
// `on` + capitalised event name (`onUnd-change`) listens to `und-change`.
import type { JSX } from '@solidjs/web/jsx-runtime';
import type { UndAvatar as UndAvatarElement, UndAvatarGroup as UndAvatarGroupElement, UndBadge as UndBadgeElement, UndButton as UndButtonElement, UndCard as UndCardElement, UndDivider as UndDividerElement, UndIconButton as UndIconButtonElement, UndLink as UndLinkElement, UndProgress as UndProgressElement, UndSkeleton as UndSkeletonElement, UndSpinner as UndSpinnerElement, UndVisuallyHidden as UndVisuallyHiddenElement } from '@und-ui/core';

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
      'und-divider': JSX.HTMLAttributes<UndDividerElement> & {
        /** Direction of the line. */
        orientation?: UndDividerElement['orientation'];
        'prop:orientation'?: UndDividerElement['orientation'];
        /** Purely visual: hides the divider from assistive technology. */
        decorative?: boolean;
        'prop:decorative'?: UndDividerElement['decorative'];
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
      'und-visually-hidden': JSX.HTMLAttributes<UndVisuallyHiddenElement> & {
        /** Show the content while something inside it has focus (skip links). */
        focusable?: boolean;
        'prop:focusable'?: UndVisuallyHiddenElement['focusable'];
      };
    }
  }
}

/** Tag names of every UND UI element. */
export const undTagNames = ['und-avatar', 'und-avatar-group', 'und-badge', 'und-button', 'und-card', 'und-divider', 'und-icon-button', 'und-link', 'und-progress', 'und-skeleton', 'und-spinner', 'und-visually-hidden'] as const;
