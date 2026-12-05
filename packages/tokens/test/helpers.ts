import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { TokenFiles } from '../src/dtcg/engine.js';
import { THEMES } from '../src/themes/definitions.js';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
export const TOKENS = join(ROOT, 'tokens');
export const files = (): TokenFiles => new TokenFiles(TOKENS);

export type Input = Record<
  'theme' | 'mode' | 'contrast' | 'density' | 'transparency' | 'motion',
  string
>;

/**
 * Resolver contexts to check. Every combination of the modifiers for the default
 * theme and the original six (Raat and Gothic only have a dark mode); the ported
 * palette themes, which share one code path, get both contrasts with the default
 * and with the non-default density, transparency and motion contexts.
 */
export function allInputs(): Input[] {
  const out: Input[] = [];
  const full = new Set(['nabh', 'ujala', 'kesar', 'neem', 'mitti', 'raat', 'sutra']);
  for (const { name: theme, modes } of THEMES)
    for (const mode of modes)
      for (const contrast of ['standard', 'more'])
        for (const density of ['auto', 'comfortable', 'compact', 'touch'])
          for (const transparency of ['full', 'reduced'])
            for (const motion of ['full', 'reduced']) {
              const rest = `${density}/${transparency}/${motion}`;
              if (full.has(theme) || rest === 'auto/full/full' || rest === 'touch/reduced/reduced')
                out.push({ theme, mode, contrast, density, transparency, motion });
            }
  return out;
}
