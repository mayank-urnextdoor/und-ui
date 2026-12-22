// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { booleanAttribute, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgZone, Output, inject } from '@angular/core';
import '@und-ui/core/timer.js';
import type { UndTimer as UndTimerElement } from '@und-ui/core';

/** An elapsed-time or countdown timer with start, pause and reset. */
@Component({
  selector: 'und-timer',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UndTimer {
  readonly #el: UndTimerElement = inject<ElementRef<UndTimerElement>>(ElementRef).nativeElement;

  /** `elapsed` counts up from zero; `countdown` counts down from `duration`. */
  @Input()
  set mode(value: UndTimerElement['mode']) {
    this.#el.mode = value;
  }
  get mode(): UndTimerElement['mode'] {
    return this.#el.mode;
  }

  /** Countdown length in seconds. */
  @Input()
  set duration(value: UndTimerElement['duration']) {
    this.#el.duration = value;
  }
  get duration(): UndTimerElement['duration'] {
    return this.#el.duration;
  }

  /** Counts up from this moment (an ISO 8601 string or epoch milliseconds) and starts on its own, so `elapsed` shows the time since then. */
  @Input()
  set startTime(value: UndTimerElement['startTime']) {
    this.#el.startTime = value;
  }
  get startTime(): UndTimerElement['startTime'] {
    return this.#el.startTime;
  }

  /** Text format: `digital` (default, `05:09`), `clock` (`5:09`, `1:05:09`) or `elapsed` (`5m 09s`, `1h 05m`). */
  @Input()
  set format(value: UndTimerElement['format']) {
    this.#el.format = value;
  }
  get format(): UndTimerElement['format'] {
    return this.#el.format;
  }

  /** Starts when connected. */
  @Input({ transform: booleanAttribute })
  set autostart(value: boolean) {
    this.#el.autostart = value;
  }
  get autostart(): UndTimerElement['autostart'] {
    return this.#el.autostart;
  }

  /** Accessible name. */
  @Input()
  set label(value: UndTimerElement['label']) {
    this.#el.label = value;
  }
  get label(): UndTimerElement['label'] {
    return this.#el.label;
  }

  /** Announced when a countdown reaches zero. */
  @Input()
  set completeLabel(value: UndTimerElement['completeLabel']) {
    this.#el.completeLabel = value;
  }
  get completeLabel(): UndTimerElement['completeLabel'] {
    return this.#el.completeLabel;
  }

  /** Speak the time every this many seconds while running (0 never). */
  @Input()
  set announceEvery(value: UndTimerElement['announceEvery']) {
    this.#el.announceEvery = value;
  }
  get announceEvery(): UndTimerElement['announceEvery'] {
    return this.#el.announceEvery;
  }

  /** The displayed second changed. */
  @Output() readonly undTick = new EventEmitter<CustomEvent<unknown>>();
  /** A countdown reached zero. */
  @Output() readonly undComplete = new EventEmitter<CustomEvent<unknown>>();

  constructor() {
    const zone = inject(NgZone);
    this.#el.addEventListener('und-tick', (event) =>
      zone.run(() => this.undTick.emit(event as CustomEvent<unknown>)),
    );
    this.#el.addEventListener('und-complete', (event) =>
      zone.run(() => this.undComplete.emit(event as CustomEvent<unknown>)),
    );
  }
}
