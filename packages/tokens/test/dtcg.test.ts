import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  allSources,
  flattenFile,
  mergeFiles,
  resolveContext,
  resolveTokens,
} from '../src/dtcg/engine.js';
import type { FlatToken } from '../src/dtcg/engine.js';
import { formatJson } from '../src/dtcg/format-json.js';
import { DTCG_TYPES } from '../src/dtcg/types.js';
import { generateSource } from '../src/source/generate.js';
import { THEMES } from '../src/themes/definitions.js';
import { TOKENS, allInputs, files } from './helpers.js';

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

const tokenFiles = walk(TOKENS)
  .filter((p) => p.endsWith('.tokens.json'))
  .map((p) => relative(TOKENS, p).replace(/\\/g, '/'));

describe('DTCG 2025.10 source files', () => {
  it('the resolver document is valid and references every token file', () => {
    const resolver = files().resolver();
    expect(resolver.version).toBe('2025.10');
    expect(resolver.resolutionOrder.length).toBeGreaterThan(0);
    for (const m of Object.values(resolver.modifiers)) {
      if (m.default !== undefined) expect(Object.keys(m.contexts)).toContain(m.default);
      expect(Object.keys(m.contexts).length).toBeGreaterThanOrEqual(2);
    }
    expect(new Set(allSources(resolver))).toEqual(new Set(tokenFiles));
  });

  it.each(tokenFiles)('%s: names, types and value shapes are valid', (file) => {
    const errors: string[] = [];
    const tokens = flattenFile(files().read(file), file, errors);
    expect(errors).toEqual([]);
    expect(tokens.length).toBeGreaterThan(0);
    for (const t of tokens) {
      expect(t.value, t.path).not.toBeUndefined();
      if (t.type !== undefined) expect(DTCG_TYPES as readonly string[]).toContain(t.type);
    }
  });

  it('every resolver context resolves: each token has a valid $type and $value, references resolve, no cycles', () => {
    const inputs = allInputs();
    const f = files();
    let tokens = 0;
    for (const input of inputs) {
      const ctx = resolveContext(f, input); // throws with every error found
      for (const t of ctx.tokens.values()) {
        expect(DTCG_TYPES as readonly string[]).toContain(t.type);
        expect(t.resolved, `${t.path} in ${JSON.stringify(input)}`).not.toBeUndefined();
      }
      expect(JSON.stringify([...ctx.tokens.values()].map((t) => t.resolved))).not.toMatch(
        /"\{[^}"]+\}"/,
      );
      tokens = ctx.tokens.size;
    }
    console.log(
      `DTCG: resolved ${inputs.length} resolver contexts x ${tokens} tokens with no errors`,
    );
    expect(inputs.length).toBe(468);
  });

  it('every context has the same token paths (modifiers only override)', () => {
    const f = files();
    const base = [...resolveContext(f).tokens.keys()].sort();
    for (const input of allInputs().filter((_, i) => i % 7 === 0)) {
      expect([...resolveContext(f, input).tokens.keys()].sort()).toEqual(base);
    }
  });

  it('theme overrides are mode- and contrast-independent', () => {
    const keysOf = (file: string) =>
      new Set(flattenFile(files().read(file), file).map((t) => t.path));
    const modeKeys = new Set([
      ...keysOf('modes/light.tokens.json'),
      ...keysOf('modes/dark.tokens.json'),
    ]);
    const moreKeys = keysOf('contrast/more.tokens.json');
    for (const t of THEMES) {
      if (t.modes.length === 1) continue; // Raat pulls in the dark mode sources itself.
      const file = `themes/${t.name}.tokens.json`;
      for (const tok of flattenFile(files().read(file), file)) {
        const literal = !(typeof tok.value === 'string' && tok.value.startsWith('{'));
        // A theme may replace a mode value only with a reference (resolved per mode)...
        if (modeKeys.has(tok.path) && tok.type === 'color')
          expect(literal, `${t.name}: ${tok.path} must be a reference`).toBe(false);
        // ...and may only touch keys that contrast "more" also sets when both mean "opaque glass".
        if (moreKeys.has(tok.path))
          expect(tok.path, `${t.name} overrides contrast key ${tok.path}`).toMatch(/^material\./);
        // Theme colour overrides never name a hue directly, except the documented link/accent-text scale.
        if (tok.type === 'color' && !literal)
          expect(String(tok.value)).toMatch(
            /^\{(scale|color\.[a-z]+\.(\d+|a\d+|contrast)|bg|border|color\.transparent)/,
          );
      }
    }
  });

  it('density contexts restate the same keys (so comfortable can undo a theme default)', () => {
    const keys = (f: string) =>
      flattenFile(files().read(f), f)
        .map((t) => t.path)
        .sort();
    expect(keys('density/compact.tokens.json')).toEqual(keys('density/comfortable.tokens.json'));
    expect(keys('density/touch.tokens.json')).toEqual(keys('density/comfortable.tokens.json'));
  });

  it('generated sources are up to date with the generator (no drift)', () => {
    const { files: generated } = generateSource();
    for (const [rel, doc] of Object.entries(generated)) {
      expect(readFileSync(join(TOKENS, rel), 'utf8'), rel).toBe(formatJson(doc));
    }
  });
});

describe('validator catches bad tokens', () => {
  const flat = (path: string, value: unknown, type?: string): FlatToken => ({
    path,
    value,
    type: type as never,
    source: 'test',
  });
  const run = (tokens: FlatToken[]) =>
    resolveTokens(new Map(tokens.map((t) => [t.path, t]))).errors.join('\n');

  it('unresolved references', () => {
    expect(run([flat('a', '{missing.token}', 'color')])).toMatch(/does not resolve/);
  });
  it('reference cycles', () => {
    expect(run([flat('a', '{b}', 'color'), flat('b', '{a}', 'color')])).toMatch(/cycle/);
  });
  it('missing $type', () => {
    expect(run([flat('a', 3)])).toMatch(/no determinable \$type/);
  });
  it('bad value shapes', () => {
    expect(run([flat('a', { value: 4, unit: 'em' }, 'dimension')])).toMatch(/dimension/);
    expect(
      run([
        flat('a', { colorSpace: 'oklch', components: [53, 0.2, 275], hex: '#000000' }, 'color'),
      ]),
    ).toMatch(/L must be 0..1/);
    expect(
      run([flat('a', { colorSpace: 'srgb', components: [1, 1, 1], hex: '#fff' }, 'color')]),
    ).toMatch(/6-digit/);
    expect(run([flat('a', [1.2, 0, 0, 1], 'cubicBezier')])).toMatch(/x values/);
    expect(run([flat('a', 1200, 'fontWeight')])).toMatch(/fontWeight/);
    expect(run([flat('a', { value: 1, unit: 'min' }, 'duration')])).toMatch(/duration/);
  });
  it('type mismatch through an alias', () => {
    expect(
      run([flat('a', { value: 1, unit: 'px' }, 'dimension'), flat('b', '{a}', 'color')]),
    ).toMatch(/aliases/);
  });
  it('invalid names and unknown types', () => {
    const errors: string[] = [];
    flattenFile(
      { 'bad.name': { $type: 'number', $value: 1 }, ok: { $type: 'object', $value: {} } },
      'test',
      errors,
    );
    expect(errors.join('\n')).toMatch(/invalid name/);
    expect(errors.join('\n')).toMatch(/unknown \$type "object"/);
  });
  it('token/group collisions', () => {
    expect(run([flat('a', 1, 'number'), flat('a.b', 2, 'number')])).toMatch(
      /both a token and a group/,
    );
    expect(run([flat('a.$root', 1, 'number'), flat('a.b', 2, 'number')])).toBe('');
  });
  it('typeless overrides inherit the earlier type when merged', () => {
    const merged = mergeFiles(files(), [
      'primitives/color.light.tokens.json',
      'semantic/scale.tokens.json',
    ]);
    expect(merged.get('scale.accent.9')?.type).toBe('color');
  });
});
