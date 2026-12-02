// Guards the agent plugin and AGENTS.md at the repository root: manifests
// point at real folders, skills are well formed, and every component a skill
// names exists, so the guidance cannot drift from the library.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { loadCatalog } from '../lib/catalog.mjs';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const plugin = join(root, 'plugins/und-ui');
/** @param {string} path */
const json = (path) => JSON.parse(readFileSync(join(root, path), 'utf8'));

describe('agent plugin', () => {
  it('has marketplace entries that point at the plugin', () => {
    const claude = json('.claude-plugin/marketplace.json');
    expect(claude.name).toBe('und-ui');
    expect(claude.plugins).toHaveLength(1);
    expect(existsSync(join(root, claude.plugins[0].source, '.claude-plugin/plugin.json'))).toBe(
      true,
    );
    const codex = json('.agents/plugins/marketplace.json');
    expect(existsSync(join(root, codex.plugins[0].source.path, '.codex-plugin/plugin.json'))).toBe(
      true,
    );
  });

  it('keeps the two plugin manifests in step', () => {
    const a = json('plugins/und-ui/.claude-plugin/plugin.json');
    const b = json('plugins/und-ui/.codex-plugin/plugin.json');
    for (const key of ['name', 'version', 'description', 'license']) expect(b[key]).toBe(a[key]);
  });

  const skills = readdirSync(join(plugin, 'skills'));

  it.each(skills)('skill %s has frontmatter matching its folder', (name) => {
    const text = readFileSync(join(plugin, 'skills', name, 'SKILL.md'), 'utf8');
    const front = /^---\n([\s\S]*?)\n---\n/.exec(text.replace(/\r\n/g, '\n'))?.[1] ?? '';
    expect(front).toMatch(new RegExp(`^name: ${name}$`, 'm'));
    expect(/^description: ['"](.+)['"]$/m.exec(front)?.[1]?.length ?? 0).toBeGreaterThan(80);
  });

  it('names only components that exist', () => {
    const catalog = loadCatalog();
    const ids = new Set(catalog.components.map((c) => c.id));
    const events = new Set(catalog.components.flatMap((c) => c.events.map((e) => e.name)));
    const files = [
      ...skills.map((s) => join(plugin, 'skills', s, 'SKILL.md')),
      join(root, 'AGENTS.md'),
      fileURLToPath(new URL('../llms.txt', import.meta.url)),
    ];
    for (const file of files) {
      const text = readFileSync(file, 'utf8');
      const named = [
        ...[...text.matchAll(/<(und-[a-z0-9-]+)/g)].map((m) => m[1].replace(/^und-/, '')),
        ...[...text.matchAll(/`(und-[a-z][a-z0-9-]*)`/g)]
          .filter((m) => !events.has(m[1]))
          .map((m) => m[1].replace(/^und-/, '')),
      ].filter((n) => !n.startsWith('ui'));
      // The components table names bare ids in backticks.
      if (file.includes('und-ui-components')) {
        for (const m of text.matchAll(/^\| [^|]+\| (.+) \|$/gm)) {
          for (const id of m[1].matchAll(/`([a-z][a-z0-9-]*)`/g)) named.push(id[1]);
        }
        expect(named.length).toBeGreaterThan(80);
      }
      const unknown = [...new Set(named)].filter((n) => !ids.has(n));
      expect(unknown, file).toEqual([]);
    }
  });
});
