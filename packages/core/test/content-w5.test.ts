import {
  cleanupFixtures,
  expectNoAxeViolations,
  expectRoleAndName,
  fixture,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import '../src/avatar-group.js';
import '../src/banner.js';
import '../src/code-block.js';
import '../src/code-diff.js';
import '../src/comment-pin.js';
import type { UndAvatar } from '../src/avatar.js';
import type { UndAvatarGroupOverflow } from '../src/avatar-group-overflow.js';
import type { UndBanner } from '../src/banner.js';
import type { UndCodeBlock } from '../src/code-block.js';
import type { UndCodeDiff } from '../src/code-diff.js';
import type { UndCommentPin } from '../src/comment-pin.js';
import { diffTexts, editScript, wordDiff } from '../src/components/code-diff/diff.js';
import { highlightLines, languageForPath } from '../src/components/code-block/highlight.js';

afterEach(cleanupFixtures);

const PIXEL =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';

const shadow = <T extends Element = HTMLElement>(el: Element, selector: string): T | null =>
  el.shadowRoot!.querySelector<T>(selector);

describe('highlighter', () => {
  it('tokenizes TypeScript and keeps lines apart', () => {
    const lines = highlightLines("const a = 'x'; // note\nfoo(1)", 'ts');
    expect(lines).toHaveLength(2);
    expect(lines[0]).toContainEqual(['keyword', 'const']);
    expect(lines[0]).toContainEqual(['string', "'x'"]);
    expect(lines[0]).toContainEqual(['comment', '// note']);
    expect(lines[1]).toContainEqual(['function', 'foo']);
    expect(lines[1]).toContainEqual(['number', '1']);
  });

  it('leaves unknown languages plain and infers from paths', () => {
    expect(highlightLines('<b>x</b>', 'klingon')).toEqual([[['', '<b>x</b>']]]);
    expect(languageForPath('src/a.tsx')).toBe('tsx');
    expect(languageForPath('README')).toBeUndefined();
  });
});

describe('diff engine', () => {
  it('finds a minimal script with removals before additions', () => {
    const { ops } = editScript(['a', 'b', 'c'], ['a', 'x', 'c']);
    expect(ops.map((op) => op.kind)).toEqual(['context', 'removed', 'added', 'context']);
  });

  it('groups changes into hunks with context and counts', () => {
    const before = Array.from({ length: 20 }, (_, i) => `line ${i + 1}`).join('\n');
    const after = before.replace('line 2\n', 'line two\n').replace('line 19', 'line nineteen');
    const file = diffTexts(before, after);
    expect(file.status).toBe('modified');
    expect(file.added).toBe(2);
    expect(file.removed).toBe(2);
    expect(file.hunks.map((h) => h.header)).toEqual(['@@ -1,5 +1,5 @@', '@@ -16,5 +16,5 @@']);
  });

  it('reports added and deleted files', () => {
    expect(diffTexts(null, 'a\nb\n').hunks[0]!.header).toBe('@@ -0,0 +1,2 @@');
    expect(diffTexts('a\n', null).status).toBe('deleted');
  });

  it('marks changed words only on similar lines', () => {
    expect(wordDiff('return total;', 'return sum;')).toEqual({ old: [[7, 12]], new: [[7, 10]] });
    expect(wordDiff('let a = 0;', 'completely different text here')).toEqual({ old: [], new: [] });
  });
});

describe('und-avatar additions', () => {
  it('uses fallback-src when src fails', async () => {
    const el = await fixture<UndAvatar>(
      html`<und-avatar
        name="Asha Rao"
        src="data:image/png;base64,broken"
        fallback-src=${PIXEL}
      ></und-avatar>`,
    );
    await vi.waitFor(() => expect(shadow(el, '[part="image"]')?.getAttribute('src')).toBe(PIXEL));
  });

  it('is a link with href and a button with interactive', async () => {
    const link = await fixture<UndAvatar>(
      html`<und-avatar name="Asha Rao" href="/people/asha"></und-avatar>`,
    );
    expect(shadow(link, 'a')?.getAttribute('href')).toBe('/people/asha');
    await expectRoleAndName(shadow(link, 'a')!, 'link', 'Asha Rao');
    const button = await fixture<UndAvatar>(
      html`<und-avatar name="Ravi Kumar" interactive></und-avatar>`,
    );
    await expectRoleAndName(shadow(button, 'button')!, 'button', 'Ravi Kumar');
    await expectNoAxeViolations(button);
  });

  it('drops an unsafe href', async () => {
    const el = await fixture<UndAvatar>(
      html`<und-avatar name="X Y" href="javascript:alert(1)"></und-avatar>`,
    );
    expect(shadow(el, 'a')).toBeNull();
  });

  it('makes a static avatar with a tooltip focusable', async () => {
    const el = await fixture<UndAvatar>(html`<und-avatar name="Asha Rao" tooltip></und-avatar>`);
    expect(shadow(el, '[part="base"]')?.getAttribute('tabindex')).toBe('0');
    expect(shadow(el, 'und-tooltip')?.textContent).toBe('Asha Rao');
  });
});

describe('und-avatar-group-overflow', () => {
  it('names the counter and is not hidden by max', async () => {
    const group = await fixture(
      html`<und-avatar-group max="1" label="Team">
        <und-avatar name="A B"></und-avatar>
        <und-avatar name="C D"></und-avatar>
        <und-avatar-group-overflow count="12">12+</und-avatar-group-overflow>
      </und-avatar-group>`,
    );
    const overflow = group.querySelector<UndAvatarGroupOverflow>('und-avatar-group-overflow')!;
    await overflow.updateComplete;
    expect(overflow.hidden).toBe(false);
    await expectRoleAndName(shadow(overflow, '[part="base"]')!, 'img', '12 more');
  });

  it('is a button with interactive', async () => {
    const el = await fixture<UndAvatarGroupOverflow>(
      html`<und-avatar-group-overflow count="3" interactive></und-avatar-group-overflow>`,
    );
    const onClick = vi.fn();
    el.addEventListener('click', onClick);
    shadow<HTMLButtonElement>(el, 'button')!.click();
    expect(onClick).toHaveBeenCalled();
    await expectRoleAndName(shadow(el, 'button')!, 'button', '3 more');
  });
});

describe('und-banner collapsible', () => {
  it('shows a description and toggles the content panel', async () => {
    const el = await fixture<UndBanner>(
      html`<und-banner heading="Changes" description="Review them." collapsible open
        ><p slot="content">Details</p></und-banner
      >`,
    );
    await el.updateComplete;
    expect(shadow(el, '.description')?.textContent).toBe('Review them.');
    const toggle = shadow<HTMLButtonElement>(el, '[part="toggle"]')!;
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    expect(shadow<HTMLElement>(el, '[part="content"]')!.hidden).toBe(false);
    const onChange = vi.fn();
    el.addEventListener('und-open-change', onChange);
    toggle.click();
    await el.updateComplete;
    expect(el.open).toBe(false);
    expect(onChange).toHaveBeenCalled();
    expect(shadow<HTMLElement>(el, '[part="content"]')!.hidden).toBe(true);
    await expectNoAxeViolations(el);
  });
});

describe('und-code-block highlighting', () => {
  it('renders tokens as text spans', async () => {
    const el = await fixture<UndCodeBlock>(
      html`<und-code-block language="ts" code="const a = '<b>';"></und-code-block>`,
    );
    expect(shadow(el, '.tok-keyword')?.textContent).toBe('const');
    expect(shadow(el, '.tok-string')?.textContent).toBe("'<b>'");
    expect(shadow(el, 'b')).toBeNull();
  });

  it('hides the language label', async () => {
    const el = await fixture<UndCodeBlock>(
      html`<und-code-block language="bash" hide-language code="ls"></und-code-block>`,
    );
    expect(shadow(el, '[part="language"]')?.textContent).toBe('');
  });
});

describe('und-code-diff', () => {
  it('renders hunks, markers, stats and word marks', async () => {
    const el = await fixture<UndCodeDiff>(
      html`<und-code-diff
        path="a.ts"
        original=${'const a = 1;\nreturn total;\n'}
        modified=${'const a = 1;\nreturn sum;\n'}
      ></und-code-diff>`,
    );
    expect(shadow(el, '.hunk')?.textContent).toBe('@@ -1,2 +1,2 @@');
    expect(shadow(el, '.stat-added')?.textContent).toBe('+1');
    expect(shadow(el, 'tr.removed .chg')?.textContent).toBe('total');
    expect(shadow(el, 'tr.added .chg')?.textContent).toBe('sum');
    expect(shadow(el, '.status')).toBeNull();
    await expectNoAxeViolations(el);
  });

  it('labels an added file and folds with the header button', async () => {
    const el = await fixture<UndCodeDiff>(
      html`<und-code-diff path="b.ts" modified="x"></und-code-diff>`,
    );
    expect(shadow(el, '.status')?.textContent).toBe('Added');
    const toggle = shadow<HTMLButtonElement>(el, '[part="toggle"]')!;
    toggle.click();
    await el.updateComplete;
    expect(el.collapsed).toBe(true);
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(shadow(el, 'table')).toBeNull();
  });

  it('fires und-line-click and renders split view', async () => {
    const el = await fixture<UndCodeDiff>(
      html`<und-code-diff
        line-actions
        view-mode="split"
        original=${'a\nb'}
        modified=${'a\nc'}
      ></und-code-diff>`,
    );
    const onLine = vi.fn();
    el.addEventListener('und-line-click', onLine);
    shadow<HTMLButtonElement>(el, '.ln-button')!.click();
    expect((onLine.mock.calls[0]![0] as CustomEvent).detail).toEqual({
      side: 'old',
      lineNumber: 1,
    });
    expect(el.shadowRoot!.querySelectorAll('thead th')).toHaveLength(6);
  });
});

describe('und-comment-pin', () => {
  it('is a button named by label with one face', async () => {
    const el = await fixture<UndCommentPin>(
      html`<und-comment-pin label="Open comment from Maya Chen"
        ><und-avatar name="Maya Chen"></und-avatar
      ></und-comment-pin>`,
    );
    await expectRoleAndName(shadow(el, 'button')!, 'button', 'Open comment from Maya Chen');
    expect(el.shadowRoot!.querySelectorAll('und-avatar')).toHaveLength(1);
    await expectNoAxeViolations(el);
  });

  it('groups up to three circles with the total and an unread dot', async () => {
    const el = await fixture<UndCommentPin>(
      html`<und-comment-pin label="5 comments, 2 unread" thread-count="5" unread-count="9"
        ><und-avatar name="A A"></und-avatar><und-avatar name="B B"></und-avatar
        ><und-avatar name="C C"></und-avatar><und-avatar name="D D"></und-avatar
      ></und-comment-pin>`,
    );
    expect(el.shadowRoot!.querySelectorAll('und-avatar')).toHaveLength(2);
    expect(shadow(el, 'und-avatar-group-overflow')).not.toBeNull();
    expect(shadow(el, '[part="count"]')?.textContent).toBe('5');
    expect(shadow(el, '[part="unread"]')).not.toBeNull();
  });

  it('keeps focus but takes no click when disabled', async () => {
    const el = await fixture<UndCommentPin>(
      html`<und-comment-pin label="Open" disabled
        ><und-avatar name="A B"></und-avatar
      ></und-comment-pin>`,
    );
    const button = shadow<HTMLButtonElement>(el, 'button')!;
    expect(button.getAttribute('aria-disabled')).toBe('true');
    const onClick = vi.fn();
    el.addEventListener('click', onClick);
    button.click();
    expect(onClick).not.toHaveBeenCalled();
  });
});
