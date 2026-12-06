import { ariaSnapshot, cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import '../src/icon.js';
import {
  buildIconNodes,
  getIcon,
  getIconNames,
  registerIcons,
  resolveIcon,
  unregisterIcon,
  type UndIcon,
} from '../src/icon.js';

afterEach(() => {
  cleanupFixtures();
  for (const name of getIconNames()) unregisterIcon(name);
  vi.restoreAllMocks();
});

const svg = (el: UndIcon): SVGSVGElement => el.shadowRoot!.querySelector('svg')!;

// What `import { Check } from 'lucide'` gives (an iconNode array).
const LUCIDE_CHECK = [['path', { d: 'M20 6 9 17l-5-5' }]] as const;

describe('icon registry', () => {
  it('normalises path data, path arrays, lucide nodes and viewBox objects', () => {
    expect(resolveIcon('M0 0h1')!.nodes).toEqual([['path', { d: 'M0 0h1' }]]);
    expect(resolveIcon(['M0 0', 'M1 1'])!.nodes).toHaveLength(2);
    expect(resolveIcon(LUCIDE_CHECK)!.viewBox).toBe('0 0 24 24');
    expect(resolveIcon({ viewBox: '0 0 16 16', nodes: ['M0 0'] })!.viewBox).toBe('0 0 16 16');
    expect(resolveIcon({ viewBox: 'javascript:1', nodes: ['M0 0'] })!.viewBox).toBe('0 0 24 24');
  });

  it('skips tags and attributes outside the allowlist', () => {
    const icon = resolveIcon([
      ['path', { d: 'M0 0' }],
      ['script', { src: 'x' }],
      ['image', { href: 'x' }],
    ] as never)!;
    expect(icon.nodes).toHaveLength(1);
    const [node] = buildIconNodes(document, [
      ['circle', { cx: 1, cy: 2, r: 3, onload: 'alert(1)', href: 'javascript:1', style: 'x' }],
    ]);
    expect(node!.getAttributeNames().sort()).toEqual(['cx', 'cy', 'r']);
    expect(resolveIcon('')).toBeUndefined();
  });
});

describe('und-icon', () => {
  it('draws a registered icon with DOM nodes and is decorative by default', async () => {
    registerIcons({ check: LUCIDE_CHECK });
    const el = await fixture<UndIcon>(html`<und-icon name="check"></und-icon>`);
    const path = svg(el).querySelector('path')!;
    expect(path.getAttribute('d')).toBe('M20 6 9 17l-5-5');
    expect(path.namespaceURI).toBe('http://www.w3.org/2000/svg');
    expect(svg(el).getAttribute('aria-hidden')).toBe('true');
    expect(svg(el).getAttribute('role')).toBeNull();
    expect(await ariaSnapshot(el)).not.toContain('img');
  });

  it('is an img with a name when labelled', async () => {
    registerIcons({ check: 'M20 6 9 17l-5-5' });
    const el = await fixture<UndIcon>(html`<und-icon name="check" label="Saved"></und-icon>`);
    expect(svg(el).hasAttribute('aria-hidden')).toBe(false);
    expect(await ariaSnapshot(el)).toContain('img "Saved"');
  });

  it('redraws when the icon is registered or replaced later', async () => {
    const el = await fixture<UndIcon>(html`<und-icon name="late"></und-icon>`);
    expect(svg(el).children).toHaveLength(0);
    registerIcons({ late: 'M1 1h2' });
    await vi.waitFor(() => expect(svg(el).querySelector('path')!.getAttribute('d')).toBe('M1 1h2'));
    vi.mocked(console.warn).mockClear();
    registerIcons({ late: 'M9 9h2' });
    await vi.waitFor(() => expect(svg(el).querySelector('path')!.getAttribute('d')).toBe('M9 9h2'));
    expect(getIcon('late')).toBeDefined();
  });

  it('draws a definition passed directly, which wins over the name', async () => {
    registerIcons({ a: 'M0 0' });
    const el = await fixture<UndIcon>(html`<und-icon name="a" .definition=${'M5 5'}></und-icon>`);
    expect(svg(el).querySelector('path')!.getAttribute('d')).toBe('M5 5');
  });

  it('never creates script or event-handler nodes from hostile data', async () => {
    registerIcons({
      evil: [
        ['path', { d: 'M0 0', onclick: 'alert(1)' }],
        ['script', { textContent: 'alert(1)' }],
      ] as never,
    });
    const el = await fixture<UndIcon>(html`<und-icon name="evil"></und-icon>`);
    expect(svg(el).querySelector('script')).toBeNull();
    expect(svg(el).querySelector('path')!.hasAttribute('onclick')).toBe(false);
  });

  it('sizes with the size attribute and mirrors in RTL when asked', async () => {
    registerIcons({ arrow: 'M5 12h14' });
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl">
        <und-icon name="arrow" size="xl" flip-rtl></und-icon>
        <und-icon name="arrow"></und-icon>
      </div>`,
    );
    const [flipped, plain] = [...wrapper.querySelectorAll<UndIcon>('und-icon')];
    expect(getComputedStyle(svg(flipped!)).width).toBe('32px');
    expect(getComputedStyle(svg(flipped!)).transform).not.toBe('none');
    expect(getComputedStyle(svg(plain!)).transform).toBe('none');
  });

  it('fills solid glyphs with the icon color when filled', async () => {
    registerIcons({ star: 'M12 2l3 7h7l-6 5 2 8-6-5-6 5 2-8-6-5h7z' });
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="color: rgb(200, 10, 20)">
        <und-icon name="star" filled></und-icon>
        <und-icon name="star"></und-icon>
      </div>`,
    );
    const [filled, outline] = [...wrapper.querySelectorAll<UndIcon>('und-icon')];
    expect(filled!.filled).toBe(true);
    expect(outline!.filled).toBe(false);
    expect(getComputedStyle(svg(filled!)).fill).toBe('rgb(200, 10, 20)');
    expect(getComputedStyle(svg(outline!)).fill).toBe('none');
    outline!.filled = true;
    await outline!.updateComplete;
    expect(outline!.hasAttribute('filled')).toBe(true);
    expect(getComputedStyle(svg(outline!)).fill).toBe('rgb(200, 10, 20)');
  });

  it('has no axe violations (decorative and labelled)', async () => {
    registerIcons({ check: LUCIDE_CHECK });
    const wrapper = await fixture<HTMLDivElement>(
      html`<main>
        <button type="button"><und-icon name="check"></und-icon> Save</button>
        <und-icon name="check" label="Done"></und-icon>
      </main>`,
    );
    await expectNoAxeViolations(wrapper);
  });
});
