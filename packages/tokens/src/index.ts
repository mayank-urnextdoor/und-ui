/**
 * @und-ui/tokens/generator: the reproducible maths behind the tokens.
 * Palette generation (OKLCH, P3 and sRGB fitting), contrast checks (WCAG 2.x
 * blocking, APCA advisory), spring physics, theme seeds and the DTCG engine.
 */
export {
  apcaContrast,
  compositeOver,
  relativeLuminance,
  wcagContrast,
  WCAG_AA,
  APCA_TARGETS,
} from './color/contrast.js';
export { fitColor, hexToOklch, oklchToHex, parseOklch } from './color/convert.js';
export type { FittedColor, OklchTriple } from './color/convert.js';
export {
  CHROMA_FACTORS,
  LIGHTNESS,
  NEUTRAL_CHROMA_FACTORS,
  STEPS,
  createCommunityAccent,
  generateScale,
  hexOf,
  solveAlpha,
} from './color/palette.js';
export type { AlphaColor, GeneratedScale, Mode, ScaleSpec, Step } from './color/palette.js';
export { ALL_SCALES, CORE_SCALES, STATUS_SCALES, THEME_NEUTRALS } from './color/scales.js';
export { PAIRS, evaluateContext, evaluatePair } from './color/pairs.js';
export type { Pair, PairResult } from './color/pairs.js';
export {
  SPRINGS,
  settleTime,
  springPhysics,
  springPosition,
  springToCubicBezier,
  springToLinear,
} from './motion/spring.js';
export type { SpringPhysics, SpringSpec } from './motion/spring.js';
export { DEFAULT_THEME, THEMES, themeByName } from './themes/definitions.js';
export type { ThemeDefinition, ThemeName } from './themes/definitions.js';
export {
  TokenFiles,
  contextSources,
  flattenFile,
  mergeFiles,
  resolveContext,
  resolveTokens,
} from './dtcg/engine.js';
export type { Context, FlatToken, ResolvedToken, ResolverDoc } from './dtcg/engine.js';
export { EXT } from './dtcg/types.js';
