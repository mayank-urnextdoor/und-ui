import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { listFlag, parseArgs } from '../lib/args.mjs';
import { findComponent, loadCatalog, normaliseName, suggest, withFamily } from '../lib/catalog.mjs';
import { componentImports, detectProject, installCommand } from '../lib/frameworks.mjs';
import { AGENTS_END, AGENTS_START, assertSafeInstall, upsertBlock } from '../lib/setup.mjs';
import { describeTemplate } from '../lib/templates.mjs';

/** @param {Record<string, string>} files */
function project(files) {
  const dir = mkdtempSync(join(tmpdir(), 'und-cli-'));
  for (const [path, content] of Object.entries(files)) {
    mkdirSync(join(dir, path, '..'), { recursive: true });
    writeFileSync(join(dir, path), content);
  }
  return dir;
}

describe('parseArgs', () => {
  it('reads positionals, values, booleans and negations', () => {
    const a = parseArgs([
      'docs',
      'button',
      '--json',
      '--framework',
      'react',
      '--theme=kesar',
      '--no-agents',
      '-h',
    ]);
    expect(a._).toEqual(['docs', 'button']);
    expect(a.json).toBe(true);
    expect(a.framework).toBe('react');
    expect(a.theme).toBe('kesar');
    expect(a.agents).toBe(false);
    expect(a.help).toBe(true);
  });
  it('never takes the next word for a boolean flag', () => {
    expect(parseArgs(['--json', 'list'])._).toEqual(['list']);
  });
  it('splits list flags', () => {
    expect(listFlag(parseArgs(['--components', 'button, dialog tabs']), 'components')).toEqual([
      'button',
      'dialog',
      'tabs',
    ]);
  });
});

describe('catalog', () => {
  const catalog = loadCatalog();

  it('has every element with an entry and a class name', () => {
    expect(catalog.components.length).toBeGreaterThanOrEqual(118);
    for (const c of catalog.components) {
      expect(c.tag).toMatch(/^und-[a-z0-9-]+$/);
      expect(c.className).toMatch(/^Und[A-Z]/);
      expect(c.entry).toBe(c.tag.replace(/^und-/, ''));
    }
    expect(catalog.themes.map((t) => t.name)).toContain('ujala');
    expect(catalog.themes[0]?.name).toBe('ujala');
  });

  it('merges the spec into the manifest data', () => {
    const button = findComponent(catalog, 'button');
    expect(button.summary).toMatch(/action/i);
    expect(button.keyboard.map((k) => k.key)).toContain('Enter');
    expect(button.attributes.some((a) => a.name === 'variant')).toBe(true);
    expect(button.cssFile).toBe('button.css');
  });

  it('normalises the usual spellings', () => {
    for (const q of [
      'TextField',
      'text field',
      'und-text-field',
      '<und-text-field>',
      'text_field',
      'Text-Field',
    ]) {
      expect(normaliseName(q)).toBe('text-field');
    }
    expect(findComponent(catalog, 'UndTextField')?.tag).toBe('und-text-field');
  });

  it('suggests close names', () => {
    expect(suggest(catalog, 'buton')).toContain('button');
    expect(suggest(catalog, 'tabz')).toContain('tabs');
  });

  it('expands a child to its whole family', () => {
    const tab = findComponent(catalog, 'tab');
    expect(tab.parent).toBe('und-tabs');
    expect(withFamily(catalog, tab).map((c) => c.tag)).toEqual([
      'und-tab',
      'und-tab-panel',
      'und-tabs',
    ]);
  });
});

describe('frameworks', () => {
  it.each([
    [{ 'package.json': '{"dependencies":{"next":"15","react":"19"}}' }, 'next'],
    [{ 'package.json': '{"dependencies":{"react":"19"},"devDependencies":{"vite":"7"}}' }, 'react'],
    [{ 'package.json': '{"dependencies":{"vue":"3"}}' }, 'vue'],
    [{ 'package.json': '{"dependencies":{"nuxt":"4"}}' }, 'vue'],
    [{ 'package.json': '{"dependencies":{"@angular/core":"21"}}' }, 'angular'],
    [{ 'package.json': '{"devDependencies":{"@sveltejs/kit":"2","svelte":"5"}}' }, 'svelte'],
    [{ 'package.json': '{"dependencies":{"solid-js":"2"}}' }, 'solid'],
    [{ 'package.json': '{"devDependencies":{"vite":"7"}}' }, 'vite'],
    [{ 'package.json': '{"name":"x"}' }, 'vite'],
    [{ 'composer.json': '{}' }, 'php'],
    [{ 'public/index.php': '<?php' }, 'php'],
    [{ 'index.html': '<!doctype html>' }, 'html'],
    [{}, 'html'],
  ])('detects %j as %s', (files, expected) => {
    expect(detectProject(project(files)).framework).toBe(expected);
  });

  it('detects the package manager, TypeScript and installed packages', () => {
    const d = detectProject(
      project({
        'package.json': '{"dependencies":{"@und-ui/core":"^0.2.0"}}',
        'pnpm-lock.yaml': '',
        'tsconfig.json': '{}',
        'src/main.ts': '',
      }),
    );
    expect(d.packageManager).toBe('pnpm');
    expect(d.typescript).toBe(true);
    expect(d.undPackages).toEqual({ '@und-ui/core': '^0.2.0' });
    expect(d.srcDir).toBe('src');
    expect(
      detectProject(project({ 'package.json': '{"packageManager":"yarn@4.1.0"}' })).packageManager,
    ).toBe('yarn');
    expect(detectProject(project({ 'package.json': '{}', 'bun.lock': '' })).packageManager).toBe(
      'bun',
    );
  });

  it('builds install commands', () => {
    expect(installCommand('npm', ['a'])).toEqual(['npm', 'install', 'a']);
    expect(installCommand('pnpm', ['a'])).toEqual(['pnpm', 'add', 'a']);
    expect(installCommand('deno', ['a'])).toEqual(['deno', 'add', 'npm:a']);
  });

  it('imports one core entry per family and one wrapper subpath per tag', () => {
    const catalog = loadCatalog();
    const family = withFamily(catalog, findComponent(catalog, 'tabs'));
    expect(componentImports('vite', family)).toEqual(["import '@und-ui/core/tabs.js';"]);
    expect(componentImports('react', family)).toEqual([
      "import { UndTab } from '@und-ui/react/tab';",
      "import { UndTabPanel } from '@und-ui/react/tab-panel';",
      "import { UndTabs } from '@und-ui/react/tabs';",
    ]);
    expect(componentImports('html', family)).toEqual([]);
  });
});

describe('AGENTS.md block', () => {
  it('creates, appends and replaces in place', () => {
    const block = `${AGENTS_START}\nv1\n${AGENTS_END}`;
    const created = upsertBlock(undefined, block);
    expect(created).toContain('v1');
    const appended = upsertBlock('# Mine\n\nKeep me.\n', block);
    expect(appended.startsWith('# Mine\n\nKeep me.')).toBe(true);
    const replaced = upsertBlock(appended, `${AGENTS_START}\nv2\n${AGENTS_END}`);
    expect(replaced).toContain('v2');
    expect(replaced).not.toContain('v1');
    expect(replaced.match(/UND-UI:START/g)).toHaveLength(1);
  });
});

describe('describeTemplate', () => {
  it('reads title, description, category and elements', () => {
    const t = describeTemplate(
      '<title>Pricing &amp; plans</title><meta name="description" content="Three tiers."><meta name="und:category" content="marketing"><und-card></und-card><und-button></und-button><und-card>',
      'pricing',
    );
    expect(t).toEqual({
      title: 'Pricing & plans',
      description: 'Three tiers.',
      category: 'marketing',
      components: ['und-button', 'und-card'],
    });
  });
  it('reads the optional needs list and ignores unknown packages', () => {
    const t = describeTemplate(
      '<!-- template: {"title":"Stats","description":"Charts.","needs":["charts","nope"]} --><und-chart></und-chart>',
      'stats',
    );
    expect(t.needs).toEqual(['charts']);
    expect(
      describeTemplate('<!-- template: {"title":"A","description":"B"} -->', 'a').needs,
    ).toBeUndefined();
  });
  it('falls back to the leading comment and the slug', () => {
    const t = describeTemplate(
      '<!-- Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md -->\n<!--\n  A settings page.\n-->',
      'settings-page',
    );
    expect(t.title).toBe('Settings page');
    expect(t.description).toBe('A settings page.');
  });
});

describe('assertSafeInstall', () => {
  it('accepts the commands und builds', () => {
    for (const pm of ['npm', 'pnpm', 'yarn', 'bun', 'deno']) {
      const argv = installCommand(pm, ['@und-ui/core', '@und-ui/react']);
      expect(assertSafeInstall(argv)).toBe(argv);
    }
  });
  it('refuses shell metacharacters and foreign names', () => {
    for (const bad of [
      'foo&calc',
      '@und-ui/core&calc',
      '@und-ui/core;rm',
      'lodash',
      '@und-ui/a b',
      '$(x)',
      '@und-ui/..|x',
    ]) {
      expect(() => assertSafeInstall(['npm', 'install', bad])).toThrow(/unsafe package name/);
    }
  });
  it('refuses unknown managers and verbs', () => {
    expect(() => assertSafeInstall(['calc', 'install', '@und-ui/core'])).toThrow(/package manager/);
    expect(() => assertSafeInstall(['npm', 'exec', '@und-ui/core'])).toThrow(/unknown command/);
    expect(() => assertSafeInstall(['npm&calc', 'install', '@und-ui/core'])).toThrow(
      /package manager/,
    );
  });
});
