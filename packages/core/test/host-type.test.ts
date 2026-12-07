import { cleanupFixtures, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it } from 'vitest';
import '../src/card.js';
import '../src/link.js';
import '../src/stack.js';

afterEach(cleanupFixtures);

/** The default theme's body roles (14/20, black), set on a scope like @und-ui/tokens does. */
const TOKENS =
  '--und-text-body-md-family: serif; --und-text-body-md-size: 14px; --und-text-body-md-lh: 1.4286; --und-fg-default: rgb(0, 0, 0);';

describe('host type', () => {
  it('component hosts take the body type and colour, not the page font', async () => {
    const page = await fixture<HTMLDivElement>(
      html`<div style="${TOKENS} font: 16px/normal monospace; color: rgb(200, 0, 0)">
        <und-card>Body</und-card>
      </div>`,
    );
    const style = getComputedStyle(page.querySelector('und-card')!);
    expect(style.fontSize).toBe('14px');
    expect(parseFloat(style.lineHeight)).toBeCloseTo(20, 0);
    expect(style.fontFamily).toBe('serif');
    expect(style.color).toBe('rgb(0, 0, 0)');
  });

  it('inline text and layout primitives keep inheriting', async () => {
    const page = await fixture<HTMLDivElement>(
      html`<div style="${TOKENS} font: 16px/24px monospace; color: rgb(200, 0, 0)">
        <und-link href="#a">Link</und-link><und-stack>Stack</und-stack>
      </div>`,
    );
    for (const tag of ['und-link', 'und-stack']) {
      const style = getComputedStyle(page.querySelector(tag)!);
      expect(style.fontSize, tag).toBe('16px');
      expect(style.color, tag).toBe('rgb(200, 0, 0)');
    }
  });

  it('without tokens the host inherits as before', async () => {
    const page = await fixture<HTMLDivElement>(
      html`<div style="font: 16px/24px monospace"><und-card>Body</und-card></div>`,
    );
    expect(getComputedStyle(page.querySelector('und-card')!).fontSize).toBe('16px');
  });

  it('page styles on the element still win', async () => {
    const page = await fixture<HTMLDivElement>(
      html`<div style="${TOKENS}"><und-card style="font-size: 18px">Body</und-card></div>`,
    );
    expect(getComputedStyle(page.querySelector('und-card')!).fontSize).toBe('18px');
  });
});
