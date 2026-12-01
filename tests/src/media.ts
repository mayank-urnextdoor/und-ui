/**
 * Media emulation for forced colors, reduced motion and color scheme,
 * through Playwright. `forced-colors` emulation is not available in every
 * engine; check `matchMedia()` after emulating and skip what cannot run.
 */
import { commands } from 'vitest/browser';
import type { UndMediaOptions } from './commands.js';

export type { UndMediaOptions };

export async function emulateMedia(options: UndMediaOptions): Promise<void> {
  await commands.undEmulateMedia(options);
}

/** Restores the default media features. */
export async function resetMedia(): Promise<void> {
  await commands.undEmulateMedia({ forcedColors: null, reducedMotion: null, colorScheme: null });
}
