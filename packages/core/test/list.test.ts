import { ariaSnapshot, cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it } from 'vitest';
import '../src/list.js';
import type { UndList, UndListItem } from '../src/list.js';

afterEach(cleanupFixtures);

const marker = (item: UndListItem): HTMLElement | null =>
  item.shadowRoot!.querySelector('[part="marker"]');

describe('und-list', () => {
  it('has role list and listitem roles', async () => {
    const el = await fixture<UndList>(
      html`<und-list
        ><und-list-item>One</und-list-item><und-list-item>Two</und-list-item></und-list
      >`,
    );
    expect(el.getAttribute('role')).toBe('list');
    const snapshot = await ariaSnapshot(el);
    expect(snapshot).toMatch(/- list/);
    expect(snapshot.match(/- listitem/g)).toHaveLength(2);
  });

  it('shows decorative bullets for unordered lists', async () => {
    const el = await fixture<UndList>(
      html`<und-list><und-list-item>One</und-list-item></und-list>`,
    );
    const item = el.querySelector<UndListItem>('und-list-item')!;
    await item.updateComplete;
    expect(marker(item)!.textContent).toBe('•');
    expect(marker(item)!.getAttribute('aria-hidden')).toBe('true');
  });

  it('numbers ordered lists, honours start and follows changes', async () => {
    const el = await fixture<UndList>(
      html`<und-list type="ordered" start="3"
        ><und-list-item>A</und-list-item><und-list-item>B</und-list-item></und-list
      >`,
    );
    const items = [...el.querySelectorAll<UndListItem>('und-list-item')];
    await Promise.all(items.map((i) => i.updateComplete));
    expect(items.map((i) => marker(i)!.textContent)).toEqual(['3.', '4.']);
    const extra = document.createElement('und-list-item');
    extra.textContent = 'C';
    el.prepend(extra);
    await new Promise((r) => setTimeout(r, 50));
    await extra.updateComplete;
    await items[0]!.updateComplete;
    expect(marker(extra)!.textContent).toBe('3.');
    expect(marker(items[0]!)!.textContent).toBe('4.');
  });

  it('writes numbers in the page language', async () => {
    const el = await fixture<UndList>(
      html`<und-list type="ordered" lang="hi-IN-u-nu-deva"
        ><und-list-item>एक</und-list-item></und-list
      >`,
    );
    const item = el.querySelector<UndListItem>('und-list-item')!;
    await item.updateComplete;
    expect(marker(item)!.textContent).toBe('१.');
  });

  it('has no markers when plain and shows leading and trailing slots', async () => {
    const el = await fixture<UndList>(
      html`<und-list type="plain"
        ><und-list-item
          ><span slot="leading" aria-hidden="true">★</span>Profile<span slot="trailing"
            >3</span
          ></und-list-item
        ></und-list
      >`,
    );
    const item = el.querySelector<UndListItem>('und-list-item')!;
    await item.updateComplete;
    expect(marker(item)).toBeNull();
    expect(
      item.shadowRoot!.querySelector<HTMLSlotElement>('slot[name="leading"]')!.assignedNodes(),
    ).toHaveLength(1);
    expect(
      item.shadowRoot!.querySelector<HTMLSlotElement>('slot[name="trailing"]')!.assignedNodes(),
    ).toHaveLength(1);
  });

  it('replaces the marker with a leading slot', async () => {
    const el = await fixture<UndList>(
      html`<und-list
        ><und-list-item><span slot="leading">★</span>Starred</und-list-item></und-list
      >`,
    );
    const item = el.querySelector<UndListItem>('und-list-item')!;
    await item.updateComplete;
    await item.updateComplete;
    expect(marker(item)).toBeNull();
  });

  it('supports nested lists', async () => {
    const el = await fixture<UndList>(
      html`<und-list
        ><und-list-item
          >Parent<und-list type="ordered"
            ><und-list-item>Child</und-list-item></und-list
          ></und-list-item
        ></und-list
      >`,
    );
    expect((await ariaSnapshot(el)).match(/- list(?!item)/g)!.length).toBe(2);
  });

  it('gives Hindi items a taller line', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <und-list lang="en"><und-list-item>Neighbours</und-list-item></und-list>
        <und-list lang="hi"><und-list-item>पड़ोसी और मित्र</und-list-item></und-list>
      </div>`,
    );
    const ratios = [...wrapper.querySelectorAll<UndListItem>('und-list-item')].map((item) => {
      const style = getComputedStyle(item.shadowRoot!.querySelector('.item')!);
      return parseFloat(style.lineHeight) / parseFloat(style.fontSize);
    });
    expect(ratios[1]!).toBeGreaterThan(ratios[0]!);
  });

  it('has no axe violations and mirrors in RTL', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<main dir="rtl">
        <und-list type="ordered" aria-label="Steps"
          ><und-list-item>الأول</und-list-item><und-list-item>الثاني</und-list-item></und-list
        >
        <und-list aria-label="Things" lang="hi"><und-list-item>चीज़</und-list-item></und-list>
      </main>`,
    );
    await expectNoAxeViolations(wrapper);
    const item = wrapper.querySelector<UndListItem>('und-list-item')!;
    const row = item.shadowRoot!.querySelector('.item')!;
    const first = item.shadowRoot!.querySelector('.leading')!.getBoundingClientRect();
    const content = item.shadowRoot!.querySelector('.content')!.getBoundingClientRect();
    expect(getComputedStyle(row).direction).toBe('rtl');
    expect(first.left).toBeGreaterThan(content.left);
  });
});
