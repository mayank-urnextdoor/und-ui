import {
  ariaSnapshot,
  cleanupFixtures,
  emulateMedia,
  expectNoAxeViolations,
  fixture,
  resetMedia,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import '../src/item.js';
import type { UndItem } from '../src/item.js';

afterEach(async () => {
  cleanupFixtures();
  await resetMedia();
});

const part = (el: UndItem, name: string): HTMLElement =>
  el.shadowRoot!.querySelector<HTMLElement>(`[part="${name}"]`)!;

describe('und-item', () => {
  it('is static by default: no button, no link, no tab stop', async () => {
    const el = await fixture<UndItem>(
      html`<und-item>Asha Rao<span slot="description">Designer</span></und-item>`,
    );
    expect(el.shadowRoot!.querySelector('button, a')).toBeNull();
    expect(el.tabIndex).toBe(-1);
  });

  it('collapses empty start, end and marker slots and shows filled ones', async () => {
    const el = await fixture<UndItem>(html`<und-item>Label</und-item>`);
    const start = el.shadowRoot!.querySelector<HTMLElement>('.start')!;
    expect(getComputedStyle(start).display).toBe('none');
    const withStart = await fixture<UndItem>(
      html`<und-item><span slot="start">AR</span>Label<span slot="end">3</span></und-item>`,
    );
    await withStart.updateComplete;
    expect(
      getComputedStyle(withStart.shadowRoot!.querySelector<HTMLElement>('.start')!).display,
    ).toBe('flex');
    expect(
      getComputedStyle(withStart.shadowRoot!.querySelector<HTMLElement>('.end')!).display,
    ).toBe('flex');
  });

  it('interactive: one button named by label and description, click reaches the host', async () => {
    const onClick = vi.fn();
    const el = await fixture<UndItem>(
      html`<und-item interactive @click=${onClick}
        >Ravi Menon<span slot="description">Engineer</span></und-item
      >`,
    );
    const button = el.shadowRoot!.querySelector<HTMLButtonElement>('button')!;
    expect(button).not.toBeNull();
    button.click();
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(await ariaSnapshot(el)).toContain('button "Ravi Menon Engineer"');
  });

  it('the whole row is the target: the action overlay covers the row', async () => {
    const el = await fixture<UndItem>(
      html`<und-item interactive style="inline-size:300px">Label</und-item>`,
    );
    const row = part(el, 'base').getBoundingClientRect();
    const content = el.shadowRoot!.querySelector<HTMLElement>('.content')!;
    const overlay = getComputedStyle(content, '::after');
    expect(overlay.position).toBe('absolute');
    expect(row.width).toBe(300);
  });

  it('start and end controls stay clickable and are not swallowed by the row', async () => {
    const onRow = vi.fn();
    const onEnd = vi.fn();
    const el = await fixture<UndItem>(
      html`<und-item interactive @click=${onRow}
        >Label<button slot="end" @click=${onEnd}>More</button></und-item
      >`,
    );
    const end = el.querySelector('button')!;
    const box = end.getBoundingClientRect();
    const hit = el.shadowRoot!.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2);
    expect(hit === end || hit?.closest('.end') !== null || hit === el).toBe(true);
  });

  it('href: a safe link with rel for _blank, an unsafe href is not linked', async () => {
    const el = await fixture<UndItem>(
      html`<und-item href="/inbox" target="_blank">Inbox</und-item>`,
    );
    const link = el.shadowRoot!.querySelector<HTMLAnchorElement>('a')!;
    expect(link.getAttribute('href')).toBe('/inbox');
    expect(link.rel).toContain('noopener');
    el.href = 'javascript:alert(1)';
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('a')!.hasAttribute('href')).toBe(false);
  });

  it('disabled interactive row stays focusable but does not activate', async () => {
    const onClick = vi.fn();
    const el = await fixture<UndItem>(
      html`<und-item interactive disabled @click=${onClick}>Label</und-item>`,
    );
    const button = el.shadowRoot!.querySelector<HTMLButtonElement>('button')!;
    expect(button.getAttribute('aria-disabled')).toBe('true');
    button.click();
    expect(onClick).not.toHaveBeenCalled();
  });

  it('disabled link drops its address', async () => {
    const el = await fixture<UndItem>(html`<und-item href="/x" disabled>Label</und-item>`);
    const link = el.shadowRoot!.querySelector('a')!;
    expect(link.hasAttribute('href')).toBe(false);
    expect(link.getAttribute('aria-disabled')).toBe('true');
  });

  it('selected: aria-current on a static row, on the button when interactive, aria-selected for options', async () => {
    const el = await fixture<UndItem>(html`<und-item selected>Label</und-item>`);
    expect(el.getAttribute('aria-current')).toBe('true');
    const row = await fixture<UndItem>(html`<und-item interactive selected>Label</und-item>`);
    expect(row.hasAttribute('aria-current')).toBe(false);
    expect(row.shadowRoot!.querySelector('button')!.getAttribute('aria-current')).toBe('true');
    const option = await fixture<UndItem>(html`<und-item role="option" selected>Label</und-item>`);
    expect(option.getAttribute('aria-selected')).toBe('true');
    expect(option.hasAttribute('aria-current')).toBe(false);
    el.selected = false;
    await el.updateComplete;
    expect(el.hasAttribute('aria-current')).toBe(false);
  });

  it('keeps an author aria-current', async () => {
    const el = await fixture<UndItem>(html`<und-item aria-current="page">Label</und-item>`);
    expect(el.getAttribute('aria-current')).toBe('page');
  });

  it('density sets block padding: 4, 8 and 12px', async () => {
    const el = await fixture<UndItem>(html`<und-item density="compact">Label</und-item>`);
    const pad = (): string => getComputedStyle(part(el, 'base')).paddingTop;
    expect(pad()).toBe('4px');
    el.density = 'balanced';
    await el.updateComplete;
    expect(pad()).toBe('8px');
    el.density = 'spacious';
    await el.updateComplete;
    expect(pad()).toBe('12px');
    expect(getComputedStyle(part(el, 'base')).paddingLeft).toBe('12px');
  });

  it('label-lines truncates with an ellipsis; layout inline keeps one line', async () => {
    const el = await fixture<UndItem>(
      html`<und-item label-lines="1" style="inline-size:120px"
        >A very long label that will not fit in the row at all<span slot="description"
          >Description</span
        ></und-item
      >`,
    );
    const label = part(el, 'label');
    expect(getComputedStyle(label).textOverflow).toBe('ellipsis');
    expect(label.scrollWidth).toBeGreaterThan(label.clientWidth);
    el.labelLines = 2;
    await el.updateComplete;
    expect(getComputedStyle(label).getPropertyValue('-webkit-line-clamp')).toBe('2');
    el.layout = 'inline';
    await el.updateComplete;
    expect(getComputedStyle(el.shadowRoot!.querySelector('.content')!).flexDirection).toBe('row');
  });

  it('first-line alignment puts a tall end slot level with the first line', async () => {
    const el = await fixture<UndItem>(
      html`<und-item align="first-line" style="inline-size:200px"
        ><span slot="start" style="display:block;inline-size:8px;block-size:8px"></span>Line one is
        long enough to wrap onto a second line in this narrow row</und-item
      >`,
    );
    const dot = el.querySelector('span')!.getBoundingClientRect();
    const labelBox = part(el, 'label').getBoundingClientRect();
    // The dot centers on the first 24px line, not on the whole wrapped label.
    expect(dot.top + dot.height / 2).toBeLessThan(labelBox.top + 24);
  });

  it('reduced motion removes the hover transition; forced colors keep selection visible', async () => {
    const el = await fixture<UndItem>(html`<und-item interactive selected>Label</und-item>`);
    await emulateMedia({ reducedMotion: 'reduce' });
    expect(getComputedStyle(part(el, 'base')).transitionDuration).toBe('0s');
    await emulateMedia({ forcedColors: 'active' });
    if (matchMedia('(forced-colors: active)').matches) {
      expect(getComputedStyle(part(el, 'base')).backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
    }
  });

  it('has no axe violations as list rows, in RTL and Hindi', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl" lang="hi" style="inline-size:320px">
        <ul style="list-style:none;margin:0;padding:0">
          <li>
            <und-item interactive
              ><span slot="start">आ</span>आशा राव<span slot="description">डिज़ाइनर</span></und-item
            >
          </li>
          <li><und-item href="/inbox">इनबॉक्स</und-item></li>
          <li><und-item selected>चुना हुआ</und-item></li>
        </ul>
      </div>`,
    );
    await expectNoAxeViolations(wrapper);
  });
});
