/**
 * Integrity, licence, budget and CSS checks for the committed font files.
 * Runs offline: it never downloads or subsets anything.
 */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { generate } from '../scripts/build-css.mjs';

const PKG = join(dirname(fileURLToPath(import.meta.url)), '..');

interface FontFile {
  file: string;
  subset: string;
  unicodeRange: string;
  bytes: number;
  sha256: string;
}
interface Family {
  id: string;
  /** Static weights of one family share a CSS file (and licence folder) named by `css`. */
  css?: string;
  weight?: number;
  family: string;
  display: string;
  axes: Record<string, [number, number, number]>;
  source: { url: string; sha256: string };
  license: { url: string; sha256: string; file: string };
  files: FontFile[];
}

const manifest = JSON.parse(readFileSync(join(PKG, 'manifest.json'), 'utf8')) as {
  families: Family[];
};
const sources = JSON.parse(readFileSync(join(PKG, 'sources.json'), 'utf8')) as {
  upstream: { rawBase: string };
  families: { id: string; source: { path: string; sha256: string } }[];
  budgets: { latin: number; indic: number; other: number; total: number };
  themes: Record<string, string[] | string>;
};
const cssId = (fam: Family) => fam.css ?? fam.id;
const cssIds = [...new Set(manifest.families.map(cssId))];
const sha256 = (buf: Buffer) => createHash('sha256').update(buf).digest('hex');
const allFiles = manifest.families.flatMap((f) => f.files);
const INDIC_SUBSETS = new Set([
  'devanagari',
  'bengali',
  'gujarati',
  'gurmukhi',
  'kannada',
  'malayalam',
  'oriya',
  'tamil',
  'telugu',
]);

describe('font files', () => {
  it('every manifest entry exists, is WOFF2 and matches its SHA-256 and size', () => {
    expect(allFiles.length).toBeGreaterThan(20);
    for (const f of allFiles) {
      const buf = readFileSync(join(PKG, f.file));
      expect(buf.subarray(0, 4).toString('latin1'), f.file).toBe('wOF2');
      expect(buf.length, f.file).toBe(f.bytes);
      expect(sha256(buf), f.file).toBe(f.sha256);
    }
  });

  it('files/ holds exactly the manifest files and nothing else', () => {
    const onDisk = readdirSync(join(PKG, 'files')).sort();
    expect(onDisk).toEqual(allFiles.map((f) => f.file.replace('files/', '')).sort());
  });

  it('stays within the size budgets', () => {
    const { budgets } = sources;
    for (const f of allFiles) {
      const limit =
        f.subset === 'latin'
          ? budgets.latin
          : INDIC_SUBSETS.has(f.subset)
            ? budgets.indic
            : budgets.other;
      expect(f.bytes, `${f.file} is over its ${limit} B budget`).toBeLessThanOrEqual(limit);
    }
    const total = readdirSync(join(PKG, 'files')).reduce(
      (sum, f) => sum + statSync(join(PKG, 'files', f)).size,
      0,
    );
    expect(total).toBeLessThanOrEqual(budgets.total);
  });
});

describe('provenance and licences', () => {
  it('records an HTTPS source URL pinned to a commit and the SHA-256 from sources.json', () => {
    for (const fam of manifest.families) {
      const src = sources.families.find((s) => s.id === fam.id)!;
      expect(fam.source.url).toBe(sources.upstream.rawBase + src.source.path);
      expect(fam.source.url).toMatch(
        /^https:\/\/raw\.githubusercontent\.com\/google\/fonts\/[0-9a-f]{40}\//,
      );
      expect(fam.source.sha256).toMatch(/^[0-9a-f]{64}$/);
      expect(fam.source.sha256).toBe(src.source.sha256);
    }
  });

  it('ships each family OFL.txt unmodified', () => {
    for (const fam of manifest.families) {
      const buf = readFileSync(join(PKG, fam.license.file));
      expect(sha256(buf), fam.license.file).toBe(fam.license.sha256);
      expect(buf.toString('utf8')).toContain('SIL OPEN FONT LICENSE Version 1.1');
    }
  });
});

describe('CSS', async () => {
  const generated = (await generate()) as Map<string, string>;

  it('css/ matches what scripts/build-css.mjs generates', () => {
    const onDisk = readdirSync(join(PKG, 'css'), { recursive: true })
      .map((f) => String(f).replaceAll('\\', '/'))
      .filter((f) => f.endsWith('.css'))
      .sort();
    expect(onDisk).toEqual([...generated.keys()].sort());
    for (const [name, css] of generated) {
      expect(readFileSync(join(PKG, 'css', name), 'utf8'), name).toBe(css);
    }
  });

  it('every @font-face has font-display, a woff2 src that exists and a unicode-range', () => {
    let faces = 0;
    for (const id of cssIds) {
      const css = generated.get(`${id}.css`)!;
      for (const block of css.match(/@font-face \{[^}]+\}/g) ?? []) {
        if (block.includes('local(')) continue;
        faces++;
        expect(block).toMatch(/font-display: (swap|optional);/);
        expect(block).toMatch(/unicode-range:\s+U\+/);
        const url = /url\('\.\.\/(files\/[^']+\.woff2)'\) format\('woff2'\)/.exec(block)?.[1];
        expect(url, block).toBeDefined();
        expect(existsSync(join(PKG, url!)), url).toBe(true);
      }
    }
    expect(faces).toBe(allFiles.length);
  });

  it('text faces swap and display-only Anek faces are optional', () => {
    expect(generated.get('inter.css')).toContain('font-display: swap;');
    expect(generated.get('noto-sans-devanagari.css')).toContain('font-display: swap;');
    expect(generated.get('anek-latin.css')).toContain('font-display: optional;');
  });

  it('declares variable weight ranges and Indic size compensation', () => {
    expect(generated.get('inter.css')).toContain('font-weight: 100 900;');
    expect(generated.get('noto-sans-devanagari.css')).toContain('size-adjust: 106%;');
    expect(generated.get('inter.css')).not.toContain('size-adjust: 106%;');
  });

  it('ships metric-matched local() fallbacks', () => {
    const inter = generated.get('inter.css')!;
    expect(inter).toContain("font-family: 'Inter Fallback';");
    expect(inter).toContain("src: local('Arial')");
    expect(inter).toMatch(/size-adjust: \d+\.\d\d%;/);
    expect(inter).toMatch(/ascent-override: \d+\.\d\d%;/);
    expect(generated.get('noto-sans-devanagari.css')).toContain(
      "font-family: 'Noto Sans Devanagari Fallback';",
    );
    expect(generated.get('geist-mono.css')).toContain("font-family: 'Geist Mono Fallback';");
  });

  it('index.css and indic.css import the family files', () => {
    for (const id of cssIds) {
      expect(generated.get('index.css')).toContain(`@import './${id}.css';`);
    }
    expect(generated.get('indic.css')).toContain("@import './noto-sans-tamil.css';");
    expect(generated.get('indic.css')).not.toContain('inter.css');
  });

  it('static weights share one file with one face per weight and subset', () => {
    const poppins = generated.get('poppins.css')!;
    for (const w of [400, 500, 600, 700]) expect(poppins).toContain(`font-weight: ${w};`);
    expect(poppins.match(/font-family: 'Poppins Fallback'/g)).toHaveLength(1);
    expect(generated.has('poppins-400.css')).toBe(false);
  });

  it('each theme file imports exactly the families of that theme', () => {
    const themes = Object.entries(sources.themes).filter(([k]) => !k.startsWith('$'));
    expect(themes.map(([k]) => k).sort()).toEqual([
      'butter',
      'chocolate',
      'gothic',
      'matcha',
      'neutral',
      'stone',
      'y2k',
    ]);
    for (const [theme, ids] of themes) {
      const css = generated.get(`themes/${theme}.css`)!;
      const imports = [...css.matchAll(/@import '\.\.\/([a-z0-9-]+)\.css';/g)].map((m) => m[1]);
      expect(imports, theme).toEqual(ids);
      for (const id of ids as string[]) expect(cssIds, `${theme}: ${id}`).toContain(id);
    }
  });
});
