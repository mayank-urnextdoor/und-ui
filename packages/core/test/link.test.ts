import {
  cleanupFixtures,
  expectNoAxeViolations,
  expectRoleAndName,
  fixture,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { server, userEvent } from 'vitest/browser';
import '../src/link.js';
import type { UndLink } from '../src/link.js';

afterEach(cleanupFixtures);

const anchor = (el: UndLink): HTMLAnchorElement => el.shadowRoot!.querySelector('a')!;

describe('und-link', () => {
  it('renders a native link named by its text', async () => {
    const el = await fixture<UndLink>(html`<und-link href="#docs">Read the docs</und-link>`);
    expect(anchor(el).getAttribute('href')).toBe('#docs');
    await expectRoleAndName(el, 'link', 'Read the docs');
  });

  it('is underlined inline (WCAG 1.4.1) and on hover only when standalone', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<p>
        Text with <und-link href="#a">inline</und-link> and
        <und-link href="#b" variant="standalone">standalone</und-link> and
        <und-link href="#c" underline="hover">custom</und-link>
      </p>`,
    );
    const [inline, standalone, custom] = [...wrapper.querySelectorAll<UndLink>('und-link')];
    expect(getComputedStyle(anchor(inline!)).textDecorationLine).toBe('underline');
    expect(getComputedStyle(anchor(standalone!)).textDecorationLine).toBe('none');
    expect(getComputedStyle(anchor(custom!)).textDecorationLine).toBe('none');
    await expectNoAxeViolations(wrapper);
  });

  it('activates with Enter and shows a focus ring', async () => {
    const onClick = vi.fn((event: Event) => event.preventDefault());
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <button type="button" id="before">Before</button>
        <und-link href="#x" @click=${onClick}>Go</und-link>
      </div>`,
    );
    const el = wrapper.querySelector<UndLink>('und-link')!;
    wrapper.querySelector<HTMLButtonElement>('#before')!.focus();
    await userEvent.keyboard('{Tab}');
    // WebKit skips links on Tab by default (Safari's "Press Tab to highlight" off).
    if (server.browser === 'webkit') el.focus();
    expect(el.shadowRoot!.activeElement).toBe(anchor(el));
    expect(getComputedStyle(anchor(el)).outlineStyle).toBe('solid');
    await userEvent.keyboard('{Enter}');
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('announces new tabs and adds noopener noreferrer', async () => {
    const el = await fixture<UndLink>(
      html`<und-link href="https://example.com/" target="_blank">Example</und-link>`,
    );
    expect(anchor(el).rel.split(' ').sort()).toEqual(['noopener', 'noreferrer']);
    expect(el.shadowRoot!.querySelector('[part="external-icon"]')).not.toBeNull();
    await expectRoleAndName(el, 'link', 'Example (opens in new tab)');
    await expectNoAxeViolations(el);
  });

  it('localizes the new-tab note', async () => {
    const el = await fixture<UndLink>(
      html`<und-link href="/" target="_blank" new-tab-label="(नए टैब में खुलता है)" lang="hi"
        >मदद</und-link
      >`,
    );
    await expectRoleAndName(el, 'link', 'मदद (नए टैब में खुलता है)');
  });

  it('rejects javascript: URLs', async () => {
    const warn = vi.mocked(console.warn);
    const el = await fixture<UndLink>(html`<und-link href="javascript:alert(1)">Bad</und-link>`);
    expect(anchor(el).hasAttribute('href')).toBe(false);
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('unsafe href'));
    warn.mockClear();
  });

  it('flips the external icon in RTL', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl"><und-link href="/" target="_blank">رابط</und-link></div>`,
    );
    const icon = wrapper
      .querySelector<UndLink>('und-link')!
      .shadowRoot!.querySelector<SVGElement>('[part="external-icon"]')!;
    expect(getComputedStyle(icon).transform).toBe('matrix(-1, 0, 0, 1, 0, 0)');
  });
});
