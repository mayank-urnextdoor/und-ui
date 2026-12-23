import { ariaSnapshot, cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { commands, server } from 'vitest/browser';
import '../src/markdown.js';
import { registerIcons } from '../src/icon.js';
import { markdownStyles } from '../src/components/markdown/markdown.styles.js';
import { parseInline, parseMarkdown } from '../src/components/markdown/parser.js';
import type { UndMarkdown } from '../src/markdown.js';

afterEach(async () => {
  cleanupFixtures();
  await commands.undEmulateMedia({ reducedMotion: null, forcedColors: null });
});

async function mount(value: string, attrs: Partial<UndMarkdown> = {}): Promise<UndMarkdown> {
  const el = await fixture<UndMarkdown>(html`<und-markdown></und-markdown>`);
  Object.assign(el, attrs);
  el.value = value;
  await el.updateComplete;
  return el;
}

const content = (el: UndMarkdown): HTMLElement => el.shadowRoot!.querySelector('.content')!;

const ALLOWED_TAGS = new Set([
  'P',
  'H1',
  'H2',
  'H3',
  'H4',
  'H5',
  'H6',
  'UL',
  'OL',
  'LI',
  'A',
  'EM',
  'STRONG',
  'S',
  'CODE',
  'PRE',
  'UND-CODE-BLOCK',
  'UND-CITATION',
  'UND-ICON',
  'BLOCKQUOTE',
  'TABLE',
  'THEAD',
  'TBODY',
  'TR',
  'TH',
  'TD',
  'HR',
  'BR',
  'DIV',
  'SPAN',
]);

/** Fails when the rendered tree holds anything outside the safe subset. */
function expectSafeTree(root: HTMLElement): void {
  for (const node of root.querySelectorAll('*')) {
    expect(ALLOWED_TAGS.has(node.tagName), `tag ${node.tagName}`).toBe(true);
    for (const attr of node.attributes) {
      expect(attr.name.startsWith('on'), `attribute ${attr.name}`).toBe(false);
      expect(attr.name, 'no inline style attribute strings').not.toBe('srcdoc');
    }
    if (node instanceof HTMLAnchorElement) {
      const href = node.getAttribute('href') ?? '';
      expect(href).not.toMatch(/^\s*(javascript|vbscript|data):/i);
      expect(node.getAttribute('rel')).toContain('nofollow');
      if (node.target === '_blank') {
        expect(node.getAttribute('rel')).toContain('noopener');
        expect(node.getAttribute('rel')).toContain('noreferrer');
      }
    }
  }
}

describe('markdown parser', () => {
  it('parses headings, paragraphs and thematic breaks', () => {
    const blocks = parseMarkdown('# One\n\nText line\ncontinues\n\n---\n\n###### Six ##');
    expect(blocks.map((b) => b.type)).toEqual(['heading', 'paragraph', 'hr', 'heading']);
    expect(blocks[0]).toMatchObject({ level: 1 });
    expect(blocks[3]).toMatchObject({ level: 6, children: [{ type: 'text', value: 'Six' }] });
    expect(blocks[1]).toMatchObject({ children: [{ type: 'text', value: 'Text line continues' }] });
  });

  it('parses emphasis, strong, strikethrough and inline code', () => {
    const nodes = parseInline('a *b* **c** ~~d~~ `e*f*` _g_ snake_case_word');
    expect(nodes.map((n) => n.type)).toEqual([
      'text',
      'em',
      'text',
      'strong',
      'text',
      'del',
      'text',
      'code',
      'text',
      'em',
      'text',
    ]);
    expect(nodes.at(-1)).toMatchObject({ value: ' snake_case_word' });
  });

  it('keeps unmatched markers literal', () => {
    expect(parseInline('2 * 3 and **open')).toEqual([{ type: 'text', value: '2 * 3 and **open' }]);
    expect(parseInline('[not a link] (x)')).toEqual([{ type: 'text', value: '[not a link] (x)' }]);
  });

  it('parses fenced code, including an unterminated fence (streaming)', () => {
    expect(parseMarkdown('```ts\nlet a = 1;\n```')[0]).toEqual({
      type: 'code',
      language: 'ts',
      value: 'let a = 1;',
    });
    expect(parseMarkdown('~~~\nline 1\nline 2')[0]).toMatchObject({ value: 'line 1\nline 2' });
    // An unsafe info string is dropped, not kept as a class or attribute.
    expect(parseMarkdown('```x" onload="alert(1)\ncode\n```')[0]).toMatchObject({ language: '' });
  });

  it('parses nested lists, ordered lists with a start and block quotes', () => {
    const [list, ordered, quote] = parseMarkdown(
      '- a\n  - nested\n- b\n\n3. three\n4. four\n\n> quoted\n> text',
    );
    expect(list).toMatchObject({ type: 'list', ordered: false });
    expect((list as { items: unknown[] }).items).toHaveLength(2);
    expect(ordered).toMatchObject({ type: 'list', ordered: true, start: 3 });
    expect(quote).toMatchObject({ type: 'quote' });
  });

  it('parses pipe tables with alignment', () => {
    const [table] = parseMarkdown('| Name | Qty |\n| :-- | --: |\n| Chai | 2 |\n| Dosa | 3 |');
    expect(table).toMatchObject({ type: 'table', align: ['left', 'right'] });
    expect((table as { rows: unknown[] }).rows).toHaveLength(2);
  });

  it('treats raw HTML as text', () => {
    const [block] = parseMarkdown('<b>bold</b> <script>alert(1)</script>');
    expect(block).toMatchObject({
      type: 'paragraph',
      children: [{ type: 'text', value: '<b>bold</b> <script>alert(1)</script>' }],
    });
  });
});

describe('und-markdown rendering', () => {
  it('renders a document to semantic DOM with no axe violations', async () => {
    const el = await mount(
      [
        '# Title',
        '',
        'Paragraph with **strong**, *em*, `code` and a [link](https://example.com/a?b=1 "Example").',
        '',
        '- one',
        '- two',
        '',
        '1. first',
        '2. second',
        '',
        '> A quote',
        '',
        '```js',
        'const a = 1;',
        '```',
        '',
        '| A | B |',
        '| - | - |',
        '| 1 | 2 |',
      ].join('\n'),
    );
    const root = content(el);
    // `#` renders as h3 by default so it does not compete with the page h1.
    expect(root.querySelector('h3')?.textContent).toBe('Title');
    expect(root.querySelectorAll('ul > li')).toHaveLength(2);
    expect(root.querySelectorAll('ol > li')).toHaveLength(2);
    expect(root.querySelector('blockquote')?.textContent).toContain('A quote');
    expect(root.querySelector('und-code-block')?.getAttribute('code')).toBe('const a = 1;');
    expect(root.querySelector('und-code-block')?.getAttribute('language')).toBe('js');
    expect(root.querySelectorAll('table th')).toHaveLength(2);
    const link = root.querySelector('a')!;
    expect(link.getAttribute('href')).toBe('https://example.com/a?b=1');
    expect(link.title).toBe('Example');
    expect(link.getAttribute('rel')).toBe('nofollow ugc noopener noreferrer');
    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.getAttribute('referrerpolicy')).toBe('no-referrer');
    expectSafeTree(root);
    await expectNoAxeViolations(el);
    const snapshot = await ariaSnapshot(el);
    expect(snapshot).toContain('heading "Title"');
    expect(snapshot).toContain('link "link"');
  });

  it('honours link-target and heading-offset', async () => {
    const el = await mount('# H\n\n[x](/local)', { linkTarget: '_self', headingOffset: 0 });
    expect(content(el).querySelector('h1')).not.toBeNull();
    const link = content(el).querySelector('a')!;
    expect(link.getAttribute('target')).toBe('_self');
    // No new browsing context, so no noopener is forced; hardening stays.
    expect(link.getAttribute('rel')).toBe('nofollow ugc');
    el.headingOffset = 9;
    await el.updateComplete;
    expect(content(el).querySelector('h6')).not.toBeNull();
  });

  it('turns javascript: links into plain text', async () => {
    const el = await mount(
      [
        '[a](javascript:alert(1))',
        '[b](JaVaScRiPt:alert(1))',
        '[c](java\tscript:alert(1))',
        '[d]( javascript:alert(1))',
        '[e](vbscript:msgbox(1))',
        '[f](data:text/html,<script>alert(1)</script>)',
        '![g](javascript:alert(1))',
        '[h](&#106;avascript:alert(1))',
      ].join('\n\n'),
    );
    expect(content(el).querySelectorAll('a')).toHaveLength(1); // only the entity one, kept as a relative URL
    const only = content(el).querySelector('a')!;
    // A relative URL that starts with an entity-looking string is not a scheme.
    expect(only.getAttribute('href')).toBe('&#106;avascript:alert(1)');
    expect(content(el).textContent).toContain('a');
    expectSafeTree(content(el));
  });

  it('renders HTML tags and attribute injection as text', async () => {
    const payloads = [
      '<script>alert(1)</script>',
      '<img src=x onerror=alert(1)>',
      '<svg onload=alert(1)>',
      '<iframe src="javascript:alert(1)"></iframe>',
      '<a href="javascript:alert(1)">x</a>',
      '"><script>alert(1)</script>',
      '[x](https://e.com" onmouseover="alert(1))',
      '[x](https://e.com "t\\" onclick=alert(1) x=\\"")',
      '[x](<https://e.com> "t")',
      '<style>*{display:none}</style>',
      '&lt;b&gt; &amp;',
    ];
    const el = await mount(payloads.join('\n\n'));
    const root = content(el);
    expectSafeTree(root);
    expect(root.querySelector('script, img, svg, iframe, style')).toBeNull();
    expect(root.textContent).toContain('<script>alert(1)</script>');
    expect(root.textContent).toContain('<img src=x onerror=alert(1)>');
    // Entities are not decoded into markup.
    expect(root.textContent).toContain('&lt;b&gt; &amp;');
    for (const a of root.querySelectorAll('a')) {
      expect([...a.attributes].map((attr) => attr.name).sort()).toEqual(
        ['class', 'href', 'referrerpolicy', 'rel', 'target', 'title']
          .filter((name) => a.hasAttribute(name))
          .sort(),
      );
    }
  });

  it('survives fuzzed combinations of Markdown and HTML fragments', async () => {
    const fragments = [
      '<',
      '>',
      '"',
      "'",
      '`',
      '```',
      '~~~',
      '*',
      '**',
      '_',
      '~~',
      '[',
      ']',
      '(',
      ')',
      '![',
      '](',
      'javascript:',
      'alert(1)',
      ' onerror=',
      '<img src=x>',
      '<script>',
      '</script>',
      '\n',
      '\n\n',
      '> ',
      '- ',
      '1. ',
      '| a | b |\n| - | - |\n',
      '# ',
      '\\',
      '&amp;',
      'http://e.com',
      ' ',
      '\t',
      'Namaste नमस्ते',
      '‮',
      '\u0000',
    ];
    // A small seeded generator keeps failures reproducible.
    let seed = 20261202;
    const random = (): number => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };
    const el = await mount('');
    for (let round = 0; round < 60; round += 1) {
      let source = '';
      const length = 5 + Math.floor(random() * 40);
      for (let i = 0; i < length; i += 1) {
        source += fragments[Math.floor(random() * fragments.length)];
      }
      el.value = source;
      await el.updateComplete;
      expectSafeTree(content(el));
      expect(
        content(el).querySelector('script, img, svg, iframe, style, object, embed'),
      ).toBeNull();
    }
  });

  it('stays fast on pathological input', async () => {
    const inputs = [
      '[a]('.repeat(24_000),
      '*a '.repeat(30_000),
      '_a '.repeat(30_000),
      '`'.repeat(50_000),
      '['.repeat(50_000),
      '> '.repeat(5_000) + 'x',
      '- '.repeat(5_000) + 'x',
      '# ' + ' '.repeat(90_000) + 'x',
      'a' + ' '.repeat(90_000) + '\nb',
      '|a'.repeat(20_000) + '\n' + '|-'.repeat(20_000),
    ];
    for (const input of inputs) {
      const start = performance.now();
      parseMarkdown(input.slice(0, 100_000));
      expect(performance.now() - start, input.slice(0, 12)).toBeLessThan(1500);
    }
  });

  it('cuts input at max-length', async () => {
    const el = await mount('x'.repeat(50), { maxLength: 10 });
    expect(content(el).textContent).toBe('x'.repeat(10));
  });

  it('keeps Devanagari text and mixed direction intact', async () => {
    const el = await mount('## नमस्ते **दुनिया**\n\n`कोड` और English');
    expect(content(el).querySelector('h4')?.textContent).toBe('नमस्ते दुनिया');
    expect(content(el).querySelector('code')?.textContent).toBe('कोड');
    expect(content(el).querySelector('strong')?.textContent).toBe('दुनिया');
  });

  it('renders RTL content with logical styles', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl">
        <und-markdown
          value="> مرحبا

- واحد"
        ></und-markdown>
      </div>`,
    );
    const el = wrapper.querySelector<UndMarkdown>('und-markdown')!;
    await el.updateComplete;
    const quote = content(el).querySelector('blockquote')!;
    expect(getComputedStyle(quote).borderRightWidth).not.toBe('0px');
    expect(getComputedStyle(quote).borderLeftWidth).toBe('0px');
  });

  it('streams: appendText batches renders and shows a cursor', async () => {
    const el = await mount('', { streaming: true });
    const tokens = ['Hel', 'lo ', '**wor', 'ld**', '\n\n```js\nlet'];
    for (const token of tokens) el.appendText(token);
    await el.updateComplete;
    await vi.waitFor(() => expect(content(el).textContent).toContain('Hello'));
    await vi.waitFor(() => expect(content(el).querySelector('strong')?.textContent).toBe('world'));
    expect(content(el).querySelector('.und-markdown__cursor')).not.toBeNull();
    expect(content(el).querySelector('.und-markdown__cursor')?.getAttribute('aria-hidden')).toBe(
      'true',
    );
    // The unterminated fence renders as a code block while streaming.
    expect(content(el).querySelector('und-code-block')?.getAttribute('code')).toBe('let');
    el.streaming = false;
    await el.updateComplete;
    expect(content(el).querySelector('.und-markdown__cursor')).toBeNull();
  });

  it('ships reduced-motion and forced-colors rules for the cursor', () => {
    expect(markdownStyles.cssText).toContain('@media (prefers-reduced-motion: reduce)');
    expect(markdownStyles.cssText).toContain('@media (forced-colors: active)');
  });

  // WebKit does not re-evaluate @media in constructable sheets after an emulated media change.
  it.runIf(server.browser !== 'webkit')(
    'stops the cursor animation under reduced motion',
    async () => {
      await commands.undEmulateMedia({ reducedMotion: 'reduce' });
      const el = await mount('typing', { streaming: true });
      await vi.waitFor(() =>
        expect(content(el).querySelector('.und-markdown__cursor')).not.toBeNull(),
      );
      const cursor = content(el).querySelector('.und-markdown__cursor')!;
      await vi.waitFor(() => expect(getComputedStyle(cursor).animationName).toBe('none'));
    },
  );

  it('uses system colours in forced-colors mode', async () => {
    await commands.undEmulateMedia({ forcedColors: 'active' });
    const el = await mount('[x](https://example.com)');
    const link = content(el).querySelector('a')!;
    const probe = document.createElement('span');
    probe.style.color = 'LinkText';
    document.body.append(probe);
    const expected = getComputedStyle(probe).color;
    probe.remove();
    expect(getComputedStyle(link).color).toBe(expected);
  });

  it('sizes headings by Markdown level, not by the rendered tag', async () => {
    const el = await mount('# One\n\n## Two\n\n### Three\n\n#### Four\n\n##### Five\n\nBody', {
      headingOffset: 2,
    });
    const headings = [...content(el).querySelectorAll<HTMLElement>('.und-markdown__heading')];
    expect(headings.map((h) => h.tagName)).toEqual(['H3', 'H4', 'H5', 'H6', 'H6']);
    expect(headings.map((h) => h.dataset['level'])).toEqual(['1', '2', '3', '4', '5']);
    const sizes = headings.map((h) => parseFloat(getComputedStyle(h).fontSize));
    expect(sizes[0]).toBe(24);
    expect(sizes[1]).toBe(20);
    expect(sizes[2]).toBe(17);
    expect(sizes[3]).toBe(14);
    expect(sizes[4]).toBeLessThan(14);
    const body = content(el).querySelector('p')!;
    expect(getComputedStyle(body).fontSize).toBe('14px');
    expect(Math.round(parseFloat(getComputedStyle(body).lineHeight))).toBe(20);
  });

  it('tightens block spacing with density="compact"', async () => {
    const el = await mount('Para one\n\nPara two\n\n## Title\n\nText');
    expect(el.getAttribute('density')).toBe('default');
    const second = (): HTMLElement => content(el).querySelectorAll<HTMLElement>('p')[1]!;
    expect(getComputedStyle(second()).marginBlockStart).toBe('12px');
    expect(getComputedStyle(content(el).querySelector('h4')!).marginBlockStart).toBe('24px');
    el.density = 'compact';
    await el.updateComplete;
    expect(el.getAttribute('density')).toBe('compact');
    expect(getComputedStyle(second()).marginBlockStart).toBe('4px');
    expect(getComputedStyle(content(el).querySelector('h4')!).marginBlockStart).toBe('16px');
  });

  it('renders fenced code as a code block with the fence language and a copy button', async () => {
    const el = await mount('```ts\nlet x = 1;\n```\n\n```\nplain\n```');
    const [withLanguage, plain] = content(el).querySelectorAll('und-code-block');
    expect(withLanguage!.getAttribute('language')).toBe('ts');
    expect(withLanguage!.getAttribute('code')).toBe('let x = 1;');
    expect(withLanguage!.hasAttribute('copyable')).toBe(true);
    expect(plain!.hasAttribute('language')).toBe(false);
  });

  it('keeps long code and tables scrollable at 320px', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="inline-size:320px"><und-markdown></und-markdown></div>`,
    );
    const el = wrapper.querySelector<UndMarkdown>('und-markdown')!;
    el.value = `\`\`\`\n${'x'.repeat(200)}\n\`\`\`\n\n| ${'h'.repeat(60)} | b |\n| - | - |\n| ${'c'.repeat(60)} | d |`;
    await el.updateComplete;
    expect(wrapper.scrollWidth).toBeLessThanOrEqual(wrapper.clientWidth);
    expect(content(el).querySelector('und-code-block')!.scrollWidth).toBeLessThanOrEqual(
      wrapper.clientWidth,
    );
    await expectNoAxeViolations(el);
  });

  it('turns [key] markers into source pills and leaves unknown keys as text', async () => {
    const el = await mount('Tokyo is large[abc1], see [nope].');
    el.sources = {
      abc1: { title: 'Tokyo - Wikipedia', url: 'https://en.wikipedia.org/wiki/Tokyo' },
    };
    await el.updateComplete;
    await vi.waitFor(() => expect(content(el).querySelectorAll('und-citation')).toHaveLength(1));
    const pill = content(el).querySelector('und-citation')!;
    expect(pill.getAttribute('href')).toBe('https://en.wikipedia.org/wiki/Tokyo');
    expect(pill.getAttribute('source-title')).toBe('Tokyo - Wikipedia');
    expect(content(el).textContent).toContain('[nope]');
  });

  it('sizes headings by the rendered tag with heading-scale="tag"; spacing keeps the Markdown level', async () => {
    const el = await mount('## Two\n\nText\n\n### Three\n\nText', {
      headingOffset: 2,
      headingScale: 'tag',
      density: 'compact',
    });
    expect(el.getAttribute('heading-scale')).toBe('tag');
    const [two, three] = content(el).querySelectorAll<HTMLElement>('.und-markdown__heading');
    expect(two!.tagName).toBe('H4');
    expect(two!.dataset['level']).toBe('4');
    expect(two!.dataset['depth']).toBe('2');
    expect(getComputedStyle(two!).fontSize).toBe('14px');
    expect(getComputedStyle(three!).fontSize).toBe('12px');
    expect(Math.round(parseFloat(getComputedStyle(three!).lineHeight))).toBe(20);
    // `###` is a section heading: the major spacing (16px above in compact).
    expect(getComputedStyle(three!).marginBlockStart).toBe('16px');
  });

  it('draws list bullets as a dot, then a ring, then a square', async () => {
    const el = await mount('- one\n  - two\n    - three');
    const items = [...content(el).querySelectorAll('li')];
    expect(getComputedStyle(items[0]!).listStyleType).toBe('none');
    const dot = getComputedStyle(items[0]!, '::before');
    expect(dot.inlineSize).toBe('6px');
    expect(dot.borderRadius).toBe('50%');
    expect(getComputedStyle(items[1]!, '::before').backgroundColor).toBe('rgba(0, 0, 0, 0)');
    expect(getComputedStyle(items[2]!, '::before').borderRadius).toBe('0px');
  });

  it('gives table columns a readable ch floor', async () => {
    const el = await mount(
      '| Feature | Svelte |\n| - | -: |\n| Learning curve with long text | No |',
    );
    const [first, second] = content(el).querySelectorAll<HTMLElement>('th');
    expect(first!.style.minInlineSize).toBe('15ch');
    expect(second!.style.minInlineSize).toBe('6ch');
    expect(getComputedStyle(second!).boxSizing).toBe('content-box');
  });

  it('shows a registered icon in a source pill from iconName', async () => {
    registerIcons({ book: 'M4 4h12v16H4z' });
    const el = await mount('Tokyo[abc1]');
    el.sources = {
      abc1: {
        title: 'Tokyo - Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Tokyo',
        iconName: 'book',
      },
    };
    await el.updateComplete;
    const icon = content(el).querySelector('und-citation > und-icon')!;
    expect(icon.getAttribute('slot')).toBe('icon');
    expect(icon.getAttribute('name')).toBe('book');
    expectSafeTree(content(el));
  });
});
