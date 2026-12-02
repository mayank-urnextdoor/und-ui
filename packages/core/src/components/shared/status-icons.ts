import { html, svg, type SVGTemplateResult, type TemplateResult } from 'lit';

export type StatusTone = 'info' | 'success' | 'warning' | 'danger' | 'neutral';

/** Decorative tone glyphs on the 24 grid (same as `und-alert`). */
export const TONE_GLYPHS: Record<StatusTone, SVGTemplateResult> = {
  info: svg`<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>`,
  neutral: svg`<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>`,
  success: svg`<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.8 2.8L16.5 9.5"/>`,
  warning: svg`<path d="M12 3.5 2.5 20h19z"/><path d="M12 10v4.5M12 17.5v.5"/>`,
  danger: svg`<path d="M8.3 3h7.4L21 8.3v7.4L15.7 21H8.3L3 15.7V8.3z"/><path d="M12 7.5V13M12 16.5v.5"/>`,
};

/** A decorative 24-grid stroke icon (hidden from assistive technology). */
export const strokeIcon = (content: SVGTemplateResult): TemplateResult =>
  html`<svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    ${content}
  </svg>`;

export const CLOSE_GLYPH = svg`<path d="M6 6l12 12M18 6 6 18"/>`;
