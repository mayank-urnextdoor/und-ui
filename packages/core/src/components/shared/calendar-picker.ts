/**
 * The calendar button and its popover, shared by `und-date-input` and
 * `und-date-range-input`. The popover is a native `popover="auto"` element in
 * the field's light DOM (ADR 0002), named as a dialog, holding an
 * `und-calendar`. The button is a native popover invoker, so a click on it
 * while the popover is open closes it instead of closing and reopening it.
 * Focus moves into the calendar on open and returns to the field on close.
 */
import type { ReactiveController, ReactiveControllerHost } from 'lit';
import { PositionerController } from '../../controllers/positioner.js';
import { containsComposed, deepActiveElement } from '../../utils/ssr-safe.js';
import { createPart } from '../form-field/field-helpers.js';
import type { CalendarChangeDetail, UndCalendar } from '../calendar/calendar.js';
import { getDateStrings } from './date-strings.js';

type Host = ReactiveControllerHost & HTMLElement;

export interface CalendarPickerOptions {
  /** The element the popover is placed against. */
  getAnchor: () => Element | null;
  getDirection: () => 'ltr' | 'rtl';
  /** Accessible name of the button and of the dialog. */
  getLabel: () => string;
  /** Copies the field's state into the calendar before it opens. */
  configure: (calendar: UndCalendar) => void;
  /** A date was chosen. Return `true` when the choice is final (the popover then closes). */
  onChange: (detail: CalendarChangeDetail) => boolean;
  /** A preset with `data-start` and `data-end` was activated. */
  onPreset?: (start: string, end: string) => void;
}

const SVG = 'http://www.w3.org/2000/svg';
const ICON =
  'M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z';

function createIcon(): SVGElement {
  const svg = document.createElementNS(SVG, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  const path = document.createElementNS(SVG, 'path');
  path.setAttribute('d', ICON);
  svg.append(path);
  return svg;
}

export class CalendarPicker implements ReactiveController {
  readonly #host: Host;
  readonly #options: CalendarPickerOptions;
  readonly #positioner: PositionerController;
  button!: HTMLButtonElement;
  popover!: HTMLElement;
  presets!: HTMLElement;
  calendar!: UndCalendar;
  /** Where focus goes on close: the element that was focused when it opened (the button on a click). */
  #returnTo: HTMLElement | null = null;

  constructor(host: Host, options: CalendarPickerOptions) {
    this.#host = host;
    this.#options = options;
    this.#positioner = new PositionerController(host, {
      getAnchor: options.getAnchor,
      getFloating: () => this.popover ?? null,
      getDirection: options.getDirection,
      placement: 'bottom-start',
      offset: 4,
    });
    host.addController(this);
  }

  get isOpen(): boolean {
    return Boolean(this.popover?.matches(':popover-open'));
  }

  hostConnected(): void {
    // Elements are created once, in `build()`.
  }

  /** Creates the button and the popover (the caller places them). */
  build(): { button: HTMLButtonElement; popover: HTMLElement } {
    const button = createPart('button', 'und-date-field__button', 'calendar-button');
    button.type = 'button';
    button.setAttribute('aria-haspopup', 'dialog');
    button.setAttribute('aria-expanded', 'false');
    button.append(createIcon());
    const popover = createPart('div', 'und-date-field__popover', 'popover');
    popover.popover = 'auto';
    popover.setAttribute('role', 'dialog');
    const presets = createPart('div', 'und-date-field__presets', 'presets');
    const calendar = document.createElement('und-calendar') as UndCalendar;
    popover.append(presets, calendar);
    button.popoverTargetElement = popover;
    this.button = button;
    this.popover = popover;
    this.presets = presets;
    this.calendar = calendar;
    popover.addEventListener('beforetoggle', this.#onBeforeToggle);
    popover.addEventListener('toggle', this.#onToggle);
    popover.addEventListener('focusout', this.#onFocusOut);
    popover.addEventListener('click', this.#onPresetClick);
    calendar.addEventListener('und-change', this.#onChange);
    calendar.addEventListener('und-view-change', (event) => event.stopPropagation());
    this.refreshLabels();
    return { button, popover };
  }

  /** Re-applies the accessible names (call when the label or strings change). */
  refreshLabels(): void {
    const label = this.#options.getLabel() || getDateStrings().chooseDate;
    this.button.setAttribute('aria-label', label);
    this.popover.setAttribute('aria-label', label);
  }

  setDisabled(disabled: boolean): void {
    this.button.disabled = disabled;
    if (disabled) this.close();
  }

  open(): void {
    if (this.isOpen || this.button.disabled) return;
    this.popover.showPopover({ source: this.button } as ShowPopoverOptions);
  }

  close(): void {
    if (this.isOpen) this.popover.hidePopover();
  }

  hostDisconnected(): void {
    this.#positioner.stop();
  }

  #onBeforeToggle = (event: Event): void => {
    if ((event as Event & { newState?: string }).newState === 'open') {
      const active = deepActiveElement();
      this.#returnTo =
        active instanceof HTMLElement && containsComposed(this.#host, active)
          ? active
          : this.button;
      this.#options.configure(this.calendar);
      this.calendar.resetView();
    }
  };

  #onToggle = (event: Event): void => {
    const open = (event as Event & { newState?: string }).newState === 'open';
    this.button.setAttribute('aria-expanded', String(open));
    if (open) {
      void this.#positioner.start();
      void this.calendar.focusDay();
      return;
    }
    this.#positioner.stop();
    const active = deepActiveElement();
    // Focus that was inside the popover (now hidden) would fall to the page.
    if (!active || active === document.body || containsComposed(this.popover, active)) {
      this.#focusReturn();
    }
  };

  #onFocusOut = (event: FocusEvent): void => {
    const next = event.relatedTarget;
    if (!(next instanceof Node) || containsComposed(this.popover, next) || next === this.button) {
      return;
    }
    this.close();
  };

  #onChange = (event: Event): void => {
    const detail = (event as CustomEvent<CalendarChangeDetail>).detail;
    // The field reports its own `und-change`; the calendar's events stay inside.
    event.stopPropagation();
    if (this.#options.onChange(detail)) {
      this.close();
      this.#focusReturn();
    }
  };

  #focusReturn(): void {
    const target = this.#returnTo?.isConnected ? this.#returnTo : this.button;
    if (!target.hasAttribute('disabled')) target.focus();
  }

  #onPresetClick = (event: Event): void => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const preset = target.closest<HTMLElement>('[data-start][data-end]');
    if (!preset || !this.presets.contains(preset) || !this.#options.onPreset) return;
    this.#options.onPreset(preset.dataset.start ?? '', preset.dataset.end ?? '');
    this.close();
    this.#focusReturn();
  };
}
