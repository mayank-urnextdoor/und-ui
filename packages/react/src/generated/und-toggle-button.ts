'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/toggle-button.js';
import type { UndToggleButton as UndToggleButtonElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndToggleButtonProps
  extends Omit<HTMLAttributes<UndToggleButtonElement>, 'toggle' | 'variant' | 'tone' | 'size' | 'type' | 'disabled' | 'disabledFocusable' | 'loading' | 'loadingLabel' | 'label' | 'name' | 'value' | 'fullWidth' | 'elevation' | 'iconOnly' | 'pressed' | 'href' | 'target' | 'rel' | 'download' | 'command' | 'commandFor' | 'onUndPressedChange'> {
  /** Makes it a toggle button: it exposes `aria-pressed` and flips `pressed` on activation, after a cancelable `und-pressed-change`. */
  toggle?: UndToggleButtonElement['toggle'];
  /** Visual style. */
  variant?: UndToggleButtonElement['variant'];
  /** Color intent. */
  tone?: UndToggleButtonElement['tone'];
  /** Size of the button. */
  size?: UndToggleButtonElement['size'];
  /** Behaviour inside a form, as on a native button. Ignored in link mode. */
  type?: UndToggleButtonElement['type'];
  /** Disables the button. It is removed from the tab order, as natively. */
  disabled?: UndToggleButtonElement['disabled'];
  /** Blocks activation but keeps the button in the tab order (`aria-disabled="true"`), so it can be found and explain why it is unavailable. */
  disabledFocusable?: UndToggleButtonElement['disabledFocusable'];
  /** Shows a spinner, sets `aria-busy` and blocks activation while keeping focus on the button. */
  loading?: UndToggleButtonElement['loading'];
  /** Text announced through a polite live region when `loading` turns on. */
  loadingLabel?: UndToggleButtonElement['loadingLabel'];
  /** Accessible name for icon-only buttons (forwarded as `aria-label` to the inner control). Prefer visible text when you can. */
  label?: UndToggleButtonElement['label'];
  /** Name submitted with the form data when this button submits the form. */
  name?: UndToggleButtonElement['name'];
  /** Value submitted with `name` when this button submits the form. */
  value?: UndToggleButtonElement['value'];
  /** Stretches the button to the inline size of its container. */
  fullWidth?: UndToggleButtonElement['fullWidth'];
  /** Resting elevation for a floating button (such as a floating action button): `low`, `med` or `high` take the matching shadow token. For a floating group, set `elevation` on `und-button-group` instead. */
  elevation?: UndToggleButtonElement['elevation'];
  /** Draws an icon-only button: square, no inline padding, the icon at the icon size of the button size. Name it with `label`. (`und-icon-button` is always icon-only.) */
  iconOnly?: UndToggleButtonElement['iconOnly'];
  /** Pressed state of a toggle button. Setting it also exposes `aria-pressed`. */
  pressed?: UndToggleButtonElement['pressed'];
  /** Renders a native link (`<a href>`) styled as a button. Only http(s), mailto, tel and relative URLs are linked (opt in to more with `setAllowedUrlSchemes()`). */
  href?: UndToggleButtonElement['href'];
  /** Link target (link mode). Any target other than `_self`, `_parent` or `_top` adds `rel="noopener noreferrer"`. */
  target?: UndToggleButtonElement['target'];
  /** Link relationship (link mode). */
  rel?: UndToggleButtonElement['rel'];
  /** Downloads the linked resource, optionally under this file name (link mode). */
  download?: UndToggleButtonElement['download'];
  /** Invoker command run on the `commandfor` element: `show-modal`, `close`, `request-close`, `toggle-popover`, `show-popover`, `hide-popover` or a `--custom` command. */
  command?: UndToggleButtonElement['command'];
  /** Id of the element that `command` acts on, looked up in the button's own tree (document or shadow root). */
  commandFor?: UndToggleButtonElement['commandFor'];
  /** About to change the pressed state. Cancelable. */
  onUndPressedChange?: (event: UndEvent<CustomEvent<{ pressed: boolean }>, UndToggleButtonElement>) => void;
  ref?: Ref<UndToggleButtonElement>;
}

/** A button with a pressed state. */
export function UndToggleButton(props: UndToggleButtonProps): ReactElement {
  const { onUndPressedChange, ...rest } = props;
  return createElement('und-toggle-button', {
    ...rest,
    'onund-pressed-change': onUndPressedChange,
  });
}
