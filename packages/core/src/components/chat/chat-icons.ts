import { html, svg, type SVGTemplateResult, type TemplateResult } from 'lit';

const failed = svg`<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/>`;
const done = svg`<path d="M21.801 10A10 10 0 1 1 17 3.335"/><path d="m9 11 3 3L22 4"/>`;
const chevron = svg`<path d="m6 9 6 6 6-6"/>`;

/**
 * Decorative 24-grid glyphs for the chat kit, drawn with `chatIcon()`.
 * Shapes follow Lucide (ISC licence) at stroke 2, as the neutral theme draws
 * them: check, check-check, clock, circle-check-big, circle-x, triangle-alert,
 * wrench, chevron-down, arrow-up, arrow-down, mic, x.
 */
export const CHAT_GLYPHS = {
  check: svg`<path d="M20 6 9 17l-5-5"/>`,
  checkDouble: svg`<path d="M18 6 7 17l-5-5"/><path d="m22 10-7.5 7.5L13 16"/>`,
  clock: svg`<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>`,
  alert: failed,
  done,
  failed,
  success: done,
  error: failed,
  circleX: failed,
  warning: svg`<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4M12 17h.01"/>`,
  wrench: svg`<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"/>`,
  chevron,
  arrowUp: svg`<path d="m5 12 7-7 7 7M12 19V5"/>`,
  arrowDown: svg`<path d="M12 5v14M19 12l-7 7-7-7"/>`,
  mic: svg`<path d="M12 19v3M19 10v2a7 7 0 0 1-14 0v-2"/><rect x="9" y="2" width="6" height="13" rx="3"/>`,
  close: svg`<path d="M18 6 6 18M6 6l12 12"/>`,
} satisfies Record<string, SVGTemplateResult>;

/**
 * A decorative stroke icon, hidden from assistive technology. Written on one
 * line so it adds no whitespace to the text of the element it sits in.
 */
// prettier-ignore
export const chatIcon = (glyph: SVGTemplateResult): TemplateResult =>
  html`<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${glyph}</svg>`;
