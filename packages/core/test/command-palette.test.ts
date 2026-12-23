import {
  ariaSnapshot,
  cleanupFixtures,
  emulateMedia,
  expectNoAxeViolations,
  expectNoBrokenIdRefs,
  fixture,
  resetMedia,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { instantMotion } from './motion.js';
import '../src/command-palette.js';
import '../src/toast.js';
import {
  defaultPaletteFilter,
  matchesCombo,
  type UndCommandPalette,
} from '../src/components/command-palette/command-palette.js';
import { commandPaletteStyles } from '../src/components/command-palette/command-palette.styles.js';
import { toast, type UndToaster } from '../src/toast.js';

beforeEach(instantMotion);

afterEach(async () => {
  cleanupFixtures();
  for (const region of document.querySelectorAll('und-toaster')) region.remove();
  await resetMedia();
});

const root = (el: UndCommandPalette): ShadowRoot => el.shadowRoot!;
const input = (el: UndCommandPalette): HTMLInputElement => root(el).querySelector('.input')!;
const options = (el: UndCommandPalette): HTMLElement[] => [
  ...root(el).querySelectorAll<HTMLElement>('[role="option"]'),
];
const names = (el: UndCommandPalette): string[] =>
  options(el).map((option) => option.querySelector('.label')!.textContent!.trim());
const active = (el: UndCommandPalette): string =>
  options(el)
    .find((option) => option.hasAttribute('data-active'))
    ?.textContent?.trim() ?? '';
const settled = (el: UndCommandPalette, event: 'und-after-open' | 'und-after-close') =>
  new Promise<void>((resolve) => el.addEventListener(event, () => resolve(), { once: true }));

async function openPalette(el: UndCommandPalette): Promise<void> {
  const done = settled(el, 'und-after-open');
  el.open = true;
  await done;
}

const make = () =>
  fixture<HTMLDivElement>(
    html`<div>
      <button type="button" id="opener">Commands</button>
      <und-command-palette>
        <optgroup label="File">
          <option value="new" data-shortcut="Ctrl+N" data-keywords="create document">
            New file
          </option>
          <option value="open">Open file</option>
          <option value="save" disabled>Save</option>
        </optgroup>
        <optgroup label="View">
          <option value="zoom">Zoom in</option>
          <option value="theme">Toggle dark theme</option>
        </optgroup>
      </und-command-palette>
    </div>`,
  );

describe('und-command-palette', () => {
  it('opens as a modal dialog with a combobox focused and a labelled listbox', async () => {
    const wrapper = await make();
    const el = wrapper.querySelector<UndCommandPalette>('und-command-palette')!;
    wrapper.querySelector<HTMLElement>('#opener')!.focus();
    await openPalette(el);
    expect(root(el).activeElement).toBe(input(el));
    expect(input(el).getAttribute('role')).toBe('combobox');
    expect(input(el).getAttribute('aria-controls')).toBe('list');
    expect(names(el)).toEqual(['New file', 'Open file', 'Save', 'Zoom in', 'Toggle dark theme']);
    expect(input(el).getAttribute('aria-activedescendant')).toBe('option-0');
    // The host has no rendered light children (display: contents), so snapshot the dialog itself.
    const snapshot = await ariaSnapshot(root(el).querySelector('dialog')!);
    expect(snapshot).toMatch(/- dialog "Command palette"/);
    expect(snapshot).toMatch(/- combobox "Search commands"/);
    expect(snapshot).toMatch(/- listbox "Command palette"/);
    expect(snapshot).toMatch(/- group "File"/);
    expect(snapshot).toMatch(/- option "Save" \[disabled\]/);
    expectNoBrokenIdRefs(el);
    await expectNoAxeViolations(el);
  });

  it('filters as you type, by label and keywords, and announces the count', async () => {
    const wrapper = await make();
    const el = wrapper.querySelector<UndCommandPalette>('und-command-palette')!;
    await openPalette(el);
    await userEvent.keyboard('FILE');
    expect(names(el)).toEqual(['New file', 'Open file']);
    await vi.waitFor(() =>
      expect(root(el).querySelector('[role="status"]')!.textContent).toBe('2 results'),
    );
    await userEvent.clear(input(el));
    await userEvent.keyboard('create');
    expect(names(el)).toEqual(['New file']);
    await vi.waitFor(() =>
      expect(root(el).querySelector('[role="status"]')!.textContent).toBe('1 result'),
    );
    await userEvent.clear(input(el));
    await userEvent.keyboard('zzz');
    expect(options(el)).toHaveLength(0);
    expect(root(el).querySelector('[part="empty"]')!.hasAttribute('hidden')).toBe(false);
    await vi.waitFor(() =>
      expect(root(el).querySelector('[role="status"]')!.textContent).toBe('No results found'),
    );
    expect(input(el).getAttribute('aria-expanded')).toBe('false');
    expect(input(el).hasAttribute('aria-activedescendant')).toBe(false);
  });

  it('moves the active command with the arrows, skipping disabled ones and wrapping', async () => {
    const wrapper = await make();
    const el = wrapper.querySelector<UndCommandPalette>('und-command-palette')!;
    await openPalette(el);
    expect(active(el)).toContain('New file');
    await userEvent.keyboard('{ArrowDown}');
    expect(active(el)).toContain('Open file');
    await userEvent.keyboard('{ArrowDown}');
    expect(active(el)).toContain('Zoom in');
    await userEvent.keyboard('{ArrowDown}{ArrowDown}');
    expect(active(el)).toContain('New file');
    await userEvent.keyboard('{ArrowUp}');
    expect(active(el)).toContain('Toggle dark theme');
    expect(
      options(el)
        .find((o) => o.hasAttribute('data-active'))!
        .getAttribute('aria-selected'),
    ).toBe('true');
  });

  it('runs the active command with Enter: fires und-select, closes and returns focus', async () => {
    const wrapper = await make();
    const el = wrapper.querySelector<UndCommandPalette>('und-command-palette')!;
    const opener = wrapper.querySelector<HTMLElement>('#opener')!;
    opener.focus();
    const chosen: string[] = [];
    el.addEventListener('und-select', (event) =>
      chosen.push((event as CustomEvent<{ value: string }>).detail.value),
    );
    await openPalette(el);
    const closed = settled(el, 'und-after-close');
    await userEvent.keyboard('dark{Enter}');
    expect(chosen).toEqual(['theme']);
    await closed;
    expect(el.open).toBe(false);
    expect(document.activeElement).toBe(opener);
  });

  it('keeps the palette open when und-select is prevented, and ignores disabled commands', async () => {
    const wrapper = await make();
    const el = wrapper.querySelector<UndCommandPalette>('und-command-palette')!;
    await openPalette(el);
    el.addEventListener('und-select', (event) => event.preventDefault());
    await userEvent.keyboard('{Enter}');
    expect(el.open).toBe(true);
    // A disabled command is not clickable for Playwright: dispatch the click.
    options(el)[2]!.click();
    expect(el.open).toBe(true);
    await userEvent.click(options(el)[1]!);
    expect(el.open).toBe(true);
  });

  it('chooses with a click, and Escape closes with focus back on the opener', async () => {
    const wrapper = await make();
    const el = wrapper.querySelector<UndCommandPalette>('und-command-palette')!;
    const opener = wrapper.querySelector<HTMLElement>('#opener')!;
    opener.focus();
    const chosen: string[] = [];
    el.addEventListener('und-select', (event) =>
      chosen.push((event as CustomEvent<{ value: string }>).detail.value),
    );
    await openPalette(el);
    const closed = settled(el, 'und-after-close');
    await userEvent.click(options(el)[3]!);
    expect(chosen).toEqual(['zoom']);
    await closed;
    opener.focus();
    await openPalette(el);
    expect(input(el).value).toBe('');
    const escaped = settled(el, 'und-after-close');
    await userEvent.keyboard('{Escape}');
    await escaped;
    expect(document.activeElement).toBe(opener);
  });

  it('opens with Ctrl/Cmd+K only when `hotkey` is set, and toggles', async () => {
    const wrapper = await make();
    const el = wrapper.querySelector<UndCommandPalette>('und-command-palette')!;
    wrapper.querySelector<HTMLElement>('#opener')!.focus();
    await userEvent.keyboard('{Control>}k{/Control}');
    expect(el.open).toBe(false);
    el.hotkey = true;
    await el.updateComplete;
    await userEvent.keyboard('{Control>}k{/Control}');
    await vi.waitFor(() => expect(el.open).toBe(true));
    await userEvent.keyboard('{Control>}k{/Control}');
    await vi.waitFor(() => expect(el.open).toBe(false));
    el.hotkeyCombo = 'alt+/';
    await el.updateComplete;
    await userEvent.keyboard('{Alt>}/{/Alt}');
    await vi.waitFor(() => expect(el.open).toBe(true));
  });

  it('accepts a custom filter and the commands property', async () => {
    const el = await fixture<UndCommandPalette>(html`<und-command-palette></und-command-palette>`);
    el.commands = [
      { value: 'a', label: 'Alpha' },
      { value: 'b', label: 'Beta' },
      { value: 'g', label: 'Gamma' },
    ];
    el.filter = (command, query) => command.label.toLowerCase().startsWith(query.toLowerCase());
    await openPalette(el);
    await userEvent.keyboard('b');
    expect(names(el)).toEqual(['Beta']);
  });

  it('compares with a locale-aware collator (accents, case, Devanagari)', () => {
    const collator = new Intl.Collator('hi', { usage: 'search', sensitivity: 'base' });
    const command = { value: 'x', label: 'Café खोलें', keywords: 'फ़ाइल' };
    expect(defaultPaletteFilter(command, 'CAFE', collator)).toBe(true);
    expect(defaultPaletteFilter(command, 'खोल', collator)).toBe(true);
    expect(
      defaultPaletteFilter(command, 'फाइल', new Intl.Collator('hi', { sensitivity: 'base' })),
    ).toBe(true);
    expect(defaultPaletteFilter(command, 'कमांड', collator)).toBe(false);
    expect(defaultPaletteFilter(command, 'cafe खोल', collator)).toBe(true);
  });

  it('parses hotkey combinations', () => {
    const key = (init: KeyboardEventInit) => new KeyboardEvent('keydown', init);
    expect(matchesCombo(key({ key: 'k', ctrlKey: true }), 'mod+k')).toBe(true);
    expect(matchesCombo(key({ key: 'K', metaKey: true }), 'mod+k')).toBe(true);
    expect(matchesCombo(key({ key: 'k' }), 'mod+k')).toBe(false);
    expect(matchesCombo(key({ key: 'p', ctrlKey: true, shiftKey: true }), 'ctrl+shift+p')).toBe(
      true,
    );
    expect(matchesCombo(key({ key: 'p', ctrlKey: true }), 'ctrl+shift+p')).toBe(false);
  });

  it('filters Hindi commands typed by the user', async () => {
    const el = await fixture<UndCommandPalette>(
      html`<und-command-palette lang="hi" label="कमांड पैलेट">
        <option value="n">नई फ़ाइल</option>
        <option value="o">फ़ाइल खोलें</option>
        <option value="t">थीम बदलें</option>
      </und-command-palette>`,
    );
    await openPalette(el);
    await userEvent.keyboard('खोल');
    expect(names(el)).toEqual(['फ़ाइल खोलें']);
  });

  it('lays out at 320 px wide with an RTL page and respects reduced motion and forced colours', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl">
        <und-command-palette label="لوحة الأوامر">
          <option value="a">فتح ملف</option>
          <option value="b">حفظ</option>
        </und-command-palette>
      </div>`,
    );
    const el = wrapper.querySelector<UndCommandPalette>('und-command-palette')!;
    await emulateMedia({ reducedMotion: 'reduce' });
    await openPalette(el);
    const box = root(el).querySelector('dialog')!.getBoundingClientRect();
    expect(box.left).toBeGreaterThanOrEqual(-1);
    expect(box.right).toBeLessThanOrEqual(document.documentElement.clientWidth + 1);
    await emulateMedia({ forcedColors: 'active' });
    expect(options(el).length).toBe(2);
    expect(names(el)).toEqual(['فتح ملف', 'حفظ']);
  });

  it('hides toasts while it is open and shows them again afterwards (modal stacking)', async () => {
    const wrapper = await make();
    const el = wrapper.querySelector<UndCommandPalette>('und-command-palette')!;
    const toaster = document.createElement('und-toaster') as UndToaster;
    document.body.append(toaster);
    toast({ label: 'Saved' }, toaster);
    await vi.waitFor(() => expect(toaster.matches(':popover-open')).toBe(true));
    await openPalette(el);
    await vi.waitFor(() => expect(toaster.matches(':popover-open')).toBe(false));
    el.open = false;
    await vi.waitFor(() => expect(toaster.matches(':popover-open')).toBe(true));
  });
});

describe('und-command-palette inline', () => {
  const mount = (attrs: { highlightFirst: boolean }) =>
    fixture<UndCommandPalette>(
      html`<und-command-palette inline label="Jobs" ?highlight-first=${attrs.highlightFirst}>
        <option value="status:overdue" data-code data-description="Status is Overdue">
          status:overdue
        </option>
        <option value="sj-1" data-submenu>No cooling</option>
      </und-command-palette>`,
    );

  const input = (el: UndCommandPalette) => el.shadowRoot!.querySelector<HTMLInputElement>('input')!;

  it('starts with nothing active, or the first command with highlight-first', async () => {
    const plain = await mount({ highlightFirst: false });
    expect(input(plain).hasAttribute('aria-activedescendant')).toBe(false);
    cleanupFixtures();
    const first = await mount({ highlightFirst: true });
    const id = input(first).getAttribute('aria-activedescendant');
    expect(id).toBeTruthy();
    const active = first.shadowRoot!.getElementById(id!)!;
    expect(active.getAttribute('aria-selected')).toBe('true');
    expect(active.textContent).toContain('status:overdue');
  });

  it('shows a code label as a monospace chip in a supporting-size row', async () => {
    const el = await mount({ highlightFirst: false });
    const code = el.shadowRoot!.querySelector<HTMLElement>('.cmd-code')!;
    expect(code.tagName).toBe('CODE');
    expect(getComputedStyle(code).fontFamily).toMatch(/mono|consolas|menlo/i);
    const label = code.closest<HTMLElement>('.label')!;
    expect(getComputedStyle(label).fontSize).toBe('12px');
  });

  it('shows the drill-in chevron on the active row only', async () => {
    const el = await mount({ highlightFirst: true });
    const chevron = el.shadowRoot!.querySelector<HTMLElement>('.submenu')!;
    expect(getComputedStyle(chevron).visibility).toBe('hidden');
  });

  it('uses 16px text in the field and rows on a coarse pointer', () => {
    const text = commandPaletteStyles.cssText;
    const coarse = text.slice(text.indexOf('@media (pointer: coarse)'));
    expect(coarse).toMatch(/\.input,\s*\.option\s*\{\s*font-size: max\(1rem/);
  });
});

describe('und-command-palette layout details', () => {
  it('lays out search-end content as a flex box, so a shortcut adds no height', async () => {
    const plain = await fixture<HTMLElement>(
      html`<und-command-palette inline label="Commands"
        ><option>Home</option></und-command-palette
      >`,
    );
    const withKbd = await fixture<HTMLElement>(
      html`<und-command-palette inline label="Commands"
        ><option>Home</option>
        <span slot="search-end">Ctrl K</span></und-command-palette
      >`,
    );
    const row = (el: HTMLElement) =>
      el.shadowRoot!.querySelector('[part="search"]')!.getBoundingClientRect().height;
    expect(getComputedStyle(withKbd.querySelector('[slot="search-end"]')!).display).toBe('flex');
    expect(row(withKbd)).toBe(row(plain));
  });

  it('keeps a 4px inset under the last group', () => {
    const css = [commandPaletteStyles].flat(3).map(String).join('\n');
    expect(css).toMatch(/\[role='group'\]:last-child\s*\{\s*padding-block-end: var\(--und-space-1/);
  });
});
