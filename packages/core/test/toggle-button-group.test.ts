import {
  ariaSnapshot,
  cleanupFixtures,
  expectNoAxeViolations,
  expectRoleAndName,
  fixture,
  resetMedia,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import '../src/button.js';
import '../src/icon-button.js';
import '../src/toggle-button-group.js';
import '../src/toolbar.js';
import type { UndToggleButtonGroup } from '../src/toggle-button-group.js';
import { submitForm } from './helpers.js';

afterEach(async () => {
  cleanupFixtures();
  await resetMedia();
});

const inner = (el: Element): HTMLButtonElement => el.shadowRoot!.querySelector('button')!;

const mountForm = (multiple: boolean) =>
  fixture<HTMLFormElement>(
    html`<form>
      <button
        type="button"
        id="before"
        style="min-inline-size: 24px; min-block-size: 24px; margin: 4px"
      >
        Before
      </button>
      <und-toggle-button-group label="Text style" name="style" ?multiple=${multiple}>
        <und-button variant="outline" value="bold">Bold</und-button>
        <und-button variant="outline" value="italic">Italic</und-button>
        <und-button variant="outline" value="underline" disabled>Underline</und-button>
        <und-button variant="outline" value="strike">Strike</und-button>
      </und-toggle-button-group>
      <button
        type="button"
        id="after"
        style="min-inline-size: 24px; min-block-size: 24px; margin: 4px"
      >
        After
      </button>
    </form>`,
  );

describe('und-toggle-button-group', () => {
  it('exposes a named group of toggle buttons with aria-pressed', async () => {
    const form = await mountForm(true);
    const group = form.querySelector<UndToggleButtonGroup>('und-toggle-button-group')!;
    await group.updateComplete;
    await expectRoleAndName(group, 'group', 'Text style');
    const items = [...group.querySelectorAll('und-button')];
    await Promise.all(items.map((item) => item.updateComplete));
    expect(items.map((item) => inner(item).getAttribute('aria-pressed'))).toEqual([
      'false',
      'false',
      'false',
      'false',
    ]);
    expect(await ariaSnapshot(group)).toContain('button "Bold"');
    await expectNoAxeViolations(form);
  });

  it('single selection: one pressed item, press again clears, required keeps it', async () => {
    const onChange = vi.fn();
    const form = await mountForm(false);
    const group = form.querySelector<UndToggleButtonGroup>('und-toggle-button-group')!;
    group.addEventListener('und-change', (event) => onChange((event as CustomEvent).detail));
    await group.updateComplete;
    const [bold, italic] = [...group.querySelectorAll('und-button')] as unknown as [
      HTMLElement,
      HTMLElement,
    ];
    await userEvent.click(bold);
    expect(group.value).toEqual(['bold']);
    await userEvent.click(italic);
    expect(group.value).toEqual(['italic']);
    await group.updateComplete;
    expect(inner(bold).getAttribute('aria-pressed')).toBe('false');
    expect(inner(italic).getAttribute('aria-pressed')).toBe('true');
    await userEvent.click(italic);
    expect(group.value).toEqual([]);
    group.required = true;
    group.value = ['bold'];
    await group.updateComplete;
    await userEvent.click(bold);
    expect(group.value).toEqual(['bold']);
    expect(onChange).toHaveBeenCalledWith({ value: ['bold'] });
  });

  it('multiple selection toggles each item and submits one entry per pressed item', async () => {
    const form = await mountForm(true);
    const group = form.querySelector<UndToggleButtonGroup>('und-toggle-button-group')!;
    await group.updateComplete;
    const [bold, italic, , strike] = [...group.querySelectorAll('und-button')] as HTMLElement[];
    await userEvent.click(strike!);
    await userEvent.click(bold!);
    await userEvent.click(italic!);
    await userEvent.click(italic!);
    expect(group.value).toEqual(['bold', 'strike']);
    expect(submitForm(form)?.getAll('style')).toEqual(['bold', 'strike']);
  });

  it('keeps one tab stop and moves with arrow keys, skipping disabled items, mirrored in RTL', async () => {
    const form = await mountForm(false);
    const group = form.querySelector<UndToggleButtonGroup>('und-toggle-button-group')!;
    await group.updateComplete;
    const items = [...group.querySelectorAll('und-button')] as HTMLElement[];
    expect(items.map((item) => item.tabIndex)).toEqual([0, -1, -1, -1]);
    form.querySelector<HTMLButtonElement>('#before')!.focus();
    await userEvent.keyboard('{Tab}');
    expect(document.activeElement).toBe(items[0]);
    await userEvent.keyboard('{ArrowRight}');
    expect(document.activeElement).toBe(items[1]);
    await userEvent.keyboard('{ArrowRight}');
    expect(document.activeElement).toBe(items[3]);
    await userEvent.keyboard('{Home}');
    expect(document.activeElement).toBe(items[0]);
    await userEvent.keyboard('{End}');
    expect(document.activeElement).toBe(items[3]);
    await userEvent.keyboard('{Tab}');
    expect(document.activeElement?.id).toBe('after');
    // Space presses the focused item.
    items[1]!.focus();
    await userEvent.keyboard(' ');
    expect(group.value).toEqual(['italic']);
  });

  it('mirrors the arrow keys in RTL', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl">
        <und-toggle-button-group label="محاذاة">
          <und-button value="a">أ</und-button>
          <und-button value="b">ب</und-button>
        </und-toggle-button-group>
      </div>`,
    );
    const group = wrapper.querySelector<UndToggleButtonGroup>('und-toggle-button-group')!;
    await group.updateComplete;
    const [a, b] = [...group.querySelectorAll('und-button')] as HTMLElement[];
    a!.focus();
    await userEvent.keyboard('{ArrowLeft}');
    expect(document.activeElement).toBe(b);
  });

  it('validates required as a group and resets to the initial selection', async () => {
    const form = await fixture<HTMLFormElement>(
      html`<form>
        <und-toggle-button-group label="Days" name="day" multiple required value="mon">
          <und-button value="mon">Mon</und-button>
          <und-button value="tue">Tue</und-button>
        </und-toggle-button-group>
      </form>`,
    );
    const group = form.querySelector<UndToggleButtonGroup>('und-toggle-button-group')!;
    await group.updateComplete;
    expect(form.checkValidity()).toBe(true);
    await userEvent.click(group.querySelector('und-button')!);
    expect(group.value).toEqual([]);
    await group.updateComplete;
    expect(form.checkValidity()).toBe(false);
    expect(group.validationMessage).toBe('Select at least one option.');
    form.reset();
    await group.updateComplete;
    expect(group.value).toEqual(['mon']);
    expect(form.checkValidity()).toBe(true);
  });

  it('works with native buttons and inside a toolbar', async () => {
    const toolbar = await fixture<HTMLElement>(
      html`<und-toolbar label="Editor">
        <und-toggle-button-group label="Weight" multiple>
          <button type="button" value="b">Bold</button>
          <button type="button" value="i">Italic</button>
        </und-toggle-button-group>
        <und-button>Save</und-button>
      </und-toolbar>`,
    );
    const group = toolbar.querySelector<UndToggleButtonGroup>('und-toggle-button-group')!;
    await group.updateComplete;
    const [bold, italic] = [...group.querySelectorAll('button')] as HTMLButtonElement[];
    await userEvent.click(bold!);
    expect(bold!.getAttribute('aria-pressed')).toBe('true');
    expect(group.value).toEqual(['b']);
    bold!.focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(document.activeElement).toBe(italic);
    await userEvent.keyboard('{ArrowRight}');
    expect(document.activeElement).toBe(toolbar.querySelector('und-button'));
  });
});
