import {
  cleanupFixtures,
  emulateMedia,
  expectNoAxeViolations,
  expectNoBrokenIdRefs,
  expectRoleAndName,
  fixture,
  nextFrame,
  resetMedia,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import '../src/textarea.js';
import type { UndTextarea } from '../src/textarea.js';
import { submitForm, systemColor } from './helpers.js';

afterEach(async () => {
  cleanupFixtures();
  await resetMedia();
});

const areaOf = (el: UndTextarea): HTMLTextAreaElement => el.querySelector('textarea')!;

describe('und-textarea', () => {
  it('renders a labelled native textarea with a description', async () => {
    const el = await fixture<UndTextarea>(
      html`<und-textarea label="About you" description="A few lines." rows="4"></und-textarea>`,
    );
    const area = areaOf(el);
    expect(area.rows).toBe(4);
    expect(area.getAttribute('dir')).toBe('auto');
    expect(area.labels?.[0]?.textContent).toBe('About you');
    await expectRoleAndName(el, 'textbox', 'About you');
    expectNoBrokenIdRefs(el);
  });

  it('has no axe violations in its documented states', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="background:#fff;color:#111">
        <und-textarea label="Default"></und-textarea>
        <und-textarea label="Auto" auto-resize></und-textarea>
        <und-textarea label="Required" required description="Help"></und-textarea>
        <und-textarea label="Invalid" error="Too short"></und-textarea>
        <und-textarea label="Disabled" disabled></und-textarea>
        <und-textarea label="Read-only" readonly value="Text"></und-textarea>
      </div>`,
    );
    await expectNoAxeViolations(wrapper);
  });

  it('grows with its content when auto-resize is set', async () => {
    const el = await fixture<UndTextarea>(
      html`<und-textarea
        label="Notes"
        rows="2"
        auto-resize
        style="inline-size: 20rem"
      ></und-textarea>`,
    );
    const area = areaOf(el);
    expect(area.classList.contains('und-textarea--auto-resize')).toBe(true);
    await nextFrame();
    const before = area.getBoundingClientRect().height;
    await userEvent.click(area);
    await userEvent.keyboard('one{Enter}two{Enter}three{Enter}four{Enter}five');
    await nextFrame();
    expect(area.getBoundingClientRect().height).toBeGreaterThan(before);
    expect(area.scrollHeight).toBeLessThanOrEqual(area.clientHeight + 1);
  });

  it('applies the resize option', async () => {
    const el = await fixture<UndTextarea>(
      html`<und-textarea label="Fixed" resize="none"></und-textarea>`,
    );
    expect(getComputedStyle(areaOf(el)).resize).toBe('none');
    el.resize = 'both';
    await el.updateComplete;
    expect(getComputedStyle(areaOf(el)).resize).toBe('both');
  });

  it('submits, validates and resets like a native textarea', async () => {
    const form = await fixture<HTMLFormElement>(
      html`<form novalidate>
        <und-textarea
          label="Address"
          name="address"
          value="Line 1"
          minlength="10"
          required
        ></und-textarea>
      </form>`,
    );
    const el = form.querySelector<UndTextarea>('und-textarea')!;
    const area = areaOf(el);
    await userEvent.clear(area);
    expect(form.checkValidity()).toBe(false);
    await el.updateComplete;
    const error = el.querySelector<HTMLElement>('.und-field__error')!;
    expect(error.hidden).toBe(false);
    expect(area.getAttribute('aria-invalid')).toBe('true');

    await userEvent.type(area, 'Flat 4, MG Road{Enter}Bengaluru');
    expect(el.value).toBe('Flat 4, MG Road\nBengaluru');
    await el.updateComplete;
    expect(error.hidden).toBe(true);
    expect(submitForm(form)?.get('address')).toBe('Flat 4, MG Road\nBengaluru');

    form.reset();
    await el.updateComplete;
    expect(el.value).toBe('Line 1');
  });

  it('honours forced colors and reduced motion', async () => {
    const el = await fixture<UndTextarea>(html`<und-textarea label="Media"></und-textarea>`);
    const area = areaOf(el);
    await emulateMedia({ reducedMotion: 'reduce' });
    await vi.waitFor(() => expect(getComputedStyle(area).transitionDuration).toBe('0s'));
    await emulateMedia({ forcedColors: 'active' });
    if (matchMedia('(forced-colors: active)').matches) {
      expect(getComputedStyle(area).borderTopColor).toBe(systemColor('CanvasText'));
    }
  });
});
