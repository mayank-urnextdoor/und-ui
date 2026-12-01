/** Enumerates the colour contexts (theme x mode x contrast) every output is built for. */
import { resolveContext } from '../dtcg/engine.js';
import type { Context, TokenFiles } from '../dtcg/engine.js';
import { THEMES } from '../themes/definitions.js';
import type { ThemeName } from '../themes/definitions.js';

export type ModeName = 'light' | 'dark';
export type ContrastName = 'standard' | 'more';

export interface ColorContextKey {
  theme: ThemeName;
  mode: ModeName;
  contrast: ContrastName;
}

export function colorContextKeys(): ColorContextKey[] {
  const keys: ColorContextKey[] = [];
  for (const t of THEMES) {
    for (const mode of t.modes) {
      for (const contrast of ['standard', 'more'] as const)
        keys.push({ theme: t.name, mode, contrast });
    }
  }
  return keys;
}

/** `light`, `dark`, `lightMore`, `darkMore`. */
export function variantName(key: Pick<ColorContextKey, 'mode' | 'contrast'>): string {
  return key.contrast === 'more' ? `${key.mode}More` : key.mode;
}

export function resolveColorContexts(files: TokenFiles): Context[] {
  return colorContextKeys().map((k) => resolveContext(files, k));
}
