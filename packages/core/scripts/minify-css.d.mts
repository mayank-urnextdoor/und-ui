/** Minifies one literal chunk of CSS (the text between interpolations). */
export function minifyCss(text: string): string;

/** Rewrites every css`...` template in `source`. */
export function minifyCssTemplates(source: string): string;
