/** und-outline lists und-heading elements (real h1-h6 live in their shadow root). */
import { cleanupFixtures, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it } from 'vitest';
import '../src/heading.js';
import '../src/outline.js';
import type { UndOutline } from '../src/outline.js';

afterEach(cleanupFixtures);

const links = (el: UndOutline): HTMLAnchorElement[] => [
  ...el.shadowRoot!.querySelectorAll<HTMLAnchorElement>('a'),
];
const settle = async (el: UndOutline): Promise<void> => {
  await new Promise((r) => setTimeout(r, 30));
  await el.updateComplete;
};

describe('und-outline with und-heading', () => {
  it('lists und-heading and plain headings in order, adding ids', async () => {
    const root = await fixture<HTMLDivElement>(
      html`<div>
        <und-outline label="On this page" target="#doc"></und-outline>
        <article id="doc">
          <und-heading level="2">Overview</und-heading>
          <h2>Plain heading</h2>
          <und-heading level="3" id="keep">Details</und-heading>
          <und-heading>Default level</und-heading>
          <und-heading level="1">Page title</und-heading>
        </article>
      </div>`,
    );
    const el = root.querySelector<UndOutline>('und-outline')!;
    await settle(el);
    expect(links(el).map((a) => a.textContent?.trim())).toEqual([
      'Overview',
      'Plain heading',
      'Details',
      'Default level',
    ]);
    const headings = root.querySelectorAll('und-heading');
    expect(headings[0]!.id).toBe('overview');
    expect(headings[1]!.id).toBe('keep');
    expect(links(el)[2]!.getAttribute('href')).toBe('#keep');
  });

  it('follows text, level and added headings', async () => {
    const root = await fixture<HTMLDivElement>(
      html`<div>
        <und-outline label="On this page" target="#doc"></und-outline>
        <article id="doc"><und-heading level="2">First</und-heading></article>
      </div>`,
    );
    const el = root.querySelector<UndOutline>('und-outline')!;
    await settle(el);
    expect(links(el)).toHaveLength(1);
    const doc = root.querySelector('#doc')!;
    const added = document.createElement('und-heading');
    added.setAttribute('level', '2');
    added.textContent = 'Second';
    doc.append(added);
    await settle(el);
    expect(links(el).map((a) => a.textContent?.trim())).toEqual(['First', 'Second']);
    added.setAttribute('level', '1');
    await settle(el);
    expect(links(el).map((a) => a.textContent?.trim())).toEqual(['First']);
  });
});
