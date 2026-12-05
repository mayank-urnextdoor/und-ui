/**
 * WCAG 2.2 AA repair for literal palettes. Ported and generated themes keep their
 * colours where they already pass; where a documented pair (src/color/pairs.ts)
 * falls short, the foreground's OKLCH lightness moves the shortest distance that
 * passes, keeping hue and chroma. Used by the palette files and by the theme
 * generator (`@und-ui/tokens/generate`).
 */
import { wcagContrast } from '../color/contrast.js';
import { hexToOklch, hexToRgb, oklchToHex, rgbToHex } from '../color/convert.js';

export interface Rgba {
  r: number;
  g: number;
  b: number;
  a: number;
}

export const hexOf = (c: Rgba): string => rgbToHex([c.r, c.g, c.b]);

export function rgba(hex: string, a = 1): Rgba {
  const [r, g, b] = hexToRgb(hex);
  return { r, g, b, a };
}

/** Source-over compositing (sRGB, like browsers). */
export function over(top: Rgba, bottom: Rgba): Rgba {
  const a = top.a + bottom.a * (1 - top.a);
  if (a === 0) return { r: 0, g: 0, b: 0, a: 0 };
  const ch = (t: number, b: number) => (t * top.a + b * bottom.a * (1 - top.a)) / a;
  return { r: ch(top.r, bottom.r), g: ch(top.g, bottom.g), b: ch(top.b, bottom.b), a };
}

/** `color-mix(in srgb, a, b p)`. */
export function mix(a: Rgba, b: Rgba, p: number): Rgba {
  const ch = (x: number, y: number) => x * (1 - p) + y * p;
  return { r: ch(a.r, b.r), g: ch(a.g, b.g), b: ch(a.b, b.b), a: ch(a.a, b.a) };
}

/** Opaque colour as seen over a backdrop. */
export const flat = (c: Rgba, backdrop: Rgba): Rgba => (c.a < 1 ? over(c, backdrop) : c);

export const contrast = (a: Rgba, b: Rgba): number => wcagContrast(hexOf(a), hexOf(b));

/** Lowest contrast of `fg` against every backdrop (translucent fg composited per backdrop). */
export function minContrast(fg: Rgba, bgs: readonly Rgba[]): number {
  return Math.min(...bgs.map((bg) => contrast(flat(fg, bg), bg)));
}

/**
 * The colour closest to `fg` (in OKLCH lightness, hue and chroma kept) that reaches
 * `min` against every opaque backdrop. Returns `fg` unchanged when it already passes;
 * falls back to black or white, whichever does better, when no lightness passes.
 */
export function nudge(fg: Rgba, bgs: readonly Rgba[], min: number): Rgba {
  if (minContrast(fg, bgs) >= min) return fg;
  const base = hexToOklch(hexOf(flat(fg, bgs[0]!)));
  // A tiny margin keeps the hex rounding of the result on the passing side.
  const target = min + 0.02;
  for (let d = 0.005; d <= 1; d += 0.005) {
    for (const l of [base.l - d, base.l + d]) {
      if (l < 0 || l > 1) continue;
      const c = rgba(oklchToHex({ l, c: base.c, h: base.h }));
      if (minContrast(c, bgs) >= target) return c;
    }
  }
  const black = rgba('#000000');
  const white = rgba('#ffffff');
  return minContrast(black, bgs) >= minContrast(white, bgs) ? black : white;
}

/**
 * Mixes a background toward `toward` (the page) until `fg` reads on it. Used when a
 * pastel fill sits on the far side of the text from the page, so no text colour can
 * pass on both.
 */
export function soften(bg: Rgba, toward: Rgba, fg: Rgba, min: number): Rgba {
  for (let p = 0; p <= 1.0001; p += 0.05) {
    const c = mix(flat(bg, toward), toward, p);
    if (contrast(fg, c) >= min + 0.02) return c;
  }
  return toward;
}

/** Hover fill for a solid: 15% (then 7.5%) toward the mode's tint, the other way if the label would drop below AA. */
export function solidHover(solid: Rgba, on: Rgba, mode: 'light' | 'dark'): Rgba {
  const black = rgba('#000000');
  const white = rgba('#ffffff');
  const tints = mode === 'light' ? [black, white] : [white, black];
  for (const p of [0.15, 0.075])
    for (const t of tints) {
      const c = mix(solid, t, p);
      if (contrast(c, on) >= 4.5) return c;
    }
  return solid;
}

/** Literal colour roles of a palette (UND paths), before and after AA repair. */
export type RoleColors = Map<string, Rgba>;

const STATUSES = ['success', 'warning', 'danger', 'info'] as const;

/**
 * Repairs a palette in place so every documented pair passes WCAG 2.2 AA. Needs
 * bg.canvas, bg.surface, bg.subtle, bg.raised, bg.muted, fg.default, fg.muted,
 * fg.on-accent, accent.solid, accent.bg, accent.fg, border.default, bg.inverse,
 * fg.inverse and status.<s>.{solid,bg,fg,fg-strong,on-solid}; sets the derived
 * roles (hover fills, fg.subtle, border.control, focus.ring, link.default).
 * `overlayHover`/`overlayPressed` are the translucent hover and press layers.
 */
export function repairPalette(
  c: RoleColors,
  mode: 'light' | 'dark',
  overlayHover: Rgba,
  overlayPressed: Rgba,
): void {
  const get = (p: string): Rgba => {
    const v = c.get(p);
    if (!v) throw new Error(`repairPalette: ${p} missing`);
    return v;
  };
  const canvas = get('bg.canvas');
  const on = (p: string) => flat(get(p), canvas);
  const surfaces = () => ['bg.canvas', 'bg.surface', 'bg.subtle'].map(on);
  const withRaised = () => [...surfaces(), on('bg.raised')];
  const set = (p: string, v: Rgba) => c.set(p, v);
  const fix = (p: string, bgs: Rgba[], min: number) => set(p, nudge(get(p), bgs, min));

  const muted = on('bg.muted');
  set('bg.muted-hover', over(overlayHover, get('bg.muted')));
  set('bg.muted-active', over(overlayPressed, get('bg.muted')));
  fix('fg.default', [...withRaised(), muted, on('bg.muted-hover'), on('bg.muted-active')], 4.5);
  fix('fg.muted', [...withRaised(), muted], 4.5);

  // Accent: the solid carries its label, the text reads on every surface and on the tint.
  set('accent.solid', nudge(get('accent.solid'), [get('fg.on-accent')], 4.5));
  set('accent.solid-hover', solidHover(get('accent.solid'), get('fg.on-accent'), mode));
  set('accent.bg-hover', over(overlayHover, get('accent.bg')));
  set('accent.bg-active', over(overlayPressed, get('accent.bg')));
  fix('accent.fg', [...withRaised(), on('accent.bg')], 4.5);
  set('link.default', get('accent.fg'));
  fix('accent.fg-strong', ['accent.bg', 'accent.bg-hover', 'accent.bg-active'].map(on), 4.5);

  for (const s of STATUSES) {
    const k = (r: string) => `status.${s}.${r}`;
    set(k('solid'), nudge(get(k('solid')), [get(k('on-solid'))], 4.5));
    set(k('solid-hover'), solidHover(get(k('solid')), get(k('on-solid')), mode));
    fix(k('fg'), surfaces(), 4.5);
    // The text must also read on the status tint: try the text first, then soften the tint.
    const fg = nudge(get(k('fg')), [...surfaces(), on(k('bg'))], 4.5);
    if (minContrast(fg, [...surfaces(), on(k('bg'))]) >= 4.5) set(k('fg'), fg);
    else set(k('bg'), soften(get(k('bg')), canvas, get(k('fg')), 4.5));
    set(k('bg-hover'), over(overlayHover, flat(get(k('bg')), canvas)));
    fix(k('fg-strong'), [on(k('bg')), on(k('bg-hover'))], 4.5);
  }

  fix('fg.inverse', [on('bg.inverse')], 4.5);
  // Placeholder/meta text sits between fg.muted and the page.
  set(
    'fg.subtle',
    nudge(mix(get('fg.muted'), canvas, 0.3), ['bg.canvas', 'bg.surface'].map(on), 3),
  );
  set('border.control', nudge(on('border.default'), [...withRaised(), muted], 3));
  set('focus.ring', nudge(get('accent.solid'), [...withRaised(), muted], 3));
}

/** Every repaired role must pass; returns the failures (for tests). */
export function auditPalette(c: RoleColors): string[] {
  const canvas = c.get('bg.canvas')!;
  const on = (p: string) => flat(c.get(p)!, canvas);
  const out: string[] = [];
  const check = (fg: string, bgs: string[], min: number) => {
    for (const bg of bgs) {
      const r = contrast(flat(c.get(fg)!, on(bg)), on(bg));
      if (r < min) out.push(`${fg} on ${bg} = ${r.toFixed(2)} < ${min}`);
    }
  };
  const S = ['bg.canvas', 'bg.surface', 'bg.subtle'];
  check('fg.default', [...S, 'bg.raised', 'bg.muted', 'bg.muted-hover', 'bg.muted-active'], 4.5);
  check('fg.muted', [...S, 'bg.raised', 'bg.muted'], 4.5);
  check('fg.on-accent', ['accent.solid', 'accent.solid-hover'], 4.5);
  check('fg.inverse', ['bg.inverse'], 4.5);
  check('accent.fg', [...S, 'bg.raised', 'accent.bg'], 4.5);
  check('accent.fg-strong', ['accent.bg', 'accent.bg-hover', 'accent.bg-active'], 4.5);
  for (const s of STATUSES) {
    check(`status.${s}.fg`, [...S, `status.${s}.bg`], 4.5);
    check(`status.${s}.fg-strong`, [`status.${s}.bg`, `status.${s}.bg-hover`], 4.5);
    check(`status.${s}.on-solid`, [`status.${s}.solid`, `status.${s}.solid-hover`], 4.5);
  }
  check('fg.subtle', ['bg.canvas', 'bg.surface'], 3);
  check('border.control', [...S, 'bg.raised', 'bg.muted'], 3);
  check('focus.ring', [...S, 'bg.raised', 'bg.muted'], 3);
  return out;
}
