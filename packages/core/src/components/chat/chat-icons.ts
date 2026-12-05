import { html, svg, type SVGTemplateResult, type TemplateResult } from 'lit';

/**
 * Decorative 24-grid glyphs for the chat kit, drawn with `chatIcon()`.
 * Shapes follow Lucide (ISC licence): check, check-check, clock,
 * circle-alert, circle-check, circle-x, wrench, chevron-down, arrow-up,
 * arrow-down, mic.
 */
export const CHAT_GLYPHS = {
  check: svg`<path d="M20 6 9 17l-5-5"/>`,
  checkDouble: svg`<path d="M18 6 7 17l-5-5"/><path d="m22 10-7.5 7.5L13 16"/>`,
  clock: svg`<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>`,
  alert: svg`<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>`,
  done: svg`<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>`,
  failed: svg`<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/>`,
  wrench: svg`<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94z"/>`,
  chevron: svg`<path d="m6 9 6 6 6-6"/>`,
  arrowUp: svg`<path d="m5 12 7-7 7 7M12 19V5"/>`,
  arrowDown: svg`<path d="M12 5v14M19 12l-7 7-7-7"/>`,
  mic: svg`<path d="M12 19v3M19 10v2a7 7 0 0 1-14 0v-2"/><rect x="9" y="2" width="6" height="13" rx="3"/>`,
} satisfies Record<string, SVGTemplateResult>;

/**
 * A decorative stroke icon, hidden from assistive technology. Written on one
 * line so it adds no whitespace to the text of the element it sits in.
 */
// prettier-ignore
export const chatIcon = (glyph: SVGTemplateResult): TemplateResult =>
  html`<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${glyph}</svg>`;
