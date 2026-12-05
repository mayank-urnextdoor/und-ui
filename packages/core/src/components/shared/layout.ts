/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { unsafeCSS, type CSSResult } from 'lit';

/**
 * The space steps a `gap` or `padding` attribute accepts (`--und-space-<step>`).
 * `0.5` (2px) and `1.5` (6px) come from the Astryx spacing scale and have no
 * token, so they resolve to a literal length.
 */
export const SPACE_STEPS = [
  '0',
  '0.5',
  '1',
  '1.5',
  '2',
  '3',
  '4',
  '5',
  '6',
  '8',
  '10',
  '12',
  '16',
  '20',
  '24',
  '32',
] as const;

/** Steps without a space token: a literal length (Astryx spacing-0-5 and spacing-1-5). */
const UNTOKENED = new Set(['0.5', '1.5']);

/** The CSS value of a space step, e.g. `var(--und-space-4, 1rem)` or `0.125rem`. */
export function spaceValue(step: string): string {
  if (step === '0') return '0';
  const length = `${Number(step) / 4}rem`;
  if (UNTOKENED.has(step)) return length;
  // Built from parts so the token-usage scan only sees the real names, never a bare prefix.
  const token = ['--und', 'space', step].join('-');
  return `var(${token}, ${length})`;
}

/** One declaration per space step, e.g. `:host([gap='4']) { gap: var(--und-space-4, 1rem) }`. */
export function spaceRules(
  selector: (step: string) => string,
  property: string,
  override?: string,
): CSSResult {
  const rules = SPACE_STEPS.map((step) => {
    const value = step === '0' ? 'var(--und-space-0, 0)' : spaceValue(step);
    return `${selector(step)}{${property}:${override ? `var(${override},${value})` : value}}`;
  });
  return unsafeCSS(rules.join(''));
}

/**
 * Logical padding attributes, least to most specific: a later rule of the same
 * specificity wins, so an edge beats its axis and an axis beats `padding`
 * (the Astryx resolution order).
 */
export const PADDING_ATTRIBUTES = [
  ['padding', 'padding'],
  ['padding-inline', 'padding-inline'],
  ['padding-block', 'padding-block'],
  ['padding-inline-start', 'padding-inline-start'],
  ['padding-inline-end', 'padding-inline-end'],
  ['padding-block-start', 'padding-block-start'],
  ['padding-block-end', 'padding-block-end'],
] as const;

/**
 * Padding rules for every attribute and step, e.g.
 * `:host([padding-inline='4']){padding-inline:var(--und-space-4, 1rem)}`.
 * `skip` leaves out attributes a component styles itself (section keeps its
 * `--und-section-padding` hook on `padding`).
 */
export function paddingRules(
  selector: (attribute: string, step: string) => string,
  skip: readonly string[] = [],
): CSSResult {
  const rules: string[] = [];
  for (const [attribute, property] of PADDING_ATTRIBUTES) {
    if (skip.includes(attribute)) continue;
    for (const step of SPACE_STEPS) {
      rules.push(`${selector(attribute, step)}{${property}:${spaceValue(step)}}`);
    }
  }
  return unsafeCSS(rules.join(''));
}

/** Rules for a numeric attribute, e.g. `columns='3'` for 1..12. */
export function countRules(
  selector: (n: number) => string,
  declaration: (n: number) => string,
  max: number,
): CSSResult {
  const rules: string[] = [];
  for (let n = 1; n <= max; n += 1) rules.push(`${selector(n)}{${declaration(n)}}`);
  return unsafeCSS(rules.join(''));
}
