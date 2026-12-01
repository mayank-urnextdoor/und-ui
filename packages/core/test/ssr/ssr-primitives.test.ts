/**
 * SSR smoke test for the Phase B primitives: each renders to Declarative
 * Shadow DOM with @lit-labs/ssr in plain Node without touching browser
 * globals (same trap as ssr.test.ts).
 */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

const OWN_SOURCE = /[\\/]packages[\\/]core[\\/]src[\\/]/;
const trapped = ['window', 'document', 'navigator', 'localStorage', 'requestAnimationFrame'];
const touchedByUnd: string[] = [];

beforeAll(() => {
  for (const name of trapped) {
    Object.defineProperty(globalThis, name, {
      configurable: true,
      get() {
        const frames = (new Error().stack ?? '').split('\n').slice(2);
        const ownFrame = frames.find((frame) => OWN_SOURCE.test(frame));
        if (ownFrame) touchedByUnd.push(`${name} at ${ownFrame.trim()}`);
        return undefined;
      },
    });
  }
});

afterAll(() => {
  for (const name of trapped) Reflect.deleteProperty(globalThis, name);
});

describe('SSR (@lit-labs/ssr): Phase B primitives', () => {
  it('renders every primitive without browser globals', async () => {
    const { render } = await import('@lit-labs/ssr');
    const { collectResult } = await import('@lit-labs/ssr/lib/render-result.js');
    const { html } = await import('lit');
    await import('../../src/all.js');

    const output = await collectResult(
      render(
        html`<main>
          <und-button href="/start" variant="soft">Start</und-button>
          <und-button toggle pressed>Bold</und-button>
          <und-icon-button label="Close">x</und-icon-button>
          <und-link href="/docs" target="_blank">Docs</und-link>
          <und-divider>or</und-divider>
          <und-badge tone="success" dot>Online</und-badge>
          <und-spinner></und-spinner>
          <und-progress label="Upload" value="40"></und-progress>
          <und-progress label="Sync" variant="circular"></und-progress>
          <und-skeleton lines="2"></und-skeleton>
          <und-avatar-group label="Team" max="1">
            <und-avatar name="Asha Rao" status="online"></und-avatar>
            <und-avatar name="रवि कुमार"></und-avatar>
          </und-avatar-group>
          <und-card href="/e/1"><span slot="heading">Meetup</span>Body</und-card>
        </main>`,
      ),
    );

    expect(output).toMatch(/<a[^>]*id="control"[^>]*href="\/start"/);
    expect(output).toContain('aria-pressed="true"');
    expect(output).toContain('aria-label="Close"');
    expect(output).toContain('rel="noopener noreferrer"');
    expect(output).toContain('role="separator"');
    expect(output).toContain('role="status"');
    expect(output).toContain('aria-valuenow="40"');
    expect(output).toContain('aria-valuetext="40%"');
    expect(output).toContain('part="bone"');
    expect(output).toContain('aria-label="Asha Rao, online"');
    expect(output).toContain('>रकु<');
    expect(output).toContain('role="heading"');
    expect(touchedByUnd).toEqual([]);
  });
});
