/**
 * axe-core checks at WCAG 2.2 A/AA plus best practice. axe walks open shadow
 * roots, so component internals are covered. axe finds a subset of issues;
 * it is necessary, not sufficient (see the quality gate).
 */
import axe from 'axe-core';

export const AXE_TAGS = [
  'wcag2a',
  'wcag2aa',
  'wcag21a',
  'wcag21aa',
  'wcag22aa',
  'best-practice',
] as const;

/** Page-level rules that do not apply to an isolated component fixture. */
const PAGE_LEVEL_RULES = ['region', 'landmark-one-main', 'page-has-heading-one'];

export async function axeViolations(context: Element | Document = document): Promise<axe.Result[]> {
  const rules = Object.fromEntries(PAGE_LEVEL_RULES.map((id) => [id, { enabled: false }]));
  const results = await axe.run(context, {
    runOnly: { type: 'tag', values: [...AXE_TAGS] },
    resultTypes: ['violations'],
    rules,
  });
  return results.violations;
}

function format(violations: axe.Result[]): string {
  return violations
    .map((violation) => {
      const targets = violation.nodes.map((node) => `    ${node.target.join(' >>> ')}`).join('\n');
      return `[${violation.impact ?? 'n/a'}] ${violation.id}: ${violation.help}\n${targets}`;
    })
    .join('\n');
}

/** Throws with a readable report when axe finds violations. */
export async function expectNoAxeViolations(context: Element | Document = document): Promise<void> {
  const violations = await axeViolations(context);
  if (violations.length > 0) {
    throw new Error(`axe found ${violations.length} violation(s):\n${format(violations)}`);
  }
}
