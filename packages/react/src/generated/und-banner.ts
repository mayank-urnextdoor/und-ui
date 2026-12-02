'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/banner.js';
import type { UndBanner as UndBannerElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndBannerProps
  extends Omit<HTMLAttributes<UndBannerElement>, 'tone' | 'live' | 'dismissible' | 'sticky' | 'label' | 'dismissLabel' | 'onUndDismiss'> {
  /** Color intent and default icon. */
  tone?: UndBannerElement['tone'];
  /** Live region behaviour. `off` for a banner that is there on load; `polite` (role `status`) or `assertive` (role `alert`) for one that appears or changes later. A live banner is not also a region. */
  live?: UndBannerElement['live'];
  /** Shows a dismiss button; pressing it fires `und-dismiss` and hides the banner. */
  dismissible?: UndBannerElement['dismissible'];
  /** Keeps the banner at the top of its scroll container while scrolling. */
  sticky?: UndBannerElement['sticky'];
  /** Makes the banner a named region (`role="region"`) so it is listed among the page landmarks. Leave it out for a short-lived banner. */
  label?: UndBannerElement['label'];
  /** Accessible name of the dismiss button (localise it). */
  dismissLabel?: UndBannerElement['dismissLabel'];
  /** Before the banner hides after the dismiss button is pressed. Cancelable: call `preventDefault()` to keep it visible. */
  onUndDismiss?: (event: UndEvent<CustomEvent<unknown>, UndBannerElement>) => void;
  ref?: Ref<UndBannerElement>;
}

/** A full-width, page-level message bar. */
export function UndBanner(props: UndBannerProps): ReactElement {
  const { onUndDismiss, ...rest } = props;
  return createElement('und-banner', {
    ...rest,
    'onund-dismiss': onUndDismiss,
  });
}
