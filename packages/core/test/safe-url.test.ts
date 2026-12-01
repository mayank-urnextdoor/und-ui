import { cleanupFixtures, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import '../src/avatar.js';
import '../src/breadcrumb.js';
import '../src/button.js';
import '../src/card.js';
import '../src/link.js';
import '../src/pagination.js';
import {
  getAllowedUrlSchemes,
  linkRel,
  opensNewContext,
  safeHref,
  safeImageSrc,
  setAllowedUrlSchemes,
} from '../src/utils/safe-url.js';

afterEach(() => {
  cleanupFixtures();
  setAllowedUrlSchemes([]);
});

describe('safeHref (allowlist)', () => {
  it('allows http(s), mailto, tel, relative URLs and fragments', () => {
    for (const url of [
      'https://example.com/a?b#c',
      'HTTP://example.com',
      'mailto:hi@example.com',
      'tel:+911234567890',
      '/docs',
      'docs/page',
      './a',
      '../b',
      '?page=2',
      '#section',
      '//cdn.example.com/x',
      '',
      'a/b:c',
    ]) {
      expect(safeHref(url), url).toBe(url);
    }
  });

  it('rejects every other scheme, including obfuscated script schemes', () => {
    for (const url of [
      'javascript:alert(1)',
      'JavaScript:alert(1)',
      ' \u0001javascript:alert(1)',
      'java\tscript:alert(1)',
      'jav\nascript:alert(1)',
      'vbscript:msgbox(1)',
      'data:text/html,<script>alert(1)</script>',
      'data:image/png;base64,AAAA',
      'file:///etc/passwd',
      'blob:https://example.com/uuid',
      'ftp://example.com',
      'sms:123',
    ]) {
      expect(safeHref(url), url).toBeUndefined();
    }
    expect(safeHref(null)).toBeUndefined();
    expect(safeHref(undefined)).toBeUndefined();
  });

  it('accepts other schemes only after an explicit opt-in', () => {
    expect(safeHref('sms:123')).toBeUndefined();
    setAllowedUrlSchemes(['SMS:', 'geo']);
    expect(getAllowedUrlSchemes()).toEqual(['sms', 'geo']);
    expect(safeHref('sms:123')).toBe('sms:123');
    expect(safeHref('geo:1,2')).toBe('geo:1,2');
    setAllowedUrlSchemes([]);
    expect(safeHref('sms:123')).toBeUndefined();
  });

  it('refuses to allow script schemes or malformed names', () => {
    expect(() => setAllowedUrlSchemes(['javascript'])).toThrow(TypeError);
    expect(() => setAllowedUrlSchemes(['VBScript:'])).toThrow(TypeError);
    expect(() => setAllowedUrlSchemes(['not a scheme'])).toThrow(TypeError);
    expect(getAllowedUrlSchemes()).toEqual([]);
  });
});

describe('safeImageSrc', () => {
  it('allows http(s), blob, data:image and relative URLs only', () => {
    for (const url of [
      'https://example.com/a.png',
      'http://example.com/a.png',
      'blob:https://example.com/0f3c',
      'data:image/png;base64,AAAA',
      'DATA:image/svg+xml,<svg/>',
      '/avatars/1.png',
      'a.png',
    ]) {
      expect(safeImageSrc(url), url).toBe(url);
    }
    for (const url of [
      'javascript:alert(1)',
      'data:text/html,<b>x</b>',
      'data:,hello',
      'file:///tmp/a.png',
      'mailto:a@b.c',
    ]) {
      expect(safeImageSrc(url), url).toBeUndefined();
    }
  });
});

describe('linkRel', () => {
  it('adds noopener noreferrer for any target that can open a new context', () => {
    for (const target of [
      '_blank',
      '_BLANK',
      ' _Blank ',
      ' _self',
      '_top ',
      'preview',
      '_unknown',
    ]) {
      expect(opensNewContext(target), target).toBe(true);
      expect(linkRel(target, undefined), target).toBe('noopener noreferrer');
    }
    expect(linkRel('Preview', 'external')).toBe('external noopener noreferrer');
  });

  it('leaves same-context targets alone', () => {
    for (const target of [undefined, null, '', '_self', '_PARENT', '_Top']) {
      expect(opensNewContext(target), String(target)).toBe(false);
      expect(linkRel(target, undefined), String(target)).toBeUndefined();
    }
    expect(linkRel('_self', 'nofollow')).toBe('nofollow');
  });
});

describe('components apply the URL allowlist', () => {
  it('drops unsafe hrefs and adds rel for mixed-case and named targets', async () => {
    const warn = vi.mocked(console.warn);
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <und-link id="l1" href="file:///etc/passwd">File</und-link>
        <und-link id="l2" href="/ok" target="_BLANK">Ok</und-link>
        <und-button id="b1" href="data:text/html,x" target="preview">Data</und-button>
        <und-card id="c1" href="https://example.com" target="win"
          ><span slot="heading">Card</span></und-card
        >
        <und-breadcrumb label="Path">
          <und-breadcrumb-item id="bc1" href="javascript:alert(1)">Bad</und-breadcrumb-item>
          <und-breadcrumb-item id="bc2" href="/home">Home</und-breadcrumb-item>
          <und-breadcrumb-item>Here</und-breadcrumb-item>
        </und-breadcrumb>
      </div>`,
    );
    const anchor = (id: string): HTMLAnchorElement | null =>
      wrapper.querySelector(`#${id}`)!.shadowRoot!.querySelector('a');
    expect(anchor('l1')!.hasAttribute('href')).toBe(false);
    expect(anchor('l2')!.getAttribute('rel')).toBe('noopener noreferrer');
    expect(anchor('b1')!.hasAttribute('href')).toBe(false);
    expect(anchor('c1')!.getAttribute('rel')).toBe('noopener noreferrer');
    expect(anchor('bc1')).toBeNull();
    expect(anchor('bc2')!.getAttribute('href')).toBe('/home');
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('unsafe href'));
    warn.mockClear();
  });

  it('pagination links only safe URLs from href-template', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <und-pagination id="ok" total="3" page="1" href-template="?page={page}"></und-pagination>
        <und-pagination
          id="bad"
          total="3"
          page="1"
          href-template="javascript:go({page})"
        ></und-pagination>
      </div>`,
    );
    const links = (id: string): HTMLAnchorElement[] => [
      ...wrapper.querySelector(`#${id}`)!.shadowRoot!.querySelectorAll('a'),
    ];
    expect(links('ok').some((a) => a.getAttribute('href') === '?page=2')).toBe(true);
    expect(links('bad').length).toBeGreaterThan(0);
    expect(links('bad').every((a) => !a.hasAttribute('href'))).toBe(true);
  });

  it('avatar loads only allowed image URLs and falls back to initials', async () => {
    const warn = vi.mocked(console.warn);
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <und-avatar id="a1" name="Asha Rao" src="javascript:alert(1)"></und-avatar>
        <und-avatar
          id="a2"
          name="Ravi Kumar"
          src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=="
        ></und-avatar>
      </div>`,
    );
    const root = (id: string): ShadowRoot => wrapper.querySelector(`#${id}`)!.shadowRoot!;
    expect(root('a1').querySelector('img')).toBeNull();
    expect(root('a1').querySelector('[part="initials"]')).not.toBeNull();
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('unsafe src'));
    expect(root('a2').querySelector('img')?.getAttribute('src')).toMatch(/^data:image\/gif/);
    warn.mockClear();
  });
});
