/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';

/**
 * Shadow styles for `und-stepper` and `und-step`. `@und-ui/css` (`.und-stepper`)
 * reads the same custom properties.
 */
export const stepperStyles = css`
  @layer und.components {
    :host {
      display: flex;
      flex-flow: row wrap;
      gap: var(--und-stepper-gap, var(--und-space-1, 0.25rem));
      margin: 0;
      padding: 0;
    }

    /* A wrapping column sizes each step before stretching it, which leaves
       phantom space under steps holding wide content. */
    :host([orientation='vertical']) {
      flex-flow: column nowrap;
    }

    :host([indicator-position='on-track']) {
      gap: 0;
    }

    :host([hidden]) {
      display: none;
    }

    :host([collapsed]) {
      position: relative;
      flex-wrap: nowrap;
      padding-block-start: calc(
        var(--und-stepper-rail-width, 0.25rem) + var(--und-space-2, 0.5rem)
      );
    }

    .rails {
      position: absolute;
      inset-block-start: 0;
      inset-inline: 0;
      display: flex;
      gap: var(--und-space-1, 0.25rem);
    }

    .rail {
      flex: 1;
      block-size: var(--und-stepper-rail-width, 0.25rem);
      border-radius: var(--und-radius-full, 9999px);
      background: color-mix(in srgb, var(--und-fg-default, #000) 8%, transparent);
    }

    .rail.on {
      background: var(--und-color-neutral, #1b1b1b);
    }

    .nav {
      position: absolute;
      inset-block-start: 50%;
      display: grid;
      place-items: center;
      inline-size: var(--und-size-element-sm, 1.75rem);
      block-size: var(--und-size-element-sm, 1.75rem);
      padding: 0;
      border: 0;
      border-radius: var(--und-radius-element, 0.5rem);
      background: transparent;
      color: var(--und-fg-default, #1a1d21);
      cursor: pointer;
    }

    .nav:disabled {
      opacity: var(--und-disabled-opacity, 0.55);
      cursor: default;
    }

    .nav.prev {
      inset-inline-start: 0;
    }

    .nav.next {
      inset-inline-end: 0;
    }

    .nav svg {
      inline-size: 1rem;
      block-size: 1rem;
      fill: none;
      stroke: currentcolor;
      stroke-width: 1.5;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    :host(:dir(rtl)) .nav svg {
      transform: scaleX(-1);
    }
  }
`;

export const stepStyles = css`
  @layer und.components {
    :host {
      --_rail: color-mix(in srgb, var(--und-fg-default, #000) 8%, transparent);
      --_mark: var(--und-color-neutral, #1b1b1b);

      box-sizing: border-box;
      display: block;
      flex: 1 1 var(--und-step-min-inline-size, 0);
      min-inline-size: 0;
      position: relative;
      padding-block-start: calc(var(--und-stepper-rail-width, 0.25rem) + 2px);
      color: var(--und-fg-muted, #474747);
      font-size: var(--und-text-label-md-size, 0.875rem);
      line-height: 1.4286;
    }

    :host([hidden]),
    :host([hidden-step]) {
      display: none;
    }

    :host([orientation='vertical']) {
      flex: none;
      padding-block: 0;
      padding-inline-start: calc(var(--und-stepper-rail-width, 0.25rem) + 2px);
    }

    :host::before {
      content: '';
      position: absolute;
      inset-block-start: 0;
      inset-inline: 0;
      block-size: var(--und-stepper-rail-width, 0.25rem);
      border-radius: var(--und-radius-full, 9999px);
      background: var(--_rail);
    }

    :host([orientation='vertical'])::before {
      inset-block: 0;
      inset-inline: 0 auto;
      inline-size: var(--und-stepper-rail-width, 0.25rem);
      block-size: auto;
    }

    :host([collapsed-host])::before,
    :host([on-track])::before {
      display: none;
    }

    :host([on-track]) {
      padding: 0;
    }

    :host([collapsed-host]) {
      padding-block-start: calc(var(--und-stepper-rail-width, 0.25rem) + 2px);
      padding-inline: var(--und-size-element-sm, 1.75rem);
    }

    :host([collapsed-host]) .control {
      justify-content: center;
      text-align: center;
    }

    :host([collapsed-host]) .text {
      align-items: center;
    }

    :host([state='complete']),
    :host([state='current']),
    :host([state='error']) {
      --_rail: var(--und-color-neutral, #1b1b1b);
    }

    :host([state='current']),
    :host([state='error']) {
      color: var(--und-fg-default, #000);
    }

    :host([status='success']),
    :host([status='accent']) {
      color: var(--und-fg-default, #000);
    }

    .control {
      box-sizing: border-box;
      display: flex;
      gap: var(--und-space-2, 0.5rem);
      align-items: flex-start;
      inline-size: 100%;
      margin: 0;
      padding: var(--und-space-2, 0.5rem);
      border: 0;
      border-radius: var(--und-radius-element, 0.625rem);
      background: transparent;
      color: inherit;
      font: inherit;
      text-align: start;
    }

    button.control {
      cursor: pointer;
    }

    button.control:hover {
      background: var(--und-bg-hover, rgb(0 0 0 / 5%));
    }

    button.control:focus-visible {
      outline: var(--und-focus-ring-width, 2px) solid var(--und-focus-ring-color, #4b4dd5);
      outline-offset: var(--und-focus-ring-offset, 2px);
    }

    .marker {
      box-sizing: border-box;
      display: inline-grid;
      flex: none;
      place-items: center;
      inline-size: var(--und-step-marker-size, 1rem);
      block-size: var(--und-step-marker-size, 1rem);
      margin-block-start: 2px;
      border-radius: 50%;
      background: var(--und-bg-canvas, #f1f1f1);
      color: var(--und-fg-muted, #474747);
      font-size: 0.625rem;
      font-variant-numeric: tabular-nums;
      font-weight: var(--und-font-weight-semibold, 600);
      line-height: 1;
    }

    :host([indicator='number'][state='complete']) .marker,
    :host([indicator='number'][state='current']) .marker {
      background: var(--und-color-neutral, #1b1b1b);
      color: var(--und-color-on-neutral, #fff);
    }

    :host([indicator='auto']) .marker:has(.icon),
    :host(:not([indicator])) .marker:has(.icon),
    .marker:has(slot) {
      background: transparent;
      color: var(--_mark);
    }

    ::slotted([slot='indicator']) {
      inline-size: 1rem;
      block-size: 1rem;
    }

    .icon {
      inline-size: 1rem;
      block-size: 1rem;
      fill: none;
      stroke: currentcolor;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    .icon .fill {
      fill: currentcolor;
      stroke: none;
    }

    .icon .stroke {
      stroke-width: 2;
    }

    .icon .check {
      stroke: var(--und-bg-canvas, #f1f1f1);
      stroke-width: 1.6;
    }

    .icon.ring {
      stroke-width: 1.4;
    }

    :host([status='success']) .marker:has(.icon) {
      color: var(--und-status-success-fg, #2f7d33);
    }

    :host([status='error']) .marker:has(.icon) {
      color: var(--und-status-danger-fg, #c9303a);
    }

    .text {
      display: flex;
      flex-direction: column;
      min-inline-size: 0;
    }

    :host([on-track]) .text {
      gap: 2px;
    }

    .head {
      display: flex;
      align-items: baseline;
      gap: var(--und-space-2, 0.5rem);
    }

    .label {
      font-weight: var(--und-font-weight-normal, 400);
      overflow-wrap: anywhere;
    }

    :host([state='current']) .label,
    :host([status='accent']) .label {
      font-weight: var(--und-font-weight-semibold, 600);
    }

    .optional {
      display: inline-flex;
      gap: var(--und-space-2, 0.5rem);
      color: var(--und-fg-muted, #474747);
    }

    .description {
      color: var(--und-fg-muted, #474747);
      font-size: var(--und-text-caption-size, 0.75rem);
      line-height: calc(4 / 3);
      overflow-wrap: anywhere;
    }

    .description:empty {
      display: none;
    }

    .content {
      padding-inline: var(--und-space-2, 0.5rem);
    }

    .content:not(:has(::slotted(*))) {
      display: none;
    }

    ::slotted([slot='content']) {
      display: block;
      padding-block-start: var(--und-space-2, 0.5rem);
      padding-inline-start: calc(1rem + var(--und-space-2, 0.5rem));
    }

    .status {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      margin: -1px;
      padding: 0;
      border: 0;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }

    /* On-track: indicators joined by a connector line. */
    .track {
      display: flex;
      flex: none;
      align-items: center;
    }

    .seg {
      flex: 1;
      background: color-mix(in srgb, var(--und-fg-default, #000) 8%, transparent);
    }

    .seg[hidden] {
      visibility: hidden;
      display: block;
    }

    :host([state='complete']) .seg.before,
    :host([state='current']) .seg.before,
    :host([state='complete']) .seg.after {
      background: var(--und-color-neutral, #1b1b1b);
    }

    :host([on-track][orientation='horizontal']) .control {
      flex-direction: column;
      align-items: stretch;
      gap: var(--und-space-2, 0.5rem);
    }

    :host([on-track][orientation='horizontal']) .track .seg {
      block-size: var(--und-stepper-rail-width, 0.25rem);
    }

    :host([on-track][orientation='horizontal']) .marker {
      margin: 0 0 0 0;
    }

    :host([on-track][orientation='horizontal']) .text {
      align-items: center;
      text-align: center;
    }

    :host([on-track][orientation='vertical']) .track {
      flex-direction: column;
      align-self: stretch;
      margin-block: calc(-1 * var(--und-space-2, 0.5rem));
    }

    :host([on-track][orientation='vertical']) .track .seg {
      inline-size: var(--und-stepper-rail-width, 0.25rem);
    }

    :host([on-track][orientation='vertical']) .seg.before {
      flex: none;
      block-size: var(--und-space-2, 0.5rem);
    }

    :host([on-track][orientation='vertical']) .marker {
      margin: 0;
    }

    @media (pointer: coarse) {
      button.control {
        min-block-size: var(--und-target-min-coarse, 44px);
      }
    }

    @media (forced-colors: active) {
      :host::before,
      .seg {
        background: CanvasText;
      }

      :host([state='complete'])::before,
      :host([state='current'])::before {
        background: Highlight;
      }

      .marker {
        forced-color-adjust: none;
        color: CanvasText;
      }

      :host([state='complete']) .marker,
      :host([state='current']) .marker,
      :host([indicator='auto'][state='complete']) .marker:has(.icon),
      :host([indicator='auto'][state='current']) .marker:has(.icon) {
        color: Highlight;
      }

      .icon .check {
        stroke: Canvas;
      }

      button.control:focus-visible {
        outline-color: Highlight;
      }
    }
  }
`;
