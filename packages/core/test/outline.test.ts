import {
  ariaSnapshot,
  cleanupFixtures,
  expectNoAxeViolations,
  fixture,
  nextFrame,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import '../src/outline.js';
import type { UndOutline } from '../src/outline.js';
import { outlineStyles } from '../src/components/outline/outline.styles.js';

afterEach(cleanupFixtures);

const article = html`<article id="doc">
  <h1>Guide</h1>
  <h2 id="intro">Introduction</h2>
  <p>Intro text</p>
  <h3>Why it matters</h3>
  <h2>Setup steps</h2>
  <h3>Setup steps</h3>
  <h4>Deep one</h4>
</article>`;

async function mount(extra = '', dir = 'ltr'): Promise<{ el: UndOutline; root: HTMLElement }> {
  const root = await fixture<HTMLDivElement>(
    html`<div dir=${dir} style="background:#fff;color:#111">
      <und-outline label="On this page" target="#doc" heading="Contents"></und-outline>
      ${article}
    </div>`,
  );
  const el = root.querySelector<UndOutline>('und-outline')!;
  if (extra) el.setAttribute('class', extra);
  await el.updateComplete;
  // The article renders after the outline: rescan once it exists.
  el.target = '#doc';
  el.requestUpdate();
  await el.updateComplete;
  await el.updateComplete;
  return { el, root };
}

const links = (el: UndOutline): HTMLAnchorElement[] => [
  ...el.shadowRoot!.querySelectorAll<HTMLAnchorElement>('a'),
];

const tabSkipsLinks =
  /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent); // Safari's Tab skips links and buttons by default

describe('und-outline', () => {
  it('lists headings of the target, nested by level, within a labelled nav', async () => {
    const { el, root } = await mount();
    expect(links(el).map((a) => a.textContent!.trim())).toEqual([
      'Introduction',
      'Why it matters',
      'Setup steps',
      'Setup steps',
    ]);
    // h1 is skipped, h4 is beyond max-level.
    const nav = el.shadowRoot!.querySelector('nav')!;
    expect(nav.getAttribute('aria-label')).toBe('On this page');
    expect(nav.querySelectorAll('ol ol').length).toBe(2);
    expect(links(el)[1]!.closest('ol')!.parentElement!.closest('ol')).not.toBeNull();
    // Generated ids are unique and used as hrefs.
    const ids = links(el).map((a) => a.getAttribute('href'));
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids[0]).toBe('#intro');
    for (const href of ids) expect(root.querySelector(href!)).not.toBeNull();
    const snapshot = await ariaSnapshot(el);
    expect(snapshot).toMatch(/navigation "On this page"/);
    expect(snapshot).toContain('link "Introduction"');
  });

  it('honours min-level and max-level', async () => {
    const { el } = await mount();
    el.minLevel = 3;
    el.maxLevel = 4;
    await el.updateComplete;
    await el.updateComplete;
    expect(links(el).map((a) => a.textContent!.trim())).toEqual([
      'Why it matters',
      'Setup steps',
      'Deep one',
    ]);
  });

  it('accepts items and sanitises hrefs', async () => {
    const el = await fixture<UndOutline>(html`<und-outline label="Sections"></und-outline>`);
    el.items = [
      { id: 'a', label: 'Alpha' },
      { id: 'b', label: 'Beta', level: 3 },
      { id: 'c', label: 'Bad', href: 'javascript:alert(1)' },
    ];
    await el.updateComplete;
    const anchors = links(el);
    expect(anchors[0]!.getAttribute('href')).toBe('#a');
    expect(anchors[2]!.hasAttribute('href')).toBe(false);
  });

  it('marks the section being read with aria-current="location"', async () => {
    const { el } = await mount();
    const changes = vi.fn();
    el.addEventListener('und-current-change', (e) => changes((e as CustomEvent).detail.id));
    const second = document.getElementById('intro')!;
    second.scrollIntoView();
    await vi.waitFor(() => expect(el.current).not.toBe(''));
    const current = links(el).filter((a) => a.getAttribute('aria-current') === 'location');
    expect(current.length).toBe(1);
    expect(changes).toHaveBeenCalled();
  });

  it('clicking an entry moves focus to the heading and sets the current entry', async () => {
    const { el } = await mount();
    await userEvent.click(links(el)[1]!);
    const heading = document.getElementById(links(el)[1]!.getAttribute('href')!.slice(1))!;
    await vi.waitFor(() => expect(document.activeElement).toBe(heading));
    expect(el.current).toBe(heading.id);
    await el.updateComplete;
    expect(links(el)[1]!.getAttribute('aria-current')).toBe('location');
  });

  it('rescans when the target content changes', async () => {
    const { el, root } = await mount();
    const extra = document.createElement('h2');
    extra.textContent = 'Added later';
    root.querySelector('#doc')!.append(extra);
    await vi.waitFor(() =>
      expect(links(el).map((a) => a.textContent!.trim())).toContain('Added later'),
    );
  });

  it('has no axe violations, including with a current entry and in RTL', async () => {
    const { el, root } = await mount('', 'rtl');
    el.current = 'intro';
    await el.updateComplete;
    await expectNoAxeViolations(root);
  });

  it.skipIf(tabSkipsLinks)('is keyboard reachable through every link in order', async () => {
    const { el } = await mount();
    await userEvent.tab();
    expect(el.shadowRoot!.activeElement).toBe(links(el)[0]);
    await userEvent.tab();
    expect(el.shadowRoot!.activeElement).toBe(links(el)[1]);
  });

  it('nests with logical properties (RTL safe) and ships forced-colors, coarse-pointer styles', async () => {
    const text = outlineStyles.cssText;
    expect(text).toContain('@media (forced-colors: active)');
    expect(text).toContain('@media (pointer: coarse)');
    expect(text).not.toMatch(/margin-left|padding-left|border-left/);
    const { el } = await mount('', 'rtl');
    await nextFrame();
    // Astryx indents inside the row, so the hover fill and the track line up.
    const [top, nested] = links(el);
    expect(getComputedStyle(top!).paddingRight).toBe('12px');
    expect(getComputedStyle(nested!).paddingRight).toBe('28px');
    expect(getComputedStyle(nested!).paddingLeft).toBe('8px');
    const track = el.shadowRoot!.querySelector('nav > .list')!;
    expect(getComputedStyle(track).borderRightWidth).toBe('2px');
    expect(getComputedStyle(track).borderLeftWidth).toBe('0px');
  });

  it('marks the current entry with a bar on the track and takes compact density', async () => {
    const { el } = await mount();
    el.current = 'intro';
    await el.updateComplete;
    const [first, second] = links(el);
    const bar = getComputedStyle(first!, '::before');
    expect(bar.content).toBe('""');
    expect(bar.width).toBe('2px');
    expect(getComputedStyle(first!).fontWeight).toBe('600');
    expect(getComputedStyle(second!, '::before').content).toBe('none');
    const barLeft = first!.getBoundingClientRect().left - 4;
    const track = el.shadowRoot!.querySelector('nav > .list')!.getBoundingClientRect();
    expect(Math.round(barLeft)).toBe(Math.round(track.left));
    expect(getComputedStyle(first!).paddingTop).toBe('8px');
    el.density = 'compact';
    await el.updateComplete;
    expect(getComputedStyle(first!).paddingTop).toBe('4px');
  });

  it('reflows at 320 px without horizontal overflow', async () => {
    const root = await fixture<HTMLDivElement>(
      html`<div style="inline-size:320px;background:#fff">
        <und-outline
          label="Long"
          .items=${[{ id: 'x', label: 'A very long heading that must wrap within a narrow column of text' }]}
        ></und-outline>
      </div>`,
    );
    const el = root.querySelector<UndOutline>('und-outline')!;
    await el.updateComplete;
    expect(el.scrollWidth).toBeLessThanOrEqual(320);
  });
});
