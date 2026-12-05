// Markdown -> safe HTML for the docs and the changelog.
//
//   const { html, toc, title } = renderMarkdown(md, { ctx });
//
// - heading ids (unique slugs) and a TOC of the h2/h3 headings
// - code fences go through codeBlock() from src/views/partials/code.mjs
// - GitHub alerts (> [!NOTE]) become callouts
// - tables are wrapped so they scroll sideways without moving the page
// - raw HTML in the markdown is escaped, never passed through
// - links: external ones get rel="noopener", repo-relative ones are rewritten
//   to site URLs or absolute GitHub URLs, unsafe schemes are dropped

import { Marked, Renderer } from 'marked';
import { escape, SafeHtml } from './html.mjs';
import { codeBlock as sharedCodeBlock } from '../views/partials/code.mjs';

const REPO_BLOB = 'https://github.com/mayank-urnextdoor/und-ui/blob/main/';

// Code fences render through the shared code block partial (escapes, then highlights).
const codeBlock = (code, lang) => String(sharedCodeBlock(code, lang));

// Docs written in the und-ui repo link to repo files. Map the ones that have a page here.
export const DOC_LINKS = {
  'docs/install.md': '/docs/installation',
  'install.md': '/docs/installation',
  'docs/install-native.md': '/docs/native',
  'install-native.md': '/docs/native',
  'docs/theming.md': '/docs/theming',
  'theming.md': '/docs/theming',
  'docs/accessibility.md': '/docs/accessibility',
  'accessibility.md': '/docs/accessibility',
  'docs/performance.md': '/docs/performance',
  'performance.md': '/docs/performance',
  'docs/no-js.md': '/docs/css-only',
  'no-js.md': '/docs/css-only',
  'docs/patterns/form-validation.md': '/docs/forms-and-validation',
  'patterns/form-validation.md': '/docs/forms-and-validation',
  'docs/patterns/icons.md': '/docs/icons',
  'patterns/icons.md': '/docs/icons',
  'CONTRIBUTING.md': '/docs/contributing',
  'docs/cli.md': '/docs/cli',
  'cli.md': '/docs/cli',
};

export function rewriteHref(href) {
  const h = String(href ?? '').trim();
  if (!h) return '#';
  if (/^(javascript|data|vbscript|file):/i.test(h)) return '#';
  if (/^(https?:|mailto:|tel:)/i.test(h)) return h;
  if (h.startsWith('#') || h.startsWith('/')) return h;
  // Repo-relative: strip ./ and ../ prefixes, split off a fragment.
  const [pathPart, frag] = h.split('#');
  const clean = pathPart.replace(/^(\.\.?\/)+/, '');
  const hash = frag ? `#${frag}` : '';
  if (DOC_LINKS[clean]) return DOC_LINKS[clean] + hash;
  if (/^(docs|specs|packages|native|tools|tests|apps|plugins)\//.test(clean) || /^[A-Z][A-Z_]*\.md$/.test(clean) || clean === 'LICENSE') {
    return REPO_BLOB + clean + hash;
  }
  if (clean.startsWith('adr/')) return REPO_BLOB + 'docs/' + clean + hash;
  return h;
}

const ALERTS = {
  NOTE: 'Note',
  TIP: 'Tip',
  IMPORTANT: 'Important',
  WARNING: 'Warning',
  CAUTION: 'Caution',
};

function plain(text) {
  return String(text)
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[`*_~]/g, '')
    .replace(/&[a-z]+;/g, ' ')
    .trim();
}

export function slugify(text) {
  const s = plain(text)
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
  return s || 'section';
}

export function renderMarkdown(md, { ctx } = {}) {
  void ctx;
  const toc = [];
  const used = new Map();
  let title = '';
  const base = new Renderer();

  const uniqueId = (text) => {
    const slug = slugify(text);
    const n = used.get(slug) ?? 0;
    used.set(slug, n + 1);
    return n === 0 ? slug : `${slug}-${n}`;
  };

  const marked = new Marked({
    gfm: true,
    breaks: false,
    walkTokens(token) {
      if (token.type !== 'blockquote') return;
      const first = token.tokens?.[0];
      if (first?.type !== 'paragraph') return;
      const m = /^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\][ \t]*\n?/i.exec(first.text);
      if (!m) return;
      token.alert = m[1].toUpperCase();
      first.text = first.text.slice(m[0].length);
      const inline = first.tokens?.[0];
      if (inline?.type === 'text') {
        inline.text = inline.text.replace(/^\[!\w+\][ \t]*\n?/, '');
        inline.raw = inline.text;
      }
      if (first.tokens?.length === 1 && !inline?.text) token.tokens.shift();
    },
    renderer: {
      heading({ tokens, depth, text }) {
        const inner = this.parser.parseInline(tokens);
        const id = uniqueId(text);
        const label = plain(text);
        if (depth === 1 && !title) title = label;
        if (depth === 2 || depth === 3) toc.push({ id, text: label, level: depth });
        if (depth === 1) return `<h1 id="${id}">${inner}</h1>\n`;
        return (
          `<h${depth} id="${id}">${inner}` +
          `<a class="anchor" href="#${id}" aria-label="Link to ${escape(label)}">#</a></h${depth}>\n`
        );
      },
      code({ text, lang }) {
        const l = (lang || '').trim().split(/\s+/)[0].toLowerCase() || 'text';
        return codeBlock(text, l) + '\n';
      },
      html({ text }) {
        return escape(text);
      },
      blockquote(token) {
        const inner = this.parser.parse(token.tokens);
        if (token.alert) {
          const kind = token.alert.toLowerCase();
          return (
            `<div class="callout callout--${kind}" role="note">` +
            `<p class="callout__title">${ALERTS[token.alert]}</p>${inner}</div>\n`
          );
        }
        return `<blockquote>${inner}</blockquote>\n`;
      },
      table(token) {
        return (
          `<div class="table-wrap" role="region" aria-label="Table, scrolls sideways" tabindex="0">` +
          base.table.call(this, token) +
          `</div>\n`
        );
      },
      link({ href, title: t, tokens }) {
        const url = rewriteHref(href);
        const text = this.parser.parseInline(tokens);
        const external = /^https?:/i.test(url);
        const titleAttr = t ? ` title="${escape(t)}"` : '';
        const rel = external ? ' rel="noopener"' : '';
        return `<a href="${escape(url)}"${titleAttr}${rel}>${text}</a>`;
      },
      image({ href, title: t, text }) {
        const url = rewriteHref(href);
        const titleAttr = t ? ` title="${escape(t)}"` : '';
        return `<img src="${escape(url)}" alt="${escape(text)}"${titleAttr} loading="lazy" decoding="async">`;
      },
    },
  });

  const out = marked.parse(String(md ?? ''), { async: false });
  return { html: new SafeHtml(out), toc, title };
}
