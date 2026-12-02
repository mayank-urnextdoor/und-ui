import { ariaSnapshot, cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import '../src/metadata-list.js';
import type { UndMetadataItem, UndMetadataList } from '../src/metadata-list.js';

afterEach(cleanupFixtures);

const samples = html`
  <und-metadata-item label="Owner">Asha Rao</und-metadata-item>
  <und-metadata-item label="City">Pune</und-metadata-item>
  <und-metadata-item label="Joined"><a href="#x">Dec 2026</a></und-metadata-item>
`;

describe('und-metadata-list', () => {
  it('renders one dl with a dt and dd per item', async () => {
    const el = await fixture<UndMetadataList>(
      html`<und-metadata-list>${samples}</und-metadata-list>`,
    );
    await vi.waitFor(() =>
      expect(el.shadowRoot!.querySelectorAll('dl > div > dt')).toHaveLength(3),
    );
    const terms = [...el.shadowRoot!.querySelectorAll('dt')].map((t) => t.textContent!.trim());
    expect(terms).toEqual(['Owner', 'City', 'Joined']);
    const values = [...el.shadowRoot!.querySelectorAll<HTMLSlotElement>('dd slot')];
    expect(values.map((s) => s.assignedElements()[0]!.textContent!.trim())).toEqual([
      'Asha Rao',
      'Pune',
      'Dec 2026',
    ]);
  });

  it('exposes term and definition roles', async () => {
    const el = await fixture<UndMetadataList>(
      html`<und-metadata-list>${samples}</und-metadata-list>`,
    );
    await vi.waitFor(() => expect(el.shadowRoot!.querySelectorAll('dt')).toHaveLength(3));
    const snapshot = await ariaSnapshot(el);
    expect(snapshot).toContain('Owner');
    expect(snapshot).toContain('Asha Rao');
    expect(snapshot).toMatch(/term/);
    expect(snapshot).toMatch(/definition/);
  });

  it('follows added, removed and relabelled items', async () => {
    const el = await fixture<UndMetadataList>(
      html`<und-metadata-list>${samples}</und-metadata-list>`,
    );
    await vi.waitFor(() => expect(el.shadowRoot!.querySelectorAll('dt')).toHaveLength(3));
    const first = el.querySelector<UndMetadataItem>('und-metadata-item')!;
    first.label = 'Maintainer';
    await vi.waitFor(() =>
      expect(el.shadowRoot!.querySelector('dt')!.textContent!.trim()).toBe('Maintainer'),
    );
    first.remove();
    await vi.waitFor(() => expect(el.shadowRoot!.querySelectorAll('dt')).toHaveLength(2));
    const added = document.createElement('und-metadata-item');
    added.setAttribute('label', 'Role');
    added.textContent = 'Admin';
    el.append(added);
    await vi.waitFor(() => expect(el.shadowRoot!.querySelectorAll('dt')).toHaveLength(3));
    expect([...el.shadowRoot!.querySelectorAll('dt')].at(-1)!.textContent!.trim()).toBe('Role');
  });

  it('puts labels beside values in inline layout and stacks them otherwise', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="inline-size:600px">
        <und-metadata-list layout="inline" id="inline">${samples}</und-metadata-list>
        <und-metadata-list id="stacked">${samples}</und-metadata-list>
      </div>`,
    );
    const rect = (id: string): { dt: DOMRect; dd: DOMRect } => {
      const root = wrapper.querySelector(id)!.shadowRoot!;
      return {
        dt: root.querySelector('dt')!.getBoundingClientRect(),
        dd: root.querySelector('dd')!.getBoundingClientRect(),
      };
    };
    await vi.waitFor(() =>
      expect(wrapper.querySelector('#inline')!.shadowRoot!.querySelector('dt')).not.toBeNull(),
    );
    const inline = rect('#inline');
    const stacked = rect('#stacked');
    expect(Math.abs(inline.dt.top - inline.dd.top)).toBeLessThan(inline.dt.height);
    expect(inline.dd.left).toBeGreaterThan(inline.dt.left);
    expect(stacked.dd.top).toBeGreaterThanOrEqual(stacked.dt.bottom - 1);
  });

  it('draws rules between rows when divided', async () => {
    const el = await fixture<UndMetadataList>(
      html`<und-metadata-list divided>${samples}</und-metadata-list>`,
    );
    await vi.waitFor(() => expect(el.shadowRoot!.querySelectorAll('.row')).toHaveLength(3));
    const rows = el.shadowRoot!.querySelectorAll('.row');
    expect(getComputedStyle(rows[0]!).borderBlockStartWidth).toBe('0px');
    expect(getComputedStyle(rows[1]!).borderBlockStartWidth).toBe('1px');
  });

  it('has no axe violations, with Hindi and RTL, and reflows at 320 px', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<main dir="rtl" lang="hi" style="inline-size:320px">
        <und-metadata-list layout="inline" divided aria-label="Details">
          <und-metadata-item label="नाम">आशा राव</und-metadata-item>
          <und-metadata-item label="शहर">पुणे, महाराष्ट्र, भारत, सामुदायिक समाचार</und-metadata-item>
        </und-metadata-list>
      </main>`,
    );
    await vi.waitFor(() =>
      expect(
        wrapper.querySelector('und-metadata-list')!.shadowRoot!.querySelectorAll('dt'),
      ).toHaveLength(2),
    );
    expect(wrapper.scrollWidth).toBeLessThanOrEqual(wrapper.clientWidth);
    await expectNoAxeViolations(wrapper);
  });
});
