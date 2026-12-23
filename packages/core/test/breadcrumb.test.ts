import {
  ariaSnapshot,
  cleanupFixtures,
  expectNoAxeViolations,
  expectNoBrokenIdRefs,
  fixture,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import '../src/breadcrumb.js';
import type { UndBreadcrumb, UndBreadcrumbItem } from '../src/breadcrumb.js';
import { breadcrumbItemStyles } from '../src/components/breadcrumb/breadcrumb.styles.js';

afterEach(cleanupFixtures);

const trail = html`<und-breadcrumb>
  <und-breadcrumb-item href="#home">Home</und-breadcrumb-item>
  <und-breadcrumb-item href="#docs">Docs</und-breadcrumb-item>
  <und-breadcrumb-item href="#select">Select</und-breadcrumb-item>
</und-breadcrumb>`;

const items = (el: UndBreadcrumb): UndBreadcrumbItem[] => [
  ...el.querySelectorAll<UndBreadcrumbItem>('und-breadcrumb-item'),
];

describe('und-breadcrumb', () => {
  it('is a navigation landmark with a list of links, the last one current', async () => {
    const el = await fixture<UndBreadcrumb>(trail);
    const snapshot = await ariaSnapshot(el);
    expect(snapshot).toMatch(/- navigation "Breadcrumb"/);
    expect(snapshot).toMatch(/- list/);
    expect(snapshot).toMatch(/- listitem/);
    expect(snapshot).toMatch(/- link "Home"/);
    expect(snapshot).toMatch(/- link "Docs"/);
    expect(snapshot).not.toMatch(/- link "Select"/);
    const last = items(el)[2]!;
    expect(last.isCurrentPage).toBe(true);
    expect(last.shadowRoot!.querySelector('[aria-current="page"]')).not.toBeNull();
    expect(last.shadowRoot!.querySelector('a')).toBeNull();
    // Separators are decorative and absent after the last item.
    expect(
      items(el)[0]!.shadowRoot!.querySelector('[part="separator"]')!.getAttribute('aria-hidden'),
    ).toBe('true');
    expect(last.shadowRoot!.querySelector('[part="separator"]')).toBeNull();
  });

  it('uses the label attribute as the landmark name', async () => {
    const el = await fixture<UndBreadcrumb>(
      html`<und-breadcrumb label="You are here"
        ><und-breadcrumb-item href="#a">A</und-breadcrumb-item
        ><und-breadcrumb-item>B</und-breadcrumb-item></und-breadcrumb
      >`,
    );
    expect(await ariaSnapshot(el)).toMatch(/- navigation "You are here"/);
  });

  it('honours an explicit current item and updates when it changes', async () => {
    const el = await fixture<UndBreadcrumb>(trail);
    const [, docs, select] = items(el);
    docs!.current = true;
    await docs!.updateComplete;
    await select!.updateComplete;
    expect(docs!.isCurrentPage).toBe(true);
    expect(select!.isCurrentPage).toBe(false);
    expect(select!.shadowRoot!.querySelector('a')).not.toBeNull();
  });

  it('updates the current item when items are added', async () => {
    const el = await fixture<UndBreadcrumb>(trail);
    const extra = document.createElement('und-breadcrumb-item');
    extra.textContent = 'Props';
    el.append(extra);
    await extra.updateComplete;
    await new Promise((r) => requestAnimationFrame(r));
    const all = items(el);
    await Promise.all(all.map((item) => item.updateComplete));
    expect(all[2]!.isCurrentPage).toBe(false);
    expect(all[2]!.shadowRoot!.querySelector('a')).not.toBeNull();
    expect(all[3]!.isCurrentPage).toBe(true);
  });

  // WebKit leaves links out of the Tab order by default (a platform setting).
  const tabSkipsLinks =
    /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent);

  it.skipIf(tabSkipsLinks)('moves through links with Tab', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div><button type="button" id="before">Before</button>${trail}</div>`,
    );
    wrapper.querySelector<HTMLButtonElement>('#before')!.focus();
    await userEvent.keyboard('{Tab}');
    const [home, docs] = items(wrapper.querySelector('und-breadcrumb')!);
    expect(home!.shadowRoot!.activeElement?.localName).toBe('a');
    await userEvent.keyboard('{Tab}');
    expect(docs!.shadowRoot!.activeElement?.localName).toBe('a');
    const link = docs!.shadowRoot!.querySelector('a')!;
    expect(link.matches(':focus-visible')).toBe(true);
    expect(getComputedStyle(link).outlineStyle).toBe('solid');
  });

  it('has no axe violations', async () => {
    const el = await fixture<UndBreadcrumb>(trail);
    await expectNoAxeViolations(el);
  });

  it('mirrors the separator in RTL', async () => {
    const wrapper = await fixture<HTMLDivElement>(html`<div dir="rtl">${trail}</div>`);
    const first = items(wrapper.querySelector('und-breadcrumb')!)[0]!;
    const glyph = first.shadowRoot!.querySelector('[part="separator"]')!;
    expect(getComputedStyle(glyph).transform).not.toBe('none');
    const ltr = await fixture<UndBreadcrumb>(trail);
    const ltrGlyph = items(ltr)[0]!.shadowRoot!.querySelector('[part="separator"]')!;
    expect(getComputedStyle(ltrGlyph).transform).toBe('none');
  });

  it('defines forced-colors and coarse-pointer styles', () => {
    expect(breadcrumbItemStyles.cssText).toContain('@media (forced-colors: active)');
    expect(breadcrumbItemStyles.cssText).toContain('@media (pointer: coarse)');
  });

  it('keeps every ID reference inside its own tree', async () => {
    const el = await fixture<UndBreadcrumb>(trail);
    expectNoBrokenIdRefs(el);
  });
});

describe('und-breadcrumb separator', () => {
  const paths = async (separator?: string): Promise<string> => {
    const crumb = await fixture<UndBreadcrumb>(
      html`<und-breadcrumb separator=${separator ?? 'slash'}>
        <und-breadcrumb-item href="/">Home</und-breadcrumb-item>
        <und-breadcrumb-item>Now</und-breadcrumb-item>
      </und-breadcrumb>`,
    );
    const item = crumb.querySelector<UndBreadcrumbItem>('und-breadcrumb-item')!;
    await item.updateComplete;
    return item.shadowRoot!.querySelector('.separator')!.textContent!.trim();
  };

  it('keeps links and the current item on one 28px row (the target floor includes the padding)', async () => {
    const el = await fixture<UndBreadcrumb>(trail);
    await Promise.all(items(el).map((item) => item.updateComplete));
    const link = items(el)[0]!.shadowRoot!.querySelector<HTMLElement>('.link')!;
    expect(Math.round(link.getBoundingClientRect().height)).toBe(28);
    expect(Math.round(el.getBoundingClientRect().height)).toBe(28);
  });

  it('is a slash by default, a chevron on request, or any glyph', async () => {
    expect(await paths()).toBe('/');
    expect(await paths('chevron')).toBe('›');
    expect(await paths('·')).toBe('·');
  });
});
