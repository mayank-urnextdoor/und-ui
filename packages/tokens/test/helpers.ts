import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { TokenFiles } from '../src/dtcg/engine.js';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
export const TOKENS = join(ROOT, 'tokens');
export const files = (): TokenFiles => new TokenFiles(TOKENS);

export type Input = Record<
  'theme' | 'mode' | 'contrast' | 'density' | 'transparency' | 'motion',
  string
>;

/** Every combination of the resolver modifiers (Raat only has a dark mode). */
export function allInputs(): Input[] {
  const out: Input[] = [];
  const themes = ['ujala', 'kesar', 'neem', 'mitti', 'raat', 'sutra'];
  for (const theme of themes)
    for (const mode of theme === 'raat' ? ['dark'] : ['light', 'dark'])
      for (const contrast of ['standard', 'more'])
        for (const density of ['auto', 'comfortable', 'compact', 'touch'])
          for (const transparency of ['full', 'reduced'])
            for (const motion of ['full', 'reduced'])
              out.push({ theme, mode, contrast, density, transparency, motion });
  return out;
}
