// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
// Svelte 5 sets props on custom elements as properties when the element
// defines them, so both camelCase properties and kebab-case attributes are typed.
import type { HTMLAttributes } from 'svelte/elements';
import type { UndAvatar as UndAvatarElement, UndAvatarGroup as UndAvatarGroupElement, UndBadge as UndBadgeElement, UndButton as UndButtonElement, UndCard as UndCardElement, UndDivider as UndDividerElement, UndIconButton as UndIconButtonElement, UndLink as UndLinkElement, UndProgress as UndProgressElement, UndSkeleton as UndSkeletonElement, UndSpinner as UndSpinnerElement, UndVisuallyHidden as UndVisuallyHiddenElement } from '@und-ui/core';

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
    'und-divider': Omit<HTMLAttributes<UndDividerElement>, 'orientation' | 'decorative'> & {
      /** Direction of the line. */
      orientation?: UndDividerElement['orientation'];
      /** Purely visual: hides the divider from assistive technology. */
      decorative?: UndDividerElement['decorative'];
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
    'und-visually-hidden': Omit<HTMLAttributes<UndVisuallyHiddenElement>, 'focusable'> & {
      /** Show the content while something inside it has focus (skip links). */
      focusable?: UndVisuallyHiddenElement['focusable'];
    };
  }
}

/** Tag names of every UND UI element. */
export const undTagNames = ['und-avatar', 'und-avatar-group', 'und-badge', 'und-button', 'und-card', 'und-divider', 'und-icon-button', 'und-link', 'und-progress', 'und-skeleton', 'und-spinner', 'und-visually-hidden'] as const;
