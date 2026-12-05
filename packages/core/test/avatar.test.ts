import {
  ariaSnapshot,
  cleanupFixtures,
  expectNoAxeViolations,
  expectRoleAndName,
  fixture,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import '../src/avatar-group.js';
import { initialsOf, type UndAvatar } from '../src/avatar.js';
import type { UndAvatarGroup } from '../src/avatar-group.js';

afterEach(cleanupFixtures);

// A 1x1 transparent PNG, so no network is needed.
const PIXEL =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';

const part = (el: Element, name: string): HTMLElement | null =>
  el.shadowRoot!.querySelector(`[part="${name}"]`);

describe('initialsOf', () => {
  it('keeps grapheme clusters whole', () => {
    expect(initialsOf('Asha Rao')).toBe('AR');
    expect(initialsOf('ada')).toBe('A');
    expect(initialsOf('  ')).toBe('');
    // Devanagari: the vowel sign stays with its consonant.
    expect(initialsOf('कुमार शर्मा')).toBe('कुश');
    // Conjuncts follow the engine's grapheme rules (Unicode 15.1 keeps क्षि whole).
    const [first] = new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment('क्षितिज');
    expect(initialsOf('क्षितिज')).toBe(first!.segment);
    // Emoji ZWJ sequence stays one character.
    expect(initialsOf('👩‍💻 Dev')).toBe('👩‍💻D');
  });
});

describe('und-avatar', () => {
  it('shows the image as an img named by the name', async () => {
    const el = await fixture<UndAvatar>(
      html`<und-avatar name="Asha Rao" src=${PIXEL}></und-avatar>`,
    );
    const img = part(el, 'image') as HTMLImageElement;
    expect(img.alt).toBe('');
    expect(img.loading).toBe('lazy');
    await expectRoleAndName(el, 'img', 'Asha Rao');
    await expectNoAxeViolations(el);
  });

  it('falls back to initials when the image fails', async () => {
    const el = await fixture<UndAvatar>(
      html`<und-avatar name="Asha Rao" src="data:image/png;base64,broken"></und-avatar>`,
    );
    await vi.waitFor(() => expect(part(el, 'initials')?.textContent).toBe('AR'));
    expect(part(el, 'image')).toBeNull();
    await expectRoleAndName(el, 'img', 'Asha Rao');
    await expectNoAxeViolations(el);
  });

  it('shows initials without a src and an icon without a name', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <und-avatar name="रवि कुमार"></und-avatar>
        <und-avatar decorative></und-avatar>
      </div>`,
    );
    const [named, anonymous] = [...wrapper.querySelectorAll<UndAvatar>('und-avatar')];
    expect(part(named!, 'initials')!.textContent).toBe('रकु');
    expect(part(anonymous!, 'icon')).not.toBeNull();
    await expectNoAxeViolations(wrapper);
  });

  it('includes the status in the accessible name (not color only)', async () => {
    const el = await fixture<UndAvatar>(
      html`<und-avatar name="Asha Rao" status="online" status-label="ऑनलाइन"></und-avatar>`,
    );
    await expectRoleAndName(el, 'img', 'Asha Rao, ऑनलाइन');
    expect(part(el, 'status')).not.toBeNull();
  });

  it('is hidden from assistive technology when decorative', async () => {
    const el = await fixture<UndAvatar>(html`<und-avatar name="Asha Rao" decorative></und-avatar>`);
    expect(part(el, 'base')!.getAttribute('aria-hidden')).toBe('true');
    expect((await ariaSnapshot(el)).trim()).not.toContain('img');
  });

  it('places the status dot at the inline end (mirrored in RTL)', async () => {
    const el = await fixture<UndAvatar>(
      html`<und-avatar name="Asha" status="busy" dir="rtl" size="xl"></und-avatar>`,
    );
    const avatar = part(el, 'base')!.getBoundingClientRect();
    const dot = part(el, 'status')!.getBoundingClientRect();
    expect(dot.left - avatar.left).toBeLessThan(avatar.width / 4);
    expect(dot.left).toBeGreaterThanOrEqual(avatar.left);
  });

  it('warns when neither name nor decorative is set', async () => {
    const warn = vi.mocked(console.warn);
    await fixture<UndAvatar>(html`<und-avatar></und-avatar>`);
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('needs a `name`'));
    warn.mockClear();
  });
});

describe('und-avatar-group', () => {
  it('is a named group that collapses extras into a +N counter', async () => {
    const group = await fixture<UndAvatarGroup>(
      html`<und-avatar-group label="Project members" max="2">
        <und-avatar name="Asha Rao"></und-avatar>
        <und-avatar name="Ravi Kumar"></und-avatar>
        <und-avatar name="Meera Iyer"></und-avatar>
        <und-avatar name="John Doe"></und-avatar>
      </und-avatar-group>`,
    );
    await group.updateComplete;
    const avatars = [...group.querySelectorAll('und-avatar')];
    expect(avatars.map((a) => a.hidden)).toEqual([false, false, true, true]);
    const overflow = part(group, 'overflow')!;
    expect(overflow.textContent).toBe('+2');
    const snapshot = await ariaSnapshot(group);
    expect(snapshot).toContain('group "Project members"');
    expect(snapshot).toContain('img "2 more"');
    await expectNoAxeViolations(group);

    group.max = 10;
    await group.updateComplete;
    await group.updateComplete;
    expect(avatars.every((a) => !a.hidden)).toBe(true);
    expect(part(group, 'overflow')).toBeNull();
  });

  it('overlaps avatars with a logical (RTL-aware) margin', async () => {
    const group = await fixture<UndAvatarGroup>(
      html`<und-avatar-group label="Team" dir="rtl">
        <und-avatar name="A B"></und-avatar>
        <und-avatar name="C D"></und-avatar>
      </und-avatar-group>`,
    );
    const [first, second] = [...group.querySelectorAll('und-avatar')];
    expect(second!.getBoundingClientRect().right).toBeGreaterThan(
      first!.getBoundingClientRect().left,
    );
    expect(second!.getBoundingClientRect().left).toBeLessThan(first!.getBoundingClientRect().left);
  });
});
