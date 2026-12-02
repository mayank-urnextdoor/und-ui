import { ariaSnapshot, cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import '../src/status-dot.js';
import type { StatusDotTone, UndStatusDot } from '../src/status-dot.js';

afterEach(() => {
  cleanupFixtures();
  vi.restoreAllMocks();
});

const tones: StatusDotTone[] = ['neutral', 'info', 'success', 'warning', 'danger'];
const dot = (el: UndStatusDot): SVGElement => el.shadowRoot!.querySelector('[part="dot"]')!;

describe('und-status-dot', () => {
  it('names a lone dot with its label (role img)', async () => {
    const el = await fixture<UndStatusDot>(
      html`<und-status-dot tone="success" label="Online"></und-status-dot>`,
    );
    expect(await ariaSnapshot(el)).toContain('img "Online"');
  });

  it('uses visible text as the content and hides the dot from assistive technology', async () => {
    const el = await fixture<UndStatusDot>(
      html`<und-status-dot tone="danger" label="ignored">Failed</und-status-dot>`,
    );
    await el.updateComplete;
    const snapshot = await ariaSnapshot(el);
    expect(snapshot).toContain('Failed');
    expect(snapshot).not.toContain('ignored');
    expect(dot(el).getAttribute('aria-hidden')).toBe('true');
  });

  it('is not colour-only: every tone draws a different shape', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        ${tones.map((tone) => html`<und-status-dot tone=${tone} label=${tone}></und-status-dot>`)}
      </div>`,
    );
    const shapes = [...wrapper.querySelectorAll<UndStatusDot>('und-status-dot')].map((e) =>
      dot(e)
        .innerHTML.replace(/<!--.*?-->/g, '')
        .trim(),
    );
    expect(new Set(shapes).size).toBe(tones.length);
  });

  it('warns once when it has neither text nor label', async () => {
    const warn = vi.mocked(console.warn);
    await fixture<UndStatusDot>(html`<und-status-dot tone="info"></und-status-dot>`);
    expect(warn.mock.calls.some(([m]) => String(m).includes('<und-status-dot>'))).toBe(true);
    warn.mockClear();
  });

  it('has no axe violations and works in RTL and Hindi', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl" lang="hi">
        ${tones.map((tone) => html`<p><und-status-dot tone=${tone}>स्थिति ${tone}</und-status-dot></p>`)}
        <und-status-dot tone="success" label="ऑनलाइन"></und-status-dot>
      </div>`,
    );
    await expectNoAxeViolations(wrapper);
  });
});
