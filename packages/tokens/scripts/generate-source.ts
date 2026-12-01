/**
 * Writes the computed DTCG source files (palettes, springs, mode values,
 * scale aliases, themes, resolver). `--check` fails if the committed files
 * differ from what the generator produces (drift guard for CI).
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { formatJson } from '../src/dtcg/format-json.js';
import { generateSource } from '../src/source/generate.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'tokens');
const check = process.argv.includes('--check');
const { files, scales, glass } = generateSource();
const drift: string[] = [];

for (const [rel, doc] of Object.entries(files)) {
  const path = join(root, rel);
  const text = formatJson(doc);
  if (check) {
    if (!existsSync(path) || readFileSync(path, 'utf8') !== text) drift.push(rel);
    continue;
  }
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, text);
}

if (check) {
  if (drift.length) {
    console.error(
      `Generated token sources are out of date. Run "pnpm generate".\n  ${drift.join('\n  ')}`,
    );
    process.exit(1);
  }
  console.log(`generate --check: ${Object.keys(files).length} generated source files up to date.`);
} else {
  console.log(`Wrote ${Object.keys(files).length} generated source files to tokens/.`);
  for (const s of scales) for (const note of s.notes) console.log(`  ${s.spec.name}: ${note}`);
  for (const g of glass)
    if (g.alpha !== g.reportAlpha)
      console.log(`  glass ${g.mode} ${g.material}: alpha ${g.reportAlpha} -> ${g.alpha}`);
}
