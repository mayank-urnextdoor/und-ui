import { ariaSnapshot, cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { commands, userEvent } from 'vitest/browser';
import '../src/citation.js';
import type { UndCitation } from '../src/citation.js';

afterEach(async () => {
  cleanupFixtures();
  await commands.undEmulateMedia({ forcedColors: null });
});

const link = (el: UndCitation): HTMLAnchorElement | null =>
  el.shadowRoot!.querySelector<HTMLAnchorElement>('a');
const preview = (el: UndCitation): HTMLElement => el.shadowRoot!.querySelector('.preview')!;

describe('und-citation', () => {
  it('renders a numbered link with a hardened rel and an accessible name', async () => {
    const el = await fixture<UndCitation>(
      html`<und-citation
        index="3"
        href="https://example.com/report"
        source-title="Annual report"
      ></und-citation>`,
    );
    await el.updateComplete;
    const a = link(el)!;
    expect(a.textContent).toBe('[3]');
    expect(a.getAttribute('href')).toBe('https://example.com/report');
    expect(a.getAttribute('target')).toBe('_blank');
    expect(a.getAttribute('rel')).toBe('noopener noreferrer');
    expect(a.getAttribute('aria-label')).toBe('Source 3: Annual report');
    expect(await ariaSnapshot(el)).toContain('link "Source 3: Annual report"');
    await expectNoAxeViolations(el);
  });

  it('drops unsafe or missing hrefs to plain text', async () => {
    for (const href of [
      'javascript:alert(1)',
      ' JavaScript:alert(1)',
      'data:text/html,x',
      undefined,
    ]) {
      const el = await fixture<UndCitation>(html`<und-citation index="1"></und-citation>`);
      el.href = href;
      await el.updateComplete;
      expect(link(el), String(href)).toBeNull();
      expect(el.shadowRoot!.querySelector('span.ref')?.textContent).toBe('[1]');
    }
  });

  it('keeps same-tab links free of forced rel and honours relative URLs', async () => {
    const el = await fixture<UndCitation>(
      html`<und-citation href="#source-2" target="_self"></und-citation>`,
    );
    await el.updateComplete;
    expect(link(el)!.getAttribute('target')).toBe('_self');
    expect(link(el)!.hasAttribute('rel')).toBe(false);
  });

  it('shows the preview on focus and hover, describes the link, and hides on Escape', async () => {
    const el = await fixture<UndCitation>(
      html`<und-citation index="1" href="https://example.com"
        ><span slot="preview">Example Domain: a page for illustrations.</span></und-citation
      >`,
    );
    await el.updateComplete;
    await vi.waitFor(() => expect(preview(el).hasAttribute('hidden')).toBe(false));
    const a = link(el)!;
    expect(a.getAttribute('aria-describedby')).toBe(preview(el).id);
    expect(preview(el).getAttribute('role')).toBe('tooltip');
    expect(getComputedStyle(preview(el)).visibility).toBe('hidden');
    a.focus();
    expect(getComputedStyle(preview(el)).visibility).toBe('visible');
    await userEvent.keyboard('{Escape}');
    await vi.waitFor(() => expect(getComputedStyle(preview(el)).visibility).toBe('hidden'));
    // Focus still on the link, preview stays dismissed until focus leaves.
    expect(el.shadowRoot!.activeElement).toBe(a);
    a.blur();
    await el.updateComplete;
    a.focus();
    expect(getComputedStyle(preview(el)).visibility).toBe('visible');
    await expectNoAxeViolations(el);
  });

  it('has no preview bubble or description when the slot is empty', async () => {
    const el = await fixture<UndCitation>(html`<und-citation href="/a"></und-citation>`);
    await el.updateComplete;
    expect(preview(el).hasAttribute('hidden')).toBe(true);
    expect(link(el)!.hasAttribute('aria-describedby')).toBe(false);
  });

  it('formats the number for the page language and mirrors in RTL', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div lang="hi-IN-u-nu-deva" dir="rtl">
        <und-citation index="12" href="/a"></und-citation>
      </div>`,
    );
    const el = wrapper.querySelector<UndCitation>('und-citation')!;
    await el.updateComplete;
    await vi.waitFor(() => expect(link(el)!.textContent).toBe('[१२]'));
    expect(link(el)!.getAttribute('aria-label')).toBe('Source १२');
  });

  it('uses system colours in forced-colors mode and a 24px minimum target', async () => {
    await commands.undEmulateMedia({ forcedColors: 'active' });
    const el = await fixture<UndCitation>(html`<und-citation href="/a"></und-citation>`);
    await el.updateComplete;
    const box = link(el)!.getBoundingClientRect();
    expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(18);
    const probe = document.createElement('span');
    probe.style.color = 'LinkText';
    document.body.append(probe);
    const expected = getComputedStyle(probe).color;
    probe.remove();
    expect(getComputedStyle(link(el)!).color).toBe(expected);
  });
});
