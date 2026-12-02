import { unsafeCSS, type CSSResult } from 'lit';

/**
 * Languages written in Indic scripts. Vowel signs and nukta hang below the
 * baseline and matras sit above the headline, so these need a taller line
 * than Latin (`--und-text-*-lh-indic` tokens; research 02 §2).
 */
export const INDIC_LANGUAGES = [
  'hi',
  'mr',
  'ne',
  'bn',
  'gu',
  'pa',
  'ta',
  'te',
  'kn',
  'ml',
  'or',
  'as',
  'sa',
  'kok',
] as const;

const LANG_LIST = INDIC_LANGUAGES.map((lang) => `:lang(${lang})`).join(', ');

/**
 * Shadow styles that switch `line-height` to `var(--_lh-indic)` for `selector`
 * when the host (or any ancestor) is in an Indic language. The caller defines
 * `--_lh-indic` next to its latin `--_lh`. Constant input only: nothing here
 * comes from the page.
 */
export function indicLineHeight(selector: string): CSSResult {
  return unsafeCSS(`:host(:is(${LANG_LIST})) ${selector} { line-height: var(--_lh-indic); }`);
}
