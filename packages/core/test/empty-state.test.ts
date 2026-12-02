import { ariaSnapshot, cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import '../src/empty-state.js';
import type { UndEmptyState } from '../src/empty-state.js';

afterEach(cleanupFixtures);

const display = (el: UndEmptyState, part: string): string =>
  getComputedStyle(el.shadowRoot!.querySelector(`[part~="${part}"]`)!).display;

describe('und-empty-state', () => {
  it('renders a real heading at the chosen level plus text and actions', async () => {
    const el = await fixture<UndEmptyState>(
      html`<und-empty-state heading="No projects yet" heading-level="3"
        >Create one to get started.<button slot="actions">New project</button></und-empty-state
      >`,
    );
    expect(el.shadowRoot!.querySelector('h3')).not.toBeNull();
    const snapshot = await ariaSnapshot(el);
    expect(snapshot).toContain('heading "No projects yet" [level=3]');
    expect(snapshot).toContain('Create one to get started.');
    expect(snapshot).toContain('button "New project"');
  });

  it('defaults to level 2 and accepts a heading slot', async () => {
    const el = await fixture<UndEmptyState>(
      html`<und-empty-state
        ><span slot="heading">Nothing <em>here</em></span></und-empty-state
      >`,
    );
    expect(el.shadowRoot!.querySelector('h2')).not.toBeNull();
    await vi.waitFor(() => expect(display(el, 'heading')).not.toBe('none'));
  });

  it('hides parts that have no content', async () => {
    const el = await fixture<UndEmptyState>(
      html`<und-empty-state heading="Empty"></und-empty-state>`,
    );
    await el.updateComplete;
    expect(display(el, 'icon')).toBe('none');
    expect(display(el, 'description')).toBe('none');
    expect(display(el, 'actions')).toBe('none');
    expect(display(el, 'heading')).not.toBe('none');
  });

  it('shows the icon slot when filled', async () => {
    const el = await fixture<UndEmptyState>(
      html`<und-empty-state heading="Empty"
        ><span slot="icon" aria-hidden="true">📭</span></und-empty-state
      >`,
    );
    await vi.waitFor(() => expect(display(el, 'icon')).not.toBe('none'));
  });

  it('has no axe violations in English, Hindi and RTL, and reflows at 320 px', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<main style="inline-size:320px">
        <und-empty-state heading="No messages" heading-level="1"
          >You are all caught up.<button slot="actions">Refresh</button></und-empty-state
        >
        <div dir="rtl">
          <und-empty-state lang="ar" heading="لا توجد رسائل" heading-level="2"
            >لا شيء هنا</und-empty-state
          >
        </div>
        <und-empty-state lang="hi" heading="अभी कोई संदेश नहीं" heading-level="2"
          >सब कुछ देख लिया गया है।<a slot="actions" href="#new">नया संदेश</a></und-empty-state
        >
      </main>`,
    );
    await el0(wrapper);
    expect(wrapper.scrollWidth).toBeLessThanOrEqual(wrapper.clientWidth);
    await expectNoAxeViolations(wrapper);
  });

  it('gives a Hindi heading a taller line than a Latin one', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <und-empty-state lang="en" heading="Nothing here"></und-empty-state>
        <und-empty-state lang="hi" heading="यहाँ कुछ नहीं है"></und-empty-state>
      </div>`,
    );
    const [en, hi] = [...wrapper.querySelectorAll<UndEmptyState>('und-empty-state')].map((e) => {
      const style = getComputedStyle(e.shadowRoot!.querySelector('.heading')!);
      return parseFloat(style.lineHeight) / parseFloat(style.fontSize);
    });
    expect(hi!).toBeGreaterThan(en!);
  });
});

async function el0(wrapper: HTMLElement): Promise<void> {
  await Promise.all(
    [...wrapper.querySelectorAll<UndEmptyState>('und-empty-state')].map((e) => e.updateComplete),
  );
}
