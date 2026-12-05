import {
  ariaSnapshot,
  cleanupFixtures,
  expectNoAxeViolations,
  expectNoBrokenIdRefs,
  fixture,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import '../src/tree-list.js';
import type { UndTreeItem, UndTreeList } from '../src/tree-list.js';
import { treeItemStyles, treeListStyles } from '../src/components/tree-list/tree-list.styles.js';

afterEach(cleanupFixtures);

async function settled(el: UndTreeList): Promise<void> {
  for (let i = 0; i < 3; i += 1) {
    await el.updateComplete;
    await Promise.all(
      [...el.querySelectorAll<UndTreeItem>('und-tree-item')].map((n) => n.updateComplete),
    );
  }
}

async function mount(
  options: { selection?: string; dir?: string } = {},
): Promise<{ tree: UndTreeList; wrapper: HTMLElement }> {
  const wrapper = await fixture<HTMLDivElement>(
    html`<div dir=${options.dir ?? 'ltr'} style="background:#fff;color:#111">
      <button type="button" id="before" style="min-block-size:44px;min-inline-size:44px">
        Before
      </button>
      <und-tree-list label="Files" selection=${options.selection ?? 'single'}>
        <und-tree-item value="src">
          Source
          <und-tree-item value="app">App</und-tree-item>
          <und-tree-item value="lib">
            Library
            <und-tree-item value="util">Utilities</und-tree-item>
          </und-tree-item>
        </und-tree-item>
        <und-tree-item value="docs" disabled>Docs</und-tree-item>
        <und-tree-item value="readme">Readme</und-tree-item>
        <und-tree-item value="tests">
          Tests
          <und-tree-item value="unit">Unit</und-tree-item>
        </und-tree-item>
      </und-tree-list>
    </div>`,
  );
  const tree = wrapper.querySelector<UndTreeList>('und-tree-list')!;
  await settled(tree);
  return { tree, wrapper };
}

const item = (tree: UndTreeList, value: string): UndTreeItem =>
  tree.querySelector<UndTreeItem>(`und-tree-item[value="${value}"]`)!;
const focusedValue = (): string | null => document.activeElement?.getAttribute('value') ?? null;

async function enter(tree: UndTreeList): Promise<void> {
  tree.ownerDocument.querySelector<HTMLButtonElement>('#before')!.focus();
  await userEvent.keyboard('{Tab}');
}

describe('und-tree-list', () => {
  it('exposes tree, treeitems, levels, sizes and expanded state', async () => {
    const { tree } = await mount();
    expect(tree.getAttribute('role')).toBe('tree');
    expect(tree.getAttribute('aria-label')).toBe('Files');
    const src = item(tree, 'src');
    expect(src.getAttribute('role')).toBe('treeitem');
    expect(src.getAttribute('aria-level')).toBe('1');
    expect(src.getAttribute('aria-setsize')).toBe('4');
    expect(src.getAttribute('aria-posinset')).toBe('1');
    expect(src.getAttribute('aria-expanded')).toBe('false');
    expect(item(tree, 'readme').hasAttribute('aria-expanded')).toBe(false);
    expect(item(tree, 'readme').getAttribute('aria-posinset')).toBe('3');
    const util = item(tree, 'util');
    expect(util.getAttribute('aria-level')).toBe('3');
    expect(util.getAttribute('aria-setsize')).toBe('1');
    expect(item(tree, 'lib').getAttribute('aria-posinset')).toBe('2');
    expect(item(tree, 'docs').getAttribute('aria-disabled')).toBe('true');
    expectNoBrokenIdRefs(tree);
    const snapshot = await ariaSnapshot(tree);
    expect(snapshot).toMatch(/tree "Files"/);
    expect(snapshot).toMatch(/treeitem "Source"/);
  });

  it('has one tab stop and Tab moves in and out', async () => {
    const { tree } = await mount();
    const stops = [...tree.querySelectorAll<UndTreeItem>('und-tree-item')].filter(
      (i) => i.tabIndex === 0,
    );
    expect(stops).toEqual([item(tree, 'src')]);
    await enter(tree);
    expect(focusedValue()).toBe('src');
    await userEvent.keyboard('{Tab}');
    expect(tree.contains(document.activeElement)).toBe(false);
  });

  it('Arrow keys move through visible items and skip disabled ones', async () => {
    const { tree } = await mount();
    await enter(tree);
    await userEvent.keyboard('{ArrowDown}');
    expect(focusedValue()).toBe('readme');
    await userEvent.keyboard('{ArrowUp}');
    expect(focusedValue()).toBe('src');
    await userEvent.keyboard('{End}');
    expect(focusedValue()).toBe('tests');
    await userEvent.keyboard('{ArrowDown}');
    expect(focusedValue()).toBe('tests');
    await userEvent.keyboard('{Home}');
    expect(focusedValue()).toBe('src');
  });

  it('Right opens a branch then enters it; Left closes then goes to the parent', async () => {
    const { tree } = await mount();
    const onExpand = vi.fn();
    tree.addEventListener('und-expand-change', (e) => onExpand((e as CustomEvent).detail));
    await enter(tree);
    await userEvent.keyboard('{ArrowRight}');
    await settled(tree);
    expect(item(tree, 'src').expanded).toBe(true);
    expect(item(tree, 'src').getAttribute('aria-expanded')).toBe('true');
    expect(onExpand).toHaveBeenCalledWith({ expanded: true, value: 'src' });
    await userEvent.keyboard('{ArrowRight}');
    expect(focusedValue()).toBe('app');
    await userEvent.keyboard('{ArrowDown}{ArrowRight}');
    await settled(tree);
    await userEvent.keyboard('{ArrowRight}');
    expect(focusedValue()).toBe('util');
    await userEvent.keyboard('{ArrowLeft}');
    expect(focusedValue()).toBe('lib');
    await userEvent.keyboard('{ArrowLeft}');
    await settled(tree);
    expect(item(tree, 'lib').expanded).toBe(false);
    await userEvent.keyboard('{ArrowLeft}');
    expect(focusedValue()).toBe('src');
  });

  it('mirrors Left and Right in RTL', async () => {
    const { tree } = await mount({ dir: 'rtl' });
    await enter(tree);
    await userEvent.keyboard('{ArrowRight}');
    await settled(tree);
    expect(item(tree, 'src').expanded).toBe(false);
    await userEvent.keyboard('{ArrowLeft}');
    await settled(tree);
    expect(item(tree, 'src').expanded).toBe(true);
    await userEvent.keyboard('{ArrowLeft}');
    expect(focusedValue()).toBe('app');
    await userEvent.keyboard('{ArrowRight}');
    expect(focusedValue()).toBe('src');
  });

  it('collapsed branches are not reachable and focus falls back to the parent', async () => {
    const { tree } = await mount();
    item(tree, 'src').expanded = true;
    await settled(tree);
    item(tree, 'app').focus();
    expect(focusedValue()).toBe('app');
    item(tree, 'src').expanded = false;
    await settled(tree);
    expect(focusedValue()).toBe('src');
    expect(item(tree, 'src').tabIndex).toBe(0);
    expect(item(tree, 'app').tabIndex).toBe(-1);
  });

  it('* opens every branch at the current level', async () => {
    const { tree } = await mount();
    await enter(tree);
    await userEvent.keyboard('*');
    await settled(tree);
    expect(item(tree, 'src').expanded).toBe(true);
    expect(item(tree, 'tests').expanded).toBe(true);
    expect(item(tree, 'lib').expanded).toBe(false);
  });

  it('typeahead jumps to a label and skips disabled items', async () => {
    const { tree } = await mount();
    await enter(tree);
    await userEvent.keyboard('t');
    expect(focusedValue()).toBe('tests');
    await new Promise((resolve) => setTimeout(resolve, 600));
    await userEvent.keyboard('d');
    // "Docs" is disabled, so the search finds nothing and focus stays.
    expect(focusedValue()).toBe('tests');
    await new Promise((resolve) => setTimeout(resolve, 600));
    await userEvent.keyboard('r');
    expect(focusedValue()).toBe('readme');
  });

  it('single selection: Enter and Space select, one at a time', async () => {
    const { tree } = await mount();
    const onSelect = vi.fn();
    tree.addEventListener('und-select', (e) => onSelect((e as CustomEvent).detail.value));
    const onActivate = vi.fn();
    tree.addEventListener('und-activate', () => onActivate());
    await enter(tree);
    await userEvent.keyboard('{Enter}');
    await settled(tree);
    expect(item(tree, 'src').getAttribute('aria-selected')).toBe('true');
    expect(onActivate).toHaveBeenCalledTimes(1);
    await userEvent.keyboard('{ArrowDown} ');
    await settled(tree);
    expect(item(tree, 'src').getAttribute('aria-selected')).toBe('false');
    expect(item(tree, 'readme').getAttribute('aria-selected')).toBe('true');
    expect(tree.value).toEqual(['readme']);
    expect(onSelect).toHaveBeenLastCalledWith(['readme']);
    expect(tree.hasAttribute('aria-multiselectable')).toBe(false);
  });

  it('multiple selection: Space toggles, aria-multiselectable is set', async () => {
    const { tree } = await mount({ selection: 'multiple' });
    expect(tree.getAttribute('aria-multiselectable')).toBe('true');
    await enter(tree);
    await userEvent.keyboard(' ');
    await userEvent.keyboard('{ArrowDown} ');
    await settled(tree);
    expect(tree.value).toEqual(['src', 'readme']);
    await userEvent.keyboard(' ');
    await settled(tree);
    expect(tree.value).toEqual(['src']);
  });

  it('selection none has no aria-selected; click selects in single mode', async () => {
    const { tree } = await mount({ selection: 'none' });
    expect(item(tree, 'src').hasAttribute('aria-selected')).toBe(false);
    tree.selection = 'single';
    await settled(tree);
    const row = item(tree, 'readme').shadowRoot!.querySelector<HTMLElement>('.row')!;
    await userEvent.click(row);
    await settled(tree);
    expect(item(tree, 'readme').selected).toBe(true);
    expect(document.activeElement).toBe(item(tree, 'readme'));
  });

  it('clicking the chevron toggles without selecting', async () => {
    const { tree } = await mount();
    const toggle = item(tree, 'src').shadowRoot!.querySelector<HTMLElement>('.toggle')!;
    await userEvent.click(toggle);
    await settled(tree);
    expect(item(tree, 'src').expanded).toBe(true);
    expect(item(tree, 'src').selected).toBe(false);
  });

  it('disabled items cannot be selected or focused', async () => {
    const { tree } = await mount();
    const docs = item(tree, 'docs');
    expect(docs.hasAttribute('tabindex')).toBe(false);
    await userEvent.click(docs.shadowRoot!.querySelector<HTMLElement>('.row')!);
    expect(docs.selected).toBe(false);
  });

  it('lazy branches fire und-load-children, show busy state and accept children', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <und-tree-list label="Remote">
          <und-tree-item value="remote" lazy>Remote</und-tree-item>
        </und-tree-list>
      </div>`,
    );
    const tree = wrapper.querySelector<UndTreeList>('und-tree-list')!;
    await settled(tree);
    const branch = item(tree, 'remote');
    expect(branch.getAttribute('aria-expanded')).toBe('false');
    const loads = vi.fn();
    tree.addEventListener('und-load-children', (e) => loads((e as CustomEvent).detail));
    branch.focus();
    await userEvent.keyboard('{ArrowRight}');
    await settled(tree);
    expect(loads).toHaveBeenCalledWith({ value: 'remote' });
    expect(branch.loading).toBe(true);
    expect(branch.getAttribute('aria-busy')).toBe('true');
    const child = document.createElement('und-tree-item');
    child.setAttribute('value', 'child');
    child.textContent = 'Loaded child';
    branch.append(child);
    await vi.waitFor(() => expect(branch.loading).toBe(false));
    await settled(tree);
    expect(branch.hasAttribute('aria-busy')).toBe(false);
    expect(child.slot).toBe('children');
    expect(child.getAttribute('aria-level')).toBe('2');
    expect(branch.getAttribute('aria-expanded')).toBe('true');
    // Closing and reopening does not ask again while children exist.
    branch.expanded = false;
    await settled(tree);
    branch.expanded = true;
    await settled(tree);
    expect(loads).toHaveBeenCalledTimes(1);
  });

  it('has no axe violations (collapsed, expanded, selected, disabled, RTL)', async () => {
    const { tree, wrapper } = await mount({ dir: 'rtl' });
    item(tree, 'src').expanded = true;
    item(tree, 'readme').selected = true;
    await settled(tree);
    await expectNoAxeViolations(wrapper);
  });

  it('updates levels when items are added and removed', async () => {
    const { tree } = await mount();
    const extra = document.createElement('und-tree-item');
    extra.setAttribute('value', 'extra');
    extra.textContent = 'Extra';
    tree.append(extra);
    await vi.waitFor(() => expect(extra.getAttribute('aria-posinset')).toBe('5'));
    expect(item(tree, 'src').getAttribute('aria-setsize')).toBe('5');
    extra.remove();
    await settled(tree);
    await vi.waitFor(() => expect(item(tree, 'src').getAttribute('aria-setsize')).toBe('4'));
  });

  it('ships forced-colors, reduced-motion and coarse-pointer styles with logical properties', () => {
    const text = treeItemStyles.cssText;
    expect(text).toContain('@media (forced-colors: active)');
    expect(text).toContain('@media (prefers-reduced-motion: reduce)');
    expect(text).toContain('@media (pointer: coarse)');
    expect(text).not.toMatch(/margin-left|padding-left|border-left/);
    expect(treeListStyles.cssText).toContain(':host');
  });

  it('row targets are at least 24 px tall', async () => {
    const { tree } = await mount();
    const row = item(tree, 'readme').shadowRoot!.querySelector<HTMLElement>('.row')!;
    expect(row.getBoundingClientRect().height).toBeGreaterThanOrEqual(24);
  });

  it('sets the row padding from density', async () => {
    const { tree } = await mount();
    const row = item(tree, 'readme').shadowRoot!.querySelector<HTMLElement>('.row')!;
    expect(tree.getAttribute('density')).toBe('balanced');
    expect(getComputedStyle(row).paddingTop).toBe('8px');
    tree.density = 'compact';
    await tree.updateComplete;
    expect(getComputedStyle(row).paddingTop).toBe('4px');
    tree.density = 'spacious';
    await tree.updateComplete;
    expect(getComputedStyle(row).paddingTop).toBe('12px');
    expect(getComputedStyle(item(tree, 'readme')).paddingTop).toBe('1px');
  });

  it('survives an item upgrading before its tree list is defined', () => {
    const tree = document.createElement('und-tree-list');
    const leaf = document.createElement('und-tree-item');
    tree.append(leaf);
    document.body.append(tree);
    // The tree is already upgraded here; emulate the early state through the getter guard.
    Object.defineProperty(tree, 'requestSync', { value: undefined, configurable: true });
    expect(() => leaf.dispatchEvent(new Event('x'))).not.toThrow();
    expect(leaf.tree).toBeNull();
    expect(() => {
      leaf.remove();
      document.body.append(leaf);
    }).not.toThrow();
    tree.remove();
    leaf.remove();
  });
});
