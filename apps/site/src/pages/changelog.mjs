// /changelog: rendered from .cache/und-ui/CHANGELOG.md (the @und-ui/core release notes).
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { html, raw } from '../lib/html.mjs';
import { renderMarkdown } from '../lib/markdown.mjs';

const RELEASES = 'https://github.com/mayank-urnextdoor/und-ui/releases';

export async function pages(ctx) {
  const source = readFileSync(join(ctx.root, '.cache/und-ui/CHANGELOG.md'), 'utf8').replace(/\r\n/g, '\n');
  // The file starts with "# @und-ui/core". The page has its own h1, so drop that line.
  const entries = source.replace(/^# .*\n+/, '');
  const { html: rendered, toc } = renderMarkdown(entries, { ctx });
  const versions = toc.filter((t) => t.level === 2);
  const latest = versions[0]?.text ?? ctx.und.version;

  const body = html`<article class="doc-article changelog">
  <header>
    <h1>Changelog</h1>
    <p class="lead">What changed in each UND UI release, newest first. The latest is ${latest}. These are the notes for <code>@und-ui/core</code>; the other packages are versioned with it. Release downloads and tags are on <a href="${RELEASES}" rel="noopener">GitHub releases</a>.</p>
    <nav aria-label="Versions"><ul>${versions.map((v) => html`<li><a href="#${v.id}">${v.text}</a></li>`)}</ul></nav>
  </header>
  ${raw(rendered.toString())}
  <p>Older and per-package notes: <a href="${RELEASES}" rel="noopener">all releases on GitHub</a>.</p>
</article>`;

  return [
    {
      path: '/changelog',
      file: 'changelog.html',
      title: 'Changelog',
      description: `Release notes for UND UI, newest first. Latest is ${latest}: new components, fixes and breaking changes for every version.`,
      section: 'changelog',
      updated: ctx.und.syncedAt,
      breadcrumbs: [{ name: 'Changelog', path: '/changelog' }],
      sidebar: null,
      toc: versions,
      body,
      markdown: `# Changelog\n\nRelease notes for UND UI (@und-ui/core), newest first. All releases: ${RELEASES}\n\n${entries}`,
      und: { autoload: false },
    },
  ];
}
