'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/button.js';
import type { UndButton as UndButtonElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndButtonProps
  extends Omit<HTMLAttributes<UndButtonElement>, 'variant' | 'tone' | 'size' | 'type' | 'disabled' | 'disabledFocusable' | 'loading' | 'loadingLabel' | 'label' | 'name' | 'value' | 'fullWidth' | 'elevation' | 'iconOnly' | 'toggle' | 'pressed' | 'href' | 'target' | 'rel' | 'download' | 'command' | 'commandFor' | 'onUndPressedChange'> {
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
  /** Resting elevation for a floating button (such as a floating action button): `low`, `med` or `high` take the matching shadow token. For a floating group, set `elevation` on `und-button-group` instead. */
  elevation?: UndButtonElement['elevation'];
  /** Draws an icon-only button: square, no inline padding, the icon at the icon size of the button size. Name it with `label`. (`und-icon-button` is always icon-only.) */
  iconOnly?: UndButtonElement['iconOnly'];
  /** Makes it a toggle button: it exposes `aria-pressed` and flips `pressed` on activation, after a cancelable `und-pressed-change`. */
  toggle?: UndButtonElement['toggle'];
  /** Pressed state of a toggle button. Setting it also exposes `aria-pressed`. */
  pressed?: UndButtonElement['pressed'];
  /** Renders a native link (`<a href>`) styled as a button. Only http(s), mailto, tel and relative URLs are linked (opt in to more with `setAllowedUrlSchemes()`). */
  href?: UndButtonElement['href'];
  /** Link target (link mode). Any target other than `_self`, `_parent` or `_top` adds `rel="noopener noreferrer"`. */
  target?: UndButtonElement['target'];
  /** Link relationship (link mode). */
  rel?: UndButtonElement['rel'];
  /** Downloads the linked resource, optionally under this file name (link mode). */
  download?: UndButtonElement['download'];
  /** Invoker command run on the `commandfor` element: `show-modal`, `close`, `request-close`, `toggle-popover`, `show-popover`, `hide-popover` or a `--custom` command. */
  command?: UndButtonElement['command'];
  /** Id of the element that `command` acts on, looked up in the button's own tree (document or shadow root). */
  commandFor?: UndButtonElement['commandFor'];
  /** A toggle button is about to change its pressed state. Cancelable: `preventDefault()` keeps the current state (controlled mode). */
  onUndPressedChange?: (event: UndEvent<CustomEvent<{ pressed: boolean }>, UndButtonElement>) => void;
  ref?: Ref<UndButtonElement>;
}

/** Triggers an action, submits a form, or navigates (with `href`). */
export function UndButton(props: UndButtonProps): ReactElement {
  const { onUndPressedChange, ...rest } = props;
  return createElement('und-button', {
    ...rest,
    'onund-pressed-change': onUndPressedChange,
  });
}
