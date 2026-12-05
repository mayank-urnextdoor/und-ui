/**
 * Tailwind CSS v4 preset: an `@theme inline` block mapping Tailwind namespaces
 * to UND custom properties, so utilities follow the active UND theme/mode at
 * runtime (bg-bg-surface, text-fg-muted, border-border-control, rounded-control,
 * shadow-2, font-heading, text-body-md, ease-enter, p-4 = 1rem ...).
 * Load after `@import "tailwindcss"` and `@und-ui/tokens/css`.
 */
import type { Context } from '../../dtcg/engine.js';
import { isBridge } from '../../dtcg/types.js';
import { THEMES } from '../../themes/definitions.js';
import { cssName } from '../css-values.js';
import { materialize } from '../materialize.js';

export function renderTailwind(ctx: Context, themes: string[], version: string): string {
  const lines: string[] = [];
  const paths = [...ctx.tokens.keys()].filter((p) => !isBridge(ctx.tokens.get(p)!)).sort();
  const colorRoots = [
    'bg',
    'fg',
    'border',
    'accent',
    'focus',
    'status',
    'link',
    'dataviz',
    'selection',
    'icon',
    'tone',
    'data',
    'syntax',
    'tint',
  ];
  const add = (k: string, v: string) => lines.push(`  ${k}: ${v};`);

  lines.push('  /* Colours: semantic roles (theme-aware) */');
  for (const p of paths) {
    const t = ctx.tokens.get(p)!;
    if (t.type === 'color' && colorRoots.includes(p.split('.')[0]!))
      add(`--color-${p.replace(/\./g, '-')}`, `var(${cssName(p)})`);
  }
  lines.push('  /* Colours: primitive scales (prefer semantic roles) */');
  for (const p of paths) {
    const t = ctx.tokens.get(p)!;
    if (t.type === 'color' && p.startsWith('color.') && !/\.(white|black|transparent)$/.test(p))
      add(`--color-${p.slice(6).replace(/\./g, '-')}`, `var(${cssName(p)})`);
  }
  add('--color-white', 'var(--und-color-white)');
  add('--color-black', 'var(--und-color-black)');

  lines.push('  /* Spacing: Tailwind multiplies --spacing, which matches the UND 4px base */');
  add('--spacing', '0.25rem');

  lines.push('  /* Radius (theme radius factor applied) */');
  for (const p of paths)
    if (p.startsWith('radius.') && p !== 'radius.factor')
      add(`--radius-${p.slice(7)}`, `var(${cssName(p)})`);
  for (const p of paths)
    if (p.startsWith('shape.')) add(`--radius-${p.slice(6)}`, `var(${cssName(p)})`);

  lines.push('  /* Elevation */');
  for (const p of paths)
    if (/^shadow\.(\d|low|med|high)$/.test(p)) add(`--shadow-${p.slice(7)}`, `var(${cssName(p)})`);
  for (const p of paths)
    if (/^shadow\.inset-/.test(p)) add(`--inset-shadow-${p.slice(13)}`, `var(${cssName(p)})`);

  lines.push('  /* Fonts */');
  add('--font-sans', 'var(--und-typeface-body)');
  add('--font-heading', 'var(--und-typeface-heading)');
  add('--font-display', 'var(--und-typeface-display)');
  add('--font-mono', 'var(--und-typeface-code)');
  for (const p of paths)
    if (p.startsWith('font-weight.')) add(`--font-weight-und-${p.slice(12)}`, `var(${cssName(p)})`);

  lines.push('  /* Type scale (fluid; Indic line heights switch automatically via :lang()) */');
  for (const p of paths) {
    if (ctx.tokens.get(p)!.type !== 'typography') continue;
    const n = p.slice(5);
    const v = cssName(p);
    add(`--text-${n}`, `var(${v}-size)`);
    add(`--text-${n}--line-height`, `var(${v}-lh)`);
    add(`--text-${n}--letter-spacing`, `var(${v}-tracking)`);
    add(`--text-${n}--font-weight`, `var(${v}-weight)`);
  }

  lines.push('  /* Element type scale (text-heading-1 ... text-supporting; follows the theme) */');
  for (const p of paths) {
    const m = /^type\.([a-z0-9-]+)\.size$/.exec(p);
    if (!m) continue;
    add(`--text-${m[1]}`, `var(--und-type-${m[1]}-size)`);
    add(`--text-${m[1]}--line-height`, `var(--und-type-${m[1]}-leading)`);
    add(`--text-${m[1]}--font-weight`, `var(--und-type-${m[1]}-weight)`);
  }

  lines.push('  /* Motion */');
  for (const e of ['enter', 'exit', 'move', 'emphasized'])
    add(`--ease-${e}`, `var(--und-motion-ease-${e})`);
  for (const p of paths)
    if (/^spring\.[a-z]+$/.test(p)) add(`--ease-spring-${p.slice(7)}`, `var(${cssName(p)})`);
  add('--default-transition-duration', 'var(--und-motion-hover)');
  add('--default-transition-timing-function', 'var(--und-motion-ease-move)');

  const bp: string[] = [];
  for (const p of paths) {
    if (!p.startsWith('breakpoint.')) continue;
    const m = materialize(ctx, p);
    if (m.kind === 'dimension') bp.push(`  --breakpoint-${p.slice(11)}: ${m.css};`);
  }

  const variants = [
    `@custom-variant und-dark (&:where([data-und-mode="dark"], [data-und-mode="dark"] *${THEMES.filter(
      (t) => t.modes.length === 1 && t.modes[0] === 'dark',
    )
      .map((t) => `, [data-und-theme="${t.name}"], [data-und-theme="${t.name}"] *`)
      .join('')}));`,
    '@custom-variant und-more (&:where([data-und-contrast="more"], [data-und-contrast="more"] *));',
    '@custom-variant und-compact (&:where([data-und-density="compact"], [data-und-density="compact"] *));',
    ...themes.map(
      (t) =>
        `@custom-variant theme-${t} (&:where([data-und-theme="${t}"], [data-und-theme="${t}"] *));`,
    ),
  ];

  return `/* Generated by @und-ui/tokens ${version}. Do not edit.
 * Tailwind CSS v4 preset.
 *   @import "tailwindcss";
 *   @import "@und-ui/tokens/css";
 *   @import "@und-ui/tokens/tailwind";
 */

${variants.join('\n')}

@theme inline {
${lines.join('\n')}
}

/* Breakpoints must be literal (media queries cannot read custom properties). */
@theme {
${bp.join('\n')}
}
`;
}
