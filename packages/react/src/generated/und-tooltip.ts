'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/tooltip.js';
import type { UndTooltip as UndTooltipElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndTooltipProps
  extends Omit<HTMLAttributes<UndTooltipElement>, 'open' | 'htmlFor' | 'placement' | 'offset' | 'openDelay' | 'closeDelay' | 'disabled' | 'onUndOpenChange'> {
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
  /** The tooltip was shown or hidden. */
  onUndOpenChange?: (event: UndEvent<CustomEvent<{ open: boolean; reason: string }>, UndTooltipElement>) => void;
  ref?: Ref<UndTooltipElement>;
}

/** A text hint shown on hover and keyboard focus. */
export function UndTooltip(props: UndTooltipProps): ReactElement {
  const { onUndOpenChange, ...rest } = props;
  return createElement('und-tooltip', {
    ...rest,
    'onund-open-change': onUndOpenChange,
  });
}
