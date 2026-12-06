'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/hover-card.js';
import type { UndHoverCard as UndHoverCardElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndHoverCardProps
  extends Omit<HTMLAttributes<UndHoverCardElement>, 'open' | 'htmlFor' | 'placement' | 'offset' | 'openDelay' | 'closeDelay' | 'disabled' | 'label' | 'indication' | 'onUndOpenChange'> {
  /** Whether the card is visible. Set it to show or hide the card from code. */
  open?: UndHoverCardElement['open'];
  /** Id of the trigger element, in the same tree. Defaults to the previous sibling element. */
  htmlFor?: UndHoverCardElement['htmlFor'];
  /** Preferred side; flips when there is not enough room. */
  placement?: UndHoverCardElement['placement'];
  /** Gap between the trigger and the card, in pixels. */
  offset?: UndHoverCardElement['offset'];
  /** Hover delay before showing, in ms. Keyboard focus shows it after the same delay. */
  openDelay?: UndHoverCardElement['openDelay'];
  /** Delay before hiding after the pointer or focus leaves, in ms. */
  closeDelay?: UndHoverCardElement['closeDelay'];
  /** Stops the card from showing. */
  disabled?: UndHoverCardElement['disabled'];
  /** Accessible name of the card (for example "Asha Rao, profile preview"). */
  label?: UndHoverCardElement['label'];
  /** Dashed underline on a plain text trigger, hinting that it opens a card. `auto` (default) marks a trigger that holds only text and is not a link or control; `on` always marks it; `off` never does. A trigger that sets its own `text-decoration` is left alone. */
  indication?: UndHoverCardElement['indication'];
  /** The card was shown or hidden. */
  onUndOpenChange?: (event: UndEvent<CustomEvent<{ open: boolean; reason: string }>, UndHoverCardElement>) => void;
  ref?: Ref<UndHoverCardElement>;
}

/** A preview card shown on hover and keyboard focus. */
export function UndHoverCard(props: UndHoverCardProps): ReactElement {
  const { onUndOpenChange, ...rest } = props;
  return createElement('und-hover-card', {
    ...rest,
    'onund-open-change': onUndOpenChange,
  });
}
