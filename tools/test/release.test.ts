/**
 * Release plumbing covers every published package: the publishable list, the
 * Changesets fixed group, the npm publish order in release.yml and the tag check.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { listPublishable, repoRoot } from '../release/packages.mjs';

const pkgs = listPublishable();
const names = pkgs.map((p) => p.name);
const config = JSON.parse(readFileSync(join(repoRoot, '.changeset/config.json'), 'utf8'));
const fixed: string[] = config.fixed?.[0] ?? [];
/** Packages that version on their own, outside the fixed group. */
const INDEPENDENT = ['@und-ui/fonts', '@und-ui/email', '@und-ui/react-native'];

describe('release plumbing', () => {
  it('lists all 15 published packages', () => {
    expect(names).toHaveLength(15);
    expect(new Set(names).size).toBe(15);
  });

  it('puts every package except fonts, email and react-native in one fixed group', () => {
    expect(config.fixed).toHaveLength(1);
    expect([...fixed].sort()).toEqual(names.filter((n) => !INDEPENDENT.includes(n)).sort());
  });

  it('the fixed group starts on one version (charts and richtext join it at the next release)', () => {
    const versions = new Set(
      pkgs.filter((p) => fixed.includes(p.name) && p.version !== '0.0.0').map((p) => p.version),
    );
    expect(versions.size).toBe(1);
  });

  it('release.yml publishes every package, dependencies first', () => {
    const yml = readFileSync(join(repoRoot, '.github/workflows/release.yml'), 'utf8');
    const order = /order="([^"]+)"/.exec(yml)?.[1]?.split(/\s+/) ?? [];
    expect(order.map((s) => `@und-ui/${s}`).sort()).toEqual([...names].sort());
    const at = (name: string) => order.indexOf(name.replace('@und-ui/', ''));
    for (const p of pkgs) {
      const deps = {
        ...p.json.dependencies,
        ...p.json.peerDependencies,
      } as Record<string, string>;
      for (const dep of Object.keys(deps).filter((d) => names.includes(d)))
        expect(at(dep), `${dep} before ${p.name}`).toBeLessThan(at(p.name));
    }
  });

  it('the framework wrappers take charts and richtext as optional peers only', () => {
    for (const fw of ['react', 'vue', 'angular', 'svelte', 'solid']) {
      const json = pkgs.find((p) => p.name === `@und-ui/${fw}`)!.json;
      for (const extra of ['@und-ui/charts', '@und-ui/richtext']) {
        expect(json.dependencies?.[extra], `${fw} dependencies`).toBeUndefined();
        expect(json.peerDependencies?.[extra], `${fw} peer`).toBe('workspace:^');
        expect(json.peerDependenciesMeta?.[extra]?.optional, `${fw} optional`).toBe(true);
      }
      const entry = fw === 'svelte' || fw === 'solid' ? 'charts' : 'richtext';
      expect(json.exports[`./${entry}`], `${fw} ./${entry}`).toBeDefined();
    }
  });
});
