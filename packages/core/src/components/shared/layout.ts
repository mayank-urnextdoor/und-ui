import { unsafeCSS, type CSSResult } from 'lit';

/** The space token steps a `gap` or `padding` attribute accepts (`--und-space-<step>`). */
export const SPACE_STEPS = [
  '0',
  '1',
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

/** One declaration per space step, e.g. `:host([gap='4']) { gap: var(--und-space-4, 1rem) }`. */
export function spaceRules(
  selector: (step: string) => string,
  property: string,
  override?: string,
): CSSResult {
  const rules = SPACE_STEPS.map((step) => {
    const value = `var(--und-space-${step}, ${step === '0' ? '0' : `${Number(step) / 4}rem`})`;
    return `${selector(step)}{${property}:${override ? `var(${override},${value})` : value}}`;
  });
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
