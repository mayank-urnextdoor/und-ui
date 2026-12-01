import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { button, card, emailTokens, escapeHtml, themes } from '../src/index.js';
import type { EmailMode, EmailTheme } from '../src/index.js';

const PKG = join(dirname(fileURLToPath(import.meta.url)), '..');

/** WCAG 2.x relative luminance contrast of two #rrggbb colours. */
function contrast(a: string, b: string): number {
  const lum = (hex: string) => {
    const [r, g, bl] = [1, 3, 5].map((i) => {
      const c = parseInt(hex.slice(i, i + 2), 16) / 255;
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r! + 0.7152 * g! + 0.0722 * bl!;
  };
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi! + 0.05) / (lo! + 0.05);
}

const UNSAFE_FOR_EMAIL = /var\(|oklch\(|color-mix\(|\d+(\.\d+)?rem\b|@layer|linear\(/;
const combos = themes.flatMap((theme) =>
  (['light', 'dark'] as EmailMode[]).map((mode) => [theme, mode] as [EmailTheme, EmailMode]),
);

describe('@und-ui/email', () => {
  it('ships all six themes', () => {
    expect([...themes].sort()).toEqual(['kesar', 'mitti', 'neem', 'raat', 'sutra', 'ujala']);
  });

  it.each(combos)('%s %s values are hex colours and px lengths only', (theme, mode) => {
    const v = emailTokens(theme, mode);
    for (const c of Object.values(v.color)) expect(c).toMatch(/^#[0-9a-f]{6}$/);
    for (const l of [...Object.values(v.radius), ...Object.values(v.space), v.border]) {
      expect(l).toMatch(/^\d+(\.\d+)?px$/);
    }
    expect(JSON.stringify(v)).not.toMatch(UNSAFE_FOR_EMAIL);
  });

  it.each(combos)('%s %s button and card text meet WCAG AA (4.5:1)', (theme, mode) => {
    const c = emailTokens(theme, mode).color;
    expect(contrast(c.onAccent, c.accent)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(c.accentText, c.surface)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(c.text, c.surface)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(c.textMuted, c.surface)).toBeGreaterThanOrEqual(4.5);
  });

  describe('button()', () => {
    it('is a one-cell presentation table with the colour on the cell and the link', () => {
      const html = button({ href: 'https://example.com/join', label: 'Join' });
      const v = emailTokens('ujala');
      expect(html).toMatch(
        /^<table role="presentation"[^>]*><tr><td [^>]*><a [^>]*>Join<\/a><\/td><\/tr><\/table>$/,
      );
      expect(html).toContain(`bgcolor="${v.color.accent}"`);
      expect(html).toContain(`color:${v.color.onAccent}`);
      expect(html).toContain(`border-radius:${v.radius.control}`);
      expect(html).toContain('href="https://example.com/join"');
      expect(html).not.toMatch(UNSAFE_FOR_EMAIL);
    });

    it('uses the theme: Kesar puts dark text on saffron', () => {
      const v = emailTokens('kesar');
      const html = button({ href: 'https://example.com', label: 'RSVP', theme: 'kesar' });
      expect(html).toContain(`background-color:${v.color.accent}`);
      expect(html).toContain(`color:${v.color.onAccent}`);
      expect(contrast(v.color.onAccent, '#000000')).toBeLessThan(
        contrast(v.color.onAccent, '#ffffff'),
      );
    });

    it('outline variant uses the surface and the accent text colour', () => {
      const v = emailTokens('neem');
      const html = button({
        href: 'mailto:hi@example.com',
        label: 'Mail',
        theme: 'neem',
        variant: 'outline',
      });
      expect(html).toContain(`bgcolor="${v.color.surface}"`);
      expect(html).toContain(`color:${v.color.accentText}`);
    });

    it('escapes the label and the href', () => {
      const html = button({ href: 'https://example.com/?a=1&b="2"', label: '<b>नमस्ते</b> & "hi"' });
      expect(html).toContain('&lt;b&gt;नमस्ते&lt;/b&gt; &amp; &quot;hi&quot;');
      expect(html).toContain('href="https://example.com/?a=1&amp;b=&quot;2&quot;"');
    });

    it('rejects javascript: and other unsafe URLs', () => {
      for (const href of [
        'javascript:alert(1)',
        ' JavaScript:alert(1)',
        'data:text/html,x',
        '//evil',
      ]) {
        expect(() => button({ href, label: 'x' })).toThrow(/only http\(s\), mailto and tel/);
      }
    });

    it('throws on an unknown theme', () => {
      // @ts-expect-error -- testing runtime validation
      expect(() => button({ href: 'https://x.test', label: 'x', theme: 'nope' })).toThrow(
        /unknown theme/,
      );
    });

    it('treats inherited property names as unknown themes', () => {
      for (const theme of ['constructor', '__proto__', 'toString', 'hasOwnProperty']) {
        // @ts-expect-error -- testing runtime validation
        expect(() => emailTokens(theme), theme).toThrow(/unknown theme/);
      }
    });
  });

  describe('card()', () => {
    it('renders an escaped title and text inside a bordered table', () => {
      const v = emailTokens('mitti');
      const html = card({ title: 'Local <news>', text: 'Ward 12 meeting', theme: 'mitti' });
      expect(html).toContain('role="presentation"');
      expect(html).toContain(`border:${v.border} solid ${v.color.border}`);
      expect(html).toContain(`border-radius:${v.radius.card}`);
      expect(html).toContain('Local &lt;news&gt;');
      expect(html).toContain('max-width:560px');
      expect(html).not.toMatch(UNSAFE_FOR_EMAIL);
    });

    it('nests trusted HTML such as a button', () => {
      const cta = button({ href: 'https://example.com', label: 'Open' });
      expect(card({ title: 'Hi', html: cta })).toContain(cta);
    });
  });

  it.each(themes)('dist/%s.css is email-safe class CSS with a dark-mode block', (theme) => {
    const css = readFileSync(join(PKG, 'dist', `${theme}.css`), 'utf8');
    expect(css).not.toMatch(UNSAFE_FOR_EMAIL);
    expect(css).not.toMatch(/--[\w-]+:/);
    expect(css).toContain('.und-email-button {');
    expect(css).toContain('.und-email-card {');
    expect(css).toContain('@media (prefers-color-scheme: dark)');
  });

  it('escapeHtml covers the five HTML-significant characters', () => {
    expect(escapeHtml(`<a href="x" title='y'>&</a>`)).toBe(
      '&lt;a href=&quot;x&quot; title=&#39;y&#39;&gt;&amp;&lt;/a&gt;',
    );
  });
});
