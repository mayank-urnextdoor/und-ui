import { cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it } from 'vitest';
import '../src/card.js';
import '../src/layout.js';
import type { UndLayout } from '../src/layout.js';

afterEach(cleanupFixtures);

const part = (el: UndLayout, name: string): HTMLElement =>
  el.shadowRoot!.querySelector<HTMLElement>(`[part="${name}"]`)!;

const frame = (el: UndLayout): HTMLElement => el.parentElement!;

describe('und-layout', () => {
  it('fills its container and scrolls the content inside (height fill)', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="block-size:300px;inline-size:600px">
        <und-layout>
          <div slot="header">Header</div>
          <div slot="footer">Footer</div>
          <div style="block-size:2000px">Tall</div>
        </und-layout>
      </div>`,
    );
    const el = wrapper.querySelector('und-layout') as UndLayout;
    await el.updateComplete;
    expect(el.getBoundingClientRect().height).toBe(300);
    const content = part(el, 'content');
    expect(content.scrollHeight).toBeGreaterThan(content.clientHeight);
    expect(getComputedStyle(content).overflowY).toBe('auto');
    expect(frame(el).scrollHeight).toBe(300);
  });

  it('height auto grows with the content and the page scrolls', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="block-size:300px;overflow:auto">
        <und-layout height="auto"><div style="block-size:800px">Tall</div></und-layout>
      </div>`,
    );
    const el = wrapper.querySelector('und-layout') as UndLayout;
    await el.updateComplete;
    expect(el.getBoundingClientRect().height).toBeGreaterThan(800);
    expect(getComputedStyle(part(el, 'content')).overflowY).toBe('visible');
  });

  it('regions without content take no space; filled ones appear', async () => {
    const el = await fixture<UndLayout>(html`<und-layout><p>Body</p></und-layout>`);
    for (const name of ['header', 'start', 'end', 'footer']) {
      expect(getComputedStyle(part(el, name)).display).toBe('none');
    }
    const full = await fixture<UndLayout>(
      html`<und-layout
        ><div slot="header">H</div>
        <nav slot="start">S</nav>
        <aside slot="end">E</aside>
        <div slot="footer">F</div>
        <p>Body</p></und-layout
      >`,
    );
    await full.updateComplete;
    for (const name of ['header', 'start', 'end', 'footer']) {
      expect(getComputedStyle(part(full, name)).display).not.toBe('none');
    }
  });

  it('panels sit at the inline start and end, mirrored in RTL', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl" style="inline-size:600px;block-size:200px">
        <und-layout
          ><nav slot="start">S</nav>
          <aside slot="end">E</aside>
          <p>Body</p></und-layout
        >
      </div>`,
    );
    const el = wrapper.querySelector('und-layout') as UndLayout;
    await el.updateComplete;
    const start = part(el, 'start').getBoundingClientRect();
    const end = part(el, 'end').getBoundingClientRect();
    expect(start.left).toBeGreaterThan(end.left);
    // Panels hug their content: one letter plus 16px padding on each side.
    expect(start.width).toBeGreaterThan(32);
    expect(start.width).toBeLessThan(64);
  });

  it('content-width aligns the content lane and keeps the scroll port full width', async () => {
    const el = await fixture<UndLayout>(
      html`<div style="inline-size:900px;block-size:200px">
        <und-layout content-width="500px" padding="0"><p id="body">Body</p></und-layout>
      </div>`,
    ).then((w) => w.querySelector('und-layout') as UndLayout);
    await el.updateComplete;
    expect(part(el, 'content').getBoundingClientRect().width).toBe(900);
    const body = el.querySelector('#body')!.getBoundingClientRect();
    expect(Math.round(body.width)).toBe(500);
  });

  it('dividers draw borders between regions', async () => {
    const el = await fixture<UndLayout>(
      html`<und-layout dividers
        ><div slot="header">H</div>
        <p>Body</p></und-layout
      >`,
    );
    await el.updateComplete;
    expect(getComputedStyle(part(el, 'header')).borderBottomWidth).toBe('1px');
  });

  it('padding takes a space token step', async () => {
    const el = await fixture<UndLayout>(html`<und-layout padding="6"><p>Body</p></und-layout>`);
    expect(getComputedStyle(part(el, 'content')).paddingLeft).toBe('24px');
  });

  it('labelled panels become regions; unlabelled ones add no role', async () => {
    const el = await fixture<UndLayout>(
      html`<und-layout start-label="Filters"
        ><nav slot="start">S</nav>
        <p>Body</p></und-layout
      >`,
    );
    expect(part(el, 'start').getAttribute('role')).toBe('region');
    expect(part(el, 'start').getAttribute('aria-label')).toBe('Filters');
    expect(part(el, 'end').hasAttribute('role')).toBe(false);
  });

  it('has no axe violations in RTL and Hindi at 320px', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl" lang="hi" style="inline-size:320px;block-size:400px">
        <und-layout start-label="फ़िल्टर" dividers>
          <h2 slot="header">शीर्षक</h2>
          <nav slot="start" aria-label="मेनू"><a href="/a">पहला</a></nav>
          <p>मुख्य सामग्री</p>
          <p slot="footer">पाद</p>
        </und-layout>
      </div>`,
    );
    await expectNoAxeViolations(wrapper);
  });
});

describe('und-layout resizable panels', () => {
  it('start-resizable adds a labelled separator that resizes the start panel by keyboard', async () => {
    const layout = await fixture<UndLayout>(
      html`<und-layout
        start-resizable
        start-label="Navigation"
        style="inline-size:800px;block-size:300px"
      >
        <nav slot="start">Nav</nav>
        Content
      </und-layout>`,
    );
    await layout.updateComplete;
    await layout.updateComplete;
    const handle = layout.shadowRoot!.querySelector<HTMLElement>('und-resize-handle')!;
    expect(handle).not.toBeNull();
    expect(handle.getAttribute('aria-label')).toBe('Resize Navigation');
    const start = layout.shadowRoot!.querySelector<HTMLElement>('.start')!;
    handle.focus();
    const before = start.getBoundingClientRect().width;
    handle.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    await new Promise((r) => requestAnimationFrame(r));
    expect(start.getBoundingClientRect().width).toBeGreaterThan(before);
  });

  it('has no handles unless asked', async () => {
    const layout = await fixture<UndLayout>(
      html`<und-layout
        ><nav slot="start">Nav</nav>
        Content</und-layout
      >`,
    );
    await layout.updateComplete;
    expect(layout.shadowRoot!.querySelector('und-resize-handle')).toBeNull();
  });

  it('lets the content run edge to edge with content-padding="0" and bleeds over the card border', async () => {
    const el = await fixture<UndLayout>(
      html`<und-card style="width:300px"
        ><und-layout height="auto" content-padding="0" dividers
          ><span slot="header">Head</span>
          <div id="c">Body</div></und-layout
        ></und-card
      >`,
    );
    const layout = el.querySelector<UndLayout>('und-layout')!;
    await layout.updateComplete;
    const content = layout.shadowRoot!.querySelector('.content') as HTMLElement;
    expect(getComputedStyle(content).paddingLeft).toBe('0px');
    const header = layout.shadowRoot!.querySelector('.header') as HTMLElement;
    // The full padding token (border included): the header text keeps the card's inset.
    expect(getComputedStyle(header).paddingLeft).toBe('12px');
    expect(layout.getBoundingClientRect().width).toBe(300);
  });

  it('with content-width, sizes from its container: in a shrink-to-fit parent it takes the header width', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="display:inline-block">
        <und-layout content-width="360px" height="auto"
          ><span slot="header" style="display:inline-block;inline-size:150px">Head</span>
          <p>${'Long body text that would otherwise widen the layout. '.repeat(6)}</p></und-layout
        >
      </div>`,
    );
    const layout = wrapper.querySelector<UndLayout>('und-layout')!;
    await layout.updateComplete;
    const middle = layout.shadowRoot!.querySelector('.middle') as HTMLElement;
    expect(getComputedStyle(middle).containerType).toBe('inline-size');
    expect(Math.round(layout.getBoundingClientRect().width)).toBe(150 + 2 * 16);
  });
});
