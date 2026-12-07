/**
 * und-button beyond the basics: link mode, toggle (pressed), invoker
 * commands, disabled-focusable, semantic tokens, RTL, reduced motion and
 * forced colors.
 */
import {
  ariaSnapshot,
  cleanupFixtures,
  expectNoAxeViolations,
  expectNoBrokenIdRefs,
  expectRoleAndName,
  fixture,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { commands, server, userEvent } from 'vitest/browser';
import '../src/button.js';
import type { UndButton } from '../src/button.js';

afterEach(async () => {
  cleanupFixtures();
  await commands.undEmulateMedia({ reducedMotion: null, forcedColors: null });
});

const control = (el: UndButton): HTMLElement => el.shadowRoot!.querySelector('#control')!;

/** Waits for running color transitions, so computed colors are final. */
async function settled(el: UndButton): Promise<void> {
  await el.updateComplete;
  await Promise.all(
    control(el)
      .getAnimations()
      .map((animation) => animation.finished),
  );
}

describe('und-button link mode (href)', () => {
  it('renders a native link with link semantics', async () => {
    const el = await fixture<UndButton>(html`<und-button href="#details">Details</und-button>`);
    const a = control(el) as HTMLAnchorElement;
    expect(a.localName).toBe('a');
    expect(a.getAttribute('href')).toBe('#details');
    await expectRoleAndName(el, 'link', 'Details');
    await expectNoAxeViolations(el);
  });

  it('activates with Enter', async () => {
    const onClick = vi.fn((event: Event) => event.preventDefault());
    const el = await fixture<UndButton>(
      html`<und-button href="#x" @click=${onClick}>Go</und-button>`,
    );
    el.focus();
    expect(el.shadowRoot!.activeElement).toBe(control(el));
    await userEvent.keyboard('{Enter}');
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('adds noopener noreferrer for target=_blank and keeps the author rel', async () => {
    const el = await fixture<UndButton>(
      html`<und-button href="https://example.com/" target="_blank" rel="external"
        >Example</und-button
      >`,
    );
    const a = control(el) as HTMLAnchorElement;
    expect(a.target).toBe('_blank');
    expect(a.rel.split(' ').sort()).toEqual(['external', 'noopener', 'noreferrer']);
  });

  it('rejects javascript: URLs and warns', async () => {
    const warn = vi.mocked(console.warn);
    const el = await fixture<UndButton>(
      html`<und-button href=" JavaScript:alert(1)">Bad</und-button>`,
    );
    expect(control(el).hasAttribute('href')).toBe(false);
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('unsafe href'));
    warn.mockClear();
  });

  it('keeps link semantics but no href when disabled, and leaves the tab order', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <button type="button" id="before">Before</button>
        <und-button href="/next" disabled>Next</und-button>
        <button type="button" id="after">After</button>
      </div>`,
    );
    const el = wrapper.querySelector<UndButton>('und-button')!;
    const a = control(el);
    expect(a.hasAttribute('href')).toBe(false);
    expect(a.getAttribute('role')).toBe('link');
    expect(a.getAttribute('aria-disabled')).toBe('true');
    wrapper.querySelector<HTMLButtonElement>('#before')!.focus();
    await userEvent.keyboard('{Tab}');
    expect(document.activeElement?.id).toBe('after');
    await expectNoAxeViolations(wrapper);
  });
});

describe('und-button toggle (pressed)', () => {
  it('exposes aria-pressed and flips on click, Enter and Space', async () => {
    const changes: boolean[] = [];
    const el = await fixture<UndButton>(
      html`<und-button
        toggle
        variant="outline"
        @und-pressed-change=${(event: CustomEvent<{ pressed: boolean }>) =>
          changes.push(event.detail.pressed)}
        >Bold</und-button
      >`,
    );
    expect(control(el).getAttribute('aria-pressed')).toBe('false');
    await userEvent.click(el);
    expect(el.pressed).toBe(true);
    expect(el.hasAttribute('pressed')).toBe(true);
    await el.updateComplete;
    expect(control(el).getAttribute('aria-pressed')).toBe('true');
    expect(await ariaSnapshot(el)).toContain('button "Bold" [pressed]');
    // WebKit does not focus buttons on click (as Safari).
    el.focus();
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard('{ }');
    expect(changes).toEqual([true, false, true]);
    await settled(el);
    await expectNoAxeViolations(el);
  });

  it('stays controlled when und-pressed-change is canceled', async () => {
    const el = await fixture<UndButton>(
      html`<und-button toggle @und-pressed-change=${(event: Event) => event.preventDefault()}
        >Mute</und-button
      >`,
    );
    await userEvent.click(el);
    expect(el.pressed).toBe(false);
    expect(control(el).getAttribute('aria-pressed')).toBe('false');
  });

  it('fills the pressed state softly and adds a non-color cue (semibold label)', async () => {
    const el = await fixture<UndButton>(
      html`<und-button toggle pressed variant="ghost">Pin</und-button>`,
    );
    const style = getComputedStyle(control(el));
    expect(style.backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
    expect(style.fontWeight).toBe('600');
  });
});

describe('und-button disabled-focusable', () => {
  it('stays in the tab order, exposes aria-disabled and blocks activation', async () => {
    const onClick = vi.fn();
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <button type="button" id="before">Before</button>
        <und-button disabled-focusable @click=${onClick}>Publish</und-button>
      </div>`,
    );
    const el = wrapper.querySelector<UndButton>('und-button')!;
    wrapper.querySelector<HTMLButtonElement>('#before')!.focus();
    await userEvent.keyboard('{Tab}');
    expect(document.activeElement).toBe(el);
    expect(control(el).getAttribute('aria-disabled')).toBe('true');
    expect((control(el) as HTMLButtonElement).disabled).toBe(false);
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard('{ }');
    el.click();
    expect(onClick).not.toHaveBeenCalled();
    expect(await ariaSnapshot(el)).toContain('button "Publish" [disabled]');
    await expectNoAxeViolations(wrapper);
  });
});

describe('und-button invoker commands', () => {
  it('opens a dialog through command/commandfor across the shadow boundary', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <und-button command="show-modal" commandfor="und-test-dialog">Open</und-button>
        <dialog id="und-test-dialog" aria-label="Test dialog">
          <button type="button" commandfor="und-test-dialog" command="close">Close</button>
        </dialog>
      </div>`,
    );
    const el = wrapper.querySelector<UndButton>('und-button')!;
    const dialog = wrapper.querySelector('dialog')!;
    await vi.waitFor(() => {
      const inner = control(el) as HTMLButtonElement & { commandForElement?: Element | null };
      expect(inner.commandForElement).toBe(dialog);
    });
    await userEvent.click(el);
    await vi.waitFor(() => expect(dialog.open).toBe(true));
    dialog.close();
    expectNoBrokenIdRefs(wrapper);
  });

  it('does not run the command while disabled-focusable', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <und-button disabled-focusable command="show-modal" commandfor="und-test-dialog-2"
          >Open</und-button
        >
        <dialog id="und-test-dialog-2" aria-label="Test dialog"></dialog>
      </div>`,
    );
    await userEvent.click(wrapper.querySelector('und-button')!);
    expect(wrapper.querySelector('dialog')!.open).toBe(false);
  });
});

describe('und-button styling', () => {
  it('reads the semantic accent tokens (accent.solid / fg.on-accent)', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="--und-accent-solid: rgb(1, 2, 3); --und-fg-on-accent: rgb(250, 250, 250)">
        <und-button variant="solid">Save</und-button>
        <und-button variant="outline" tone="danger" style="--und-status-danger-fg: rgb(9, 8, 7)"
          >Delete</und-button
        >
      </div>`,
    );
    const [solid, outline] = [...wrapper.querySelectorAll<UndButton>('und-button')];
    expect(getComputedStyle(control(solid!)).backgroundColor).toBe('rgb(1, 2, 3)');
    expect(getComputedStyle(control(solid!)).color).toBe('rgb(250, 250, 250)');
    expect(getComputedStyle(control(outline!)).color).toBe('rgb(9, 8, 7)');
  });

  it('solid falls back to the Ujala palette without tokens', async () => {
    const el = await fixture<UndButton>(html`<und-button variant="solid">Save</und-button>`);
    expect(getComputedStyle(control(el)).backgroundColor).toBe('rgb(80, 75, 242)');
  });

  it('mirrors the start and end slots in RTL', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl">
        <und-button
          ><span slot="start" id="start">S</span>Label<span slot="end" id="end">E</span></und-button
        >
      </div>`,
    );
    const start = wrapper.querySelector('#start')!.getBoundingClientRect();
    const end = wrapper.querySelector('#end')!.getBoundingClientRect();
    expect(start.left).toBeGreaterThan(end.left);
  });

  it('drops transitions and the press scale under reduced motion', async () => {
    const el = await fixture<UndButton>(html`<und-button>Save</und-button>`);
    expect(getComputedStyle(control(el)).transitionDuration).not.toMatch(/^0s(, 0s)*$/);
    await commands.undEmulateMedia({ reducedMotion: 'reduce' });
    await vi.waitFor(() =>
      expect(getComputedStyle(control(el)).transitionDuration).toMatch(/^0s(, 0s)*$/),
    );
  });

  it.runIf(server.browser === 'chromium')(
    'uses system colors in forced-colors mode (pressed = Highlight)',
    async () => {
      const wrapper = await fixture<HTMLDivElement>(
        html`<div>
          <und-button toggle pressed>On</und-button>
          <span id="ref" style="color: Highlight; background-color: Highlight">ref</span>
        </div>`,
      );
      await commands.undEmulateMedia({ forcedColors: 'active' });
      expect(matchMedia('(forced-colors: active)').matches).toBe(true);
      const el = wrapper.querySelector<UndButton>('und-button')!;
      await settled(el);
      const ref = getComputedStyle(wrapper.querySelector('#ref')!).color;
      expect(getComputedStyle(control(el)).backgroundColor).toBe(ref);
    },
  );
});
