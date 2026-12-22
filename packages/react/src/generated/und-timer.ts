'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/timer.js';
import type { UndTimer as UndTimerElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndTimerProps
  extends Omit<HTMLAttributes<UndTimerElement>, 'mode' | 'duration' | 'startTime' | 'format' | 'autostart' | 'label' | 'completeLabel' | 'announceEvery' | 'onUndTick' | 'onUndComplete'> {
  /** `elapsed` counts up from zero; `countdown` counts down from `duration`. */
  mode?: UndTimerElement['mode'];
  /** Countdown length in seconds. */
  duration?: UndTimerElement['duration'];
  /** Counts up from this moment (an ISO 8601 string or epoch milliseconds) and starts on its own, so `elapsed` shows the time since then. */
  startTime?: UndTimerElement['startTime'];
  /** Text format: `digital` (default, `05:09`), `clock` (`5:09`, `1:05:09`) or `elapsed` (`5m 09s`, `1h 05m`). */
  format?: UndTimerElement['format'];
  /** Starts when connected. */
  autostart?: UndTimerElement['autostart'];
  /** Accessible name. */
  label?: UndTimerElement['label'];
  /** Announced when a countdown reaches zero. */
  completeLabel?: UndTimerElement['completeLabel'];
  /** Speak the time every this many seconds while running (0 never). */
  announceEvery?: UndTimerElement['announceEvery'];
  /** The displayed second changed. */
  onUndTick?: (event: UndEvent<CustomEvent<unknown>, UndTimerElement>) => void;
  /** A countdown reached zero. */
  onUndComplete?: (event: UndEvent<CustomEvent<unknown>, UndTimerElement>) => void;
  ref?: Ref<UndTimerElement>;
}

/** An elapsed-time or countdown timer with start, pause and reset. */
export function UndTimer(props: UndTimerProps): ReactElement {
  const { onUndTick, onUndComplete, ...rest } = props;
  return createElement('und-timer', {
    ...rest,
    'onund-tick': onUndTick,
    'onund-complete': onUndComplete,
  });
}
