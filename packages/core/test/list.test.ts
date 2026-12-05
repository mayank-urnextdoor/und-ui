import { ariaSnapshot, cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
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
    expect(marker(item)!.querySelector('.dot.disc')).not.toBeNull();
    expect(marker(item)!.textContent).toBe('');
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

  it('draws circle and square bullets, alpha and roman counters', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <und-list marker="square"><und-list-item>A</und-list-item></und-list>
        <und-list marker="circle"><und-list-item>A</und-list-item></und-list>
        <und-list type="ordered" marker="lower-alpha" start="26"
          ><und-list-item>A</und-list-item><und-list-item>B</und-list-item></und-list
        >
        <und-list type="ordered" marker="lower-roman" start="4"
          ><und-list-item>A</und-list-item><und-list-item>B</und-list-item></und-list
        >
      </div>`,
    );
    const items = [...wrapper.querySelectorAll<UndListItem>('und-list-item')];
    await Promise.all(items.map((i) => i.updateComplete));
    expect(marker(items[0]!)!.querySelector('.dot.square')).not.toBeNull();
    expect(marker(items[1]!)!.querySelector('.dot.circle')).not.toBeNull();
    expect(items.slice(2).map((i) => marker(i)!.textContent)).toEqual(['z.', 'aa.', 'iv.', 'v.']);
  });

  it('pads rows by density and keeps 2px between rows', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <und-list density="compact"><und-list-item>A</und-list-item></und-list>
        <und-list><und-list-item>A</und-list-item><und-list-item>B</und-list-item></und-list>
        <und-list density="spacious"><und-list-item>A</und-list-item></und-list>
        <und-list edge="flush"><und-list-item>A</und-list-item></und-list>
      </div>`,
    );
    const items = [...wrapper.querySelectorAll<UndListItem>('und-list-item')];
    await Promise.all(items.map((i) => i.updateComplete));
    const pad = (i: number): [string, string] => {
      const s = getComputedStyle(items[i]!.shadowRoot!.querySelector('.item')!);
      return [s.paddingTop, s.paddingInlineStart];
    };
    expect(pad(0)).toEqual(['4px', '8px']);
    expect(pad(1)).toEqual(['8px', '8px']);
    expect(pad(3)).toEqual(['12px', '12px']);
    expect(pad(4)[1]).toBe('0px');
    expect(getComputedStyle(wrapper.querySelectorAll('und-list')[1]!).rowGap).toBe('2px');
    const font = getComputedStyle(items[0]!.shadowRoot!.querySelector('.item')!).fontSize;
    expect(font).toBe('14px');
  });

  it('draws dividers between rows but not after the last', async () => {
    const el = await fixture<UndList>(
      html`<und-list dividers
        ><und-list-item>A</und-list-item><und-list-item>B</und-list-item></und-list
      >`,
    );
    const items = [...el.querySelectorAll<UndListItem>('und-list-item')];
    expect(getComputedStyle(items[0]!).borderBottomWidth).toBe('1px');
    expect(getComputedStyle(items[1]!).borderBottomWidth).toBe('0px');
    expect(getComputedStyle(el).rowGap).toBe('0px');
  });

  it('shows a description line only when one is given', async () => {
    const el = await fixture<UndList>(
      html`<und-list type="plain"
        ><und-list-item
          >Notifications<span slot="description">Manage your alerts</span></und-list-item
        ><und-list-item>Privacy</und-list-item></und-list
      >`,
    );
    const items = [...el.querySelectorAll<UndListItem>('und-list-item')];
    await Promise.all(items.map((i) => i.updateComplete));
    await items[0]!.updateComplete;
    const desc = (i: UndListItem): HTMLElement => i.shadowRoot!.querySelector('.description')!;
    expect(getComputedStyle(desc(items[0]!)).display).not.toBe('none');
    expect(getComputedStyle(desc(items[0]!)).fontSize).toBe('12px');
    expect(getComputedStyle(desc(items[1]!)).display).toBe('none');
  });

  it('makes href rows links and interactive rows buttons, with row-wide hit areas', async () => {
    const el = await fixture<UndList>(
      html`<und-list type="plain" aria-label="Settings">
        <und-list-item href="/profile" selected>Profile</und-list-item>
        <und-list-item href="javascript:alert(1)">Bad</und-list-item>
        <und-list-item interactive>Privacy</und-list-item>
        <und-list-item interactive disabled>Security</und-list-item>
        <und-list-item href="/x" disabled>Gone</und-list-item>
      </und-list>`,
    );
    const items = [...el.querySelectorAll<UndListItem>('und-list-item')];
    await Promise.all(items.map((i) => i.updateComplete));
    const action = (i: number): HTMLElement | null =>
      items[i]!.shadowRoot!.querySelector('[part="action"]');
    expect(action(0)!.tagName).toBe('A');
    expect(action(0)!.getAttribute('href')).toBe('/profile');
    expect(action(0)!.getAttribute('aria-current')).toBe('true');
    expect(action(1)).toBeNull();
    expect(action(2)!.tagName).toBe('BUTTON');
    expect(action(2)!.hasAttribute('aria-current')).toBe(false);
    expect((action(3) as HTMLButtonElement).disabled).toBe(true);
    expect(action(4)!.hasAttribute('href')).toBe(false);
    expect(action(4)!.getAttribute('aria-disabled')).toBe('true');

    const clicks = vi.fn();
    items[2]!.addEventListener('click', clicks);
    const row = items[2]!.shadowRoot!.querySelector('.item')!.getBoundingClientRect();
    await userEvent.click(items[2]!, { position: { x: row.width - 4, y: row.height / 2 } });
    expect(clicks).toHaveBeenCalled();

    const base = (i: number): CSSStyleDeclaration =>
      getComputedStyle(items[i]!.shadowRoot!.querySelector('.item')!);
    expect(base(0).backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
    expect(Number(base(3).opacity)).toBeLessThan(1);
    await expectNoAxeViolations(el);
  });

  it('reaches past the edge with edge="outset"', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="padding:16px;inline-size:300px">
        <und-list edge="outset"><und-list-item>A</und-list-item></und-list>
      </div>`,
    );
    const list = wrapper.querySelector('und-list')!;
    expect(list.getBoundingClientRect().left).toBeCloseTo(
      wrapper.getBoundingClientRect().left + 8,
      0,
    );
  });
});
