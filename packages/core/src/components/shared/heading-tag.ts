import { html, type TemplateResult } from 'lit';

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

/** Clamps anything to a valid heading level (2 for junk). */
export function toHeadingLevel(value: unknown): HeadingLevel {
  const n = Math.trunc(Number(value));
  return n >= 1 && n <= 6 ? (n as HeadingLevel) : 2;
}

/**
 * Renders a real `<h1>` to `<h6>` (a static template per level, so no
 * template string is ever parsed at runtime).
 */
export function headingTag(
  level: HeadingLevel,
  className: string,
  part: string,
  content: TemplateResult,
): TemplateResult {
  switch (level) {
    case 1:
      return html`<h1 part=${part} class=${className}>${content}</h1>`;
    case 3:
      return html`<h3 part=${part} class=${className}>${content}</h3>`;
    case 4:
      return html`<h4 part=${part} class=${className}>${content}</h4>`;
    case 5:
      return html`<h5 part=${part} class=${className}>${content}</h5>`;
    case 6:
      return html`<h6 part=${part} class=${className}>${content}</h6>`;
    default:
      return html`<h2 part=${part} class=${className}>${content}</h2>`;
  }
}
