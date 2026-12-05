import { describe, expect, it } from 'vitest';
import { cleanHref, sanitizeHtml, textToFragment, toHtml, toMarkdown } from '../src/sanitize.js';

const clean = (html: string): string => toHtml(sanitizeHtml(html));
const md = (html: string): string => toMarkdown(sanitizeHtml(html));

describe('sanitizer', () => {
  it('drops scripts, handlers, styles and dangerous elements', () => {
    let fired = false;
    (globalThis as { __undPwned?: () => void }).__undPwned = () => (fired = true);
    const out = clean(
      `<p onclick="__undPwned()">Hi <img src=x onerror="__undPwned()"><script>__undPwned()</script>` +
        `<style>p{}</style><iframe src="https://evil.example"></iframe><b style="color:red">there</b></p>` +
        `<svg><a href="javascript:alert(1)">x</a></svg><math><mi>y</mi></math>`,
    );
    expect(out).toBe('<p>Hi <strong>there</strong></p>');
    expect(fired).toBe(false);
  });

  it('keeps only safe link URLs and adds rel', () => {
    expect(clean('<a href="https://example.com/a?b=1&c=2" target="_blank">ok</a>')).toBe(
      '<p><a href="https://example.com/a?b=1&amp;c=2" rel="noopener noreferrer nofollow">ok</a></p>',
    );
    expect(clean('<a href="javascript:alert(1)">bad</a>')).toBe('<p>bad</p>');
    expect(clean('<a href=" JaVaScRiPt:alert(1)">bad</a>')).toBe('<p>bad</p>');
    expect(clean('<a href="java\tscript:alert(1)">bad</a>')).toBe('<p>bad</p>');
    expect(clean('<a href="data:text/html,<script>alert(1)</script>">bad</a>')).toBe('<p>bad</p>');
    expect(cleanHref('www.example.com')).toBe('https://www.example.com');
    expect(cleanHref('vbscript:x')).toBeUndefined();
  });

  it('maps equivalent tags and unwraps unknown ones', () => {
    expect(clean('<h1>T</h1><h4>S</h4><i>a</i> <strike>b</strike> <span class="x">c</span>')).toBe(
      '<h2>T</h2><h3>S</h3><p><em>a</em> <s>b</s> c</p>',
    );
    expect(clean('<div>one</div><div><p>two</p></div>')).toBe('<p>one</p><p>two</p>');
    expect(clean('<ul>stray<li>a</li><ul><li>b</li></ul></ul>')).toBe(
      '<ul><li>stray</li><li>a<ul><li>b</li></ul></li></ul>',
    );
  });

  it('escapes text so markup in text stays text', () => {
    expect(clean('<p>&lt;img src=x onerror=alert(1)&gt; &amp; "q"</p>')).toBe(
      '<p>&lt;img src=x onerror=alert(1)&gt; &amp; &quot;q&quot;</p>',
    );
  });

  it('keeps code blocks as text', () => {
    expect(clean('<pre><code>a <b>b</b><br>c</code></pre>')).toBe('<pre>a b\nc</pre>');
  });

  it('turns plain text into paragraphs and line breaks', () => {
    expect(toHtml(textToFragment('one\ntwo\n\nthree <b>'))).toBe(
      '<p>one<br>two</p><p>three &lt;b&gt;</p>',
    );
  });
});

describe('markdown', () => {
  it('serializes blocks and inline marks', () => {
    expect(
      md(
        '<h2>Title</h2><p><strong>b</strong> <em>i</em> <s>s</s> <code>c</code> ' +
          '<a href="https://example.com">l</a></p><blockquote><p>q</p></blockquote>' +
          '<ul><li>a</li><li>b<ol><li>c</li></ol></li></ul><pre>x = 1</pre>',
      ),
    ).toBe(
      '## Title\n\n**b** _i_ ~~s~~ `c` [l](https://example.com)\n\n> q\n\n- a\n- b\n  1. c\n\n```\nx = 1\n```',
    );
  });

  it('escapes Markdown syntax in text', () => {
    expect(md('<p># not *a* heading [x](y)</p>')).toBe('\\# not \\*a\\* heading \\[x\\](y)');
  });
});
