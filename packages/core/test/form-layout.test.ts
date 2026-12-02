import { cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it } from 'vitest';
import '../src/form-layout.js';
import '../src/form-field.js';
import type { UndFormLayout } from '../src/form-layout.js';

afterEach(cleanupFixtures);

const form = (width: number) =>
  fixture<HTMLElement>(
    html`<div style="inline-size:${width}px">
      <und-form-layout>
        <und-form-field label="Full name"><input name="name" autocomplete="name" /></und-form-field>
        <und-form-field label="पता" description="House and street">
          <input name="address" />
        </und-form-field>
      </und-form-layout>
    </div>`,
  );

const rects = (field: Element) => ({
  label: field.querySelector('label')!.getBoundingClientRect(),
  input: field.querySelector('input')!.getBoundingClientRect(),
});

describe('und-form-layout', () => {
  it('puts labels and fields in two columns on a wide layout', async () => {
    const wrapper = await form(900);
    const layout = wrapper.querySelector<UndFormLayout>('und-form-layout')!;
    const [first, second] = layout.querySelectorAll('und-form-field');
    const a = rects(first!);
    const b = rects(second!);
    expect(a.input.left).toBeGreaterThan(a.label.right - 1);
    expect(Math.abs(a.label.top - a.input.top)).toBeLessThan(8);
    // Columns line up across rows.
    expect(Math.round(a.input.left)).toBe(Math.round(b.input.left));
    expect(Math.round(a.label.left)).toBe(Math.round(b.label.left));
    await expectNoAxeViolations(wrapper);
  });

  it('keeps the label before the field in the DOM order', async () => {
    const wrapper = await form(900);
    const field = wrapper.querySelector('und-form-field')!;
    const label = field.querySelector('label')!;
    const input = field.querySelector('input')!;
    expect(label.compareDocumentPosition(input) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(label.htmlFor).toBe(input.id);
  });

  it('stacks the labels above the fields on a narrow layout', async () => {
    const wrapper = await form(320);
    const field = wrapper.querySelector('und-form-field')!;
    const { label, input } = rects(field);
    expect(input.top).toBeGreaterThanOrEqual(label.bottom - 1);
    expect(Math.round(input.left)).toBe(Math.round(label.left));
    expect(wrapper.scrollWidth).toBeLessThanOrEqual(wrapper.clientWidth);
  });

  it('stacks when the layout is narrow even if the viewport is wide', async () => {
    const wrapper = await form(360);
    const { label, input } = rects(wrapper.querySelector('und-form-field')!);
    expect(input.top).toBeGreaterThanOrEqual(label.bottom - 1);
  });

  it('always stacks with labels="top"', async () => {
    const wrapper = await fixture<HTMLElement>(
      html`<div style="inline-size:900px">
        <und-form-layout labels="top">
          <und-form-field label="Name"><input name="n" /></und-form-field>
        </und-form-layout>
      </div>`,
    );
    const { label, input } = rects(wrapper.querySelector('und-form-field')!);
    expect(input.top).toBeGreaterThanOrEqual(label.bottom - 1);
  });

  it('puts the label column at the inline start in right-to-left', async () => {
    const wrapper = await fixture<HTMLElement>(
      html`<div dir="rtl" style="inline-size:900px">
        <und-form-layout>
          <und-form-field label="Name"><input name="n" /></und-form-field>
        </und-form-layout>
      </div>`,
    );
    const { label, input } = rects(wrapper.querySelector('und-form-field')!);
    expect(label.left).toBeGreaterThan(input.left);
  });

  it('renders no shadow root and no role', async () => {
    const wrapper = await form(900);
    const layout = wrapper.querySelector<UndFormLayout>('und-form-layout')!;
    expect(layout.shadowRoot).toBeNull();
    expect(layout.hasAttribute('role')).toBe(false);
  });
});
