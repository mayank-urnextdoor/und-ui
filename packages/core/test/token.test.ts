import { ariaSnapshot, cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { commands, userEvent } from 'vitest/browser';
import '../src/token.js';
import type { TokenRemoveDetail, UndToken } from '../src/token.js';
import { tokenStyles } from '../src/components/token/token.styles.js';

afterEach(async () => {
  cleanupFixtures();
  await commands.undEmulateMedia({ reducedMotion: null, forcedColors: null });
});

const button = (el: UndToken): HTMLButtonElement | null => el.shadowRoot!.querySelector('button');

describe('und-token', () => {
  it('is plain text without a remove button by default', async () => {
    const el = await fixture<UndToken>(html`<und-token>Asha Rao</und-token>`);
    expect(button(el)).toBeNull();
    expect(el.label).toBe('Asha Rao');
    await expectNoAxeViolations(el);
  });

  it('has a named remove button that fires und-remove with the value', async () => {
    const el = await fixture<UndToken>(html`<und-token removable value="u1">Asha Rao</und-token>`);
    await vi.waitFor(() => expect(button(el)?.getAttribute('aria-label')).toBe('Remove Asha Rao'));
    const details: TokenRemoveDetail[] = [];
    el.addEventListener('und-remove', (e) =>
      details.push((e as CustomEvent<TokenRemoveDetail>).detail),
    );
    await userEvent.click(button(el)!);
    expect(details).toEqual([{ value: 'u1' }]);
    expect(el.isConnected).toBe(true);
    const snapshot = await ariaSnapshot(el);
    expect(snapshot).toMatch(/button "Remove Asha Rao"/);
    await expectNoAxeViolations(el);
  });

  it('works from the keyboard and uses the text as the value by default', async () => {
    const el = await fixture<UndToken>(html`<und-token removable>Ravi Nair</und-token>`);
    const onRemove = vi.fn();
    el.addEventListener('und-remove', (e) =>
      onRemove((e as CustomEvent<TokenRemoveDetail>).detail),
    );
    button(el)!.focus();
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard(' ');
    expect(onRemove).toHaveBeenCalledTimes(2);
    expect(onRemove).toHaveBeenCalledWith({ value: 'Ravi Nair' });
  });

  it('does not fire when disabled and localises the label', async () => {
    const el = await fixture<UndToken>(
      html`<und-token removable disabled remove-label="{label} हटाएँ">मीरा</und-token>`,
    );
    await vi.waitFor(() => expect(button(el)?.getAttribute('aria-label')).toBe('मीरा हटाएँ'));
    expect(button(el)!.disabled).toBe(true);
  });

  it('keeps a 24 px target for the remove button', async () => {
    const el = await fixture<UndToken>(html`<und-token removable>x</und-token>`);
    // A 16 px button whose ::after widens the pointer target.
    const remove = button(el)!;
    const box = remove.getBoundingClientRect();
    const reach = -parseFloat(getComputedStyle(remove, '::after').top);
    expect(box.width + 2 * reach).toBeGreaterThanOrEqual(24);
    expect(box.height + 2 * reach).toBeGreaterThanOrEqual(24);
  });

  it('truncates long text instead of overflowing a narrow container', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="inline-size: 120px">
        <und-token removable>${'very long token text '.repeat(6)}</und-token>
      </div>`,
    );
    const el = wrapper.querySelector<UndToken>('und-token')!;
    expect(el.getBoundingClientRect().width).toBeLessThanOrEqual(120);
  });

  it('defines forced-colors and coarse-pointer styles', () => {
    const text = tokenStyles.cssText;
    expect(text).toContain('@media (forced-colors: active)');
    expect(text).toContain('@media (pointer: coarse)');
  });
});
