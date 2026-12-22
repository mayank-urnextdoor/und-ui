/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { html, svg, type SVGTemplateResult, type TemplateResult } from 'lit';

const success = svg`<path fill-rule="evenodd" clip-rule="evenodd" d="M12 3a9 9 0 100 18 9 9 0 000-18zm4.06 6.56a.75.75 0 00-1.12-1l-3.94 4.4-1.94-1.94a.75.75 0 00-1.06 1.06l2.5 2.5a.75.75 0 001.09-.03l4.47-5z"/>`;
const error = svg`<path fill-rule="evenodd" clip-rule="evenodd" d="M12 3a9 9 0 100 18 9 9 0 000-18zm-2.47 5.47a.75.75 0 00-1.06 1.06L10.94 12l-2.47 2.47a.75.75 0 101.06 1.06L12 13.06l2.47 2.47a.75.75 0 101.06-1.06L13.06 12l2.47-2.47a.75.75 0 00-1.06-1.06L12 10.94l-2.47-2.47z"/>`;
const warning = svg`<path fill-rule="evenodd" clip-rule="evenodd" d="M10.29 3.86L2.07 19.05A2 2 0 003.78 22h16.44a2 2 0 001.71-2.95L13.71 3.86a2 2 0 00-3.42 0zM12 9a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0112 9zm0 9a1 1 0 100-2 1 1 0 000 2z"/>`;
const stop = svg`<rect x="6" y="6" width="12" height="12" rx="2"/>`;
const chevron = svg`<path d="M6 9l6 6 6-6"/>`;
const microphone = svg`<path d="M12 2a3 3 0 00-3 3v6a3 3 0 006 0V5a3 3 0 00-3-3z"/><path d="M19 10v1a7 7 0 01-14 0v-1"/><path d="M12 18v4m-4 0h8"/>`;

/**
 * Decorative 24-grid glyphs for the chat kit, drawn with `chatIcon()`
 * (stroke 1.5; the status glyphs are solid).
 */
export const CHAT_GLYPHS = {
  check: svg`<path d="M5 13l4 4L19 7"/>`,
  checkDouble: svg`<path d="M2 13l4 4L14 7"/><path d="M9 13l4 4L21 7"/>`,
  clock: svg`<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>`,
  alert: error,
  done: success,
  failed: error,
  success,
  error,
  warning,
  wrench: svg`<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>`,
  chevron,
  arrowUp: svg`<path d="M12 19V5m0 0l-7 7m7-7l7 7"/>`,
  arrowDown: svg`<path d="M12 5v14m0 0l7-7m-7 7l-7-7"/>`,
  mic: microphone,
  stop,
  circleX: svg`<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5l5 5m0-5l-5 5"/>`,
  close: svg`<path d="M6 18L18 6M6 6l12 12"/>`,
} satisfies Record<string, SVGTemplateResult>;

const FILLED = new Set<SVGTemplateResult>([success, error, warning, stop]);

/**
 * A decorative icon, hidden from assistive technology. Written on one line so
 * it adds no whitespace to the text of the element it sits in.
 */
// prettier-ignore
export const chatIcon = (glyph: SVGTemplateResult): TemplateResult =>
  FILLED.has(glyph)
    ? html`<svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">${glyph}</svg>`
    : html`<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${glyph}</svg>`;
