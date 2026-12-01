/**
 * Prints the WCAG 2.2 AA contrast matrix for every theme x mode x contrast
 * context (minimum ratios per kind, tightest pair, APCA advisory count).
 *   pnpm contrast            summary table
 *   pnpm contrast --all      every pair
 * Exits 1 if any documented pair fails AA (same rule as the test suite).
 */
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { resolveColorContexts } from '../src/build/contexts.js';
import { contextLabel, evaluateContext } from '../src/color/pairs.js';
import { TokenFiles } from '../src/dtcg/engine.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const showAll = process.argv.includes('--all');
const contexts = resolveColorContexts(new TokenFiles(join(root, 'tokens')));

const lines = [
  '| Context | Pairs | Min text (>= 4.5) | Min large text (>= 3) | Min UI / focus (>= 3) | Tightest pair | APCA advisories |',
  '|---|---|---|---|---|---|---|',
];
let failures = 0;
for (const ctx of contexts) {
  const r = evaluateContext(ctx);
  const min = (k: string) =>
    Math.min(...r.filter((x) => x.kind === k).map((x) => x.ratio)).toFixed(2);
  const worst = r.reduce((a, b) => (b.ratio / b.required < a.ratio / a.required ? b : a));
  failures += r.filter((x) => !x.pass).length;
  lines.push(
    `| ${contextLabel(ctx)} | ${r.length} | ${min('text')} | ${min('large')} | ${min('ui')} | ${worst.fg} on ${worst.bg} (${worst.ratio.toFixed(2)}) | ${r.filter((x) => !x.apcaPass).length} |`,
  );
  if (showAll) {
    for (const x of r) {
      console.log(
        `${contextLabel(ctx).padEnd(16)} ${x.pass ? 'pass' : 'FAIL'} ${x.ratio.toFixed(2).padStart(6)} (>= ${x.required})  Lc ${x.apca.toFixed(0).padStart(3)}  ${x.fg} on ${x.bg}${x.note ? `  [${x.note}]` : ''}`,
      );
    }
  }
}
console.log(lines.join('\n'));
console.log(
  `\n${failures === 0 ? 'All documented pairs pass WCAG 2.2 AA.' : `${failures} pair(s) FAIL WCAG 2.2 AA.`} APCA is advisory only.`,
);
process.exit(failures === 0 ? 0 : 1);
