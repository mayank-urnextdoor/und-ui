'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/popover.js';
import type { UndPopover as UndPopoverElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndPopoverProps
  extends Omit<HTMLAttributes<UndPopoverElement>, 'open' | 'placement' | 'offset' | 'htmlFor' | 'mode' | 'label' | 'padding' | 'width' | 'onUndOpenChange' | 'onUndAfterOpen' | 'onUndAfterClose'> {
  /** Whether the popover is open. Mirrors the native popover state. */
  open?: UndPopoverElement['open'];
  /** Preferred side and alignment relative to the trigger. It flips when there is not enough room. A bare side (`bottom`) lines the popover up with the trigger's start edge, `-end` with its end edge and `-center` centres it; start and end follow the text direction. */
  placement?: UndPopoverElement['placement'];
  /** Gap between the trigger and the popover, in pixels. */
  offset?: UndPopoverElement['offset'];
  /** Id of the trigger in the same tree. The trigger becomes a native popover invoker (it toggles the popover and exposes `aria-expanded`). Without it, the first `[popovertarget]` or `[commandfor]` pointing at the popover is used. */
  htmlFor?: UndPopoverElement['htmlFor'];
  /** `auto` (default): light dismiss (Escape, outside click) and one auto popover open at a time. `manual`: only explicit actions open and close it. */
  mode?: UndPopoverElement['mode'];
  /** Accessible name of the popover (it is exposed as a non-modal dialog). */
  label?: UndPopoverElement['label'];
  /** Inner padding as a spacing-scale step: `0`, `1`, `2`, `3` (default, 0.75rem), `4`, `5`, `6` or `8`. Use `0` for edge-to-edge content. */
  padding?: UndPopoverElement['padding'];
  /** Fixed inline size: a CSS length (`18rem`) or a number of pixels. It is still capped to the viewport. Without it the popover fits its content. */
  width?: UndPopoverElement['width'];
  /** The popover is about to open or close. Cancelable only when opening. */
  onUndOpenChange?: (event: UndEvent<CustomEvent<{ open: boolean; reason: string }>, UndPopoverElement>) => void;
  /** The popover opened and its entry animation finished. */
  onUndAfterOpen?: (event: UndEvent<CustomEvent<undefined>, UndPopoverElement>) => void;
  /** The popover closed and its exit animation finished. */
  onUndAfterClose?: (event: UndEvent<CustomEvent<undefined>, UndPopoverElement>) => void;
  ref?: Ref<UndPopoverElement>;
}

/** A floating panel anchored to a trigger. */
export function UndPopover(props: UndPopoverProps): ReactElement {
  const { onUndOpenChange, onUndAfterOpen, onUndAfterClose, ...rest } = props;
  return createElement('und-popover', {
    ...rest,
    'onund-open-change': onUndOpenChange,
    'onund-after-open': onUndAfterOpen,
    'onund-after-close': onUndAfterClose,
  });
}
