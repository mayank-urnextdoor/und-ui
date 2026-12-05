// /community: where to ask, report, contribute and follow along. Facts only, no invented numbers.
import { html } from '../lib/html.mjs';
import { icons } from '../views/partials/icons.mjs';

export async function pages(ctx) {
  const repo = ctx.site.repoUrl;
  const cards = [
    { h: 'Ask a question', p: 'Not sure how to do something? Open a discussion on GitHub. Questions help us find gaps in the docs.', a: `${repo}/discussions`, l: 'GitHub Discussions' },
    { h: 'Report a bug', p: 'Something broken? Open an issue with the element, the browser and a short example. The playground share link is a good way to show it.', a: `${repo}/issues/new/choose`, l: 'Open an issue' },
    { h: 'Report a security problem', p: 'Please do not open a public issue for security problems. Follow the private reporting steps in the security policy.', a: `${repo}/blob/main/SECURITY.md`, l: 'Security policy' },
    { h: 'Contribute code or docs', p: 'Every element has a written spec, tests and an accessibility check. The contributing guide explains the setup, the checks and how pull requests are reviewed.', a: `${repo}/blob/main/CONTRIBUTING.md`, l: 'Contributing guide' },
    { h: 'Build with an AI agent', p: 'UND UI ships an AGENTS.md, a Claude Code plugin with skills, llms.txt and a CLI with JSON output, so coding agents can use the library correctly.', a: '/docs/ai-agents', l: 'UND UI for AI agents' },
    { h: 'Follow releases', p: 'Watch the repository for releases, or read the changelog and the blog for what changed and why.', a: '/changelog', l: 'Changelog' },
  ];
  const body = html`<article class="community">
  <header class="page-hero">
    <h1>Community</h1>
    <p class="page-hero__lead">UND UI is open source under the ${ctx.site.license} licence and built in public on GitHub. Here is how to get help, report problems and take part.</p>
    <div class="page-hero__actions">
      <a class="btn btn--ink" href="${repo}" rel="noopener">${icons.github}<span>UND UI on GitHub</span></a>
      <a class="btn btn--quiet" href="/docs/contributing">How to contribute</a>
    </div>
  </header>
  <ul class="community-grid">${cards.map((c) => html`<li class="community-card card-surface">
    <h2>${c.h}</h2>
    <p>${c.p}</p>
    <a href="${c.a}"${c.a.startsWith('http') ? html` rel="noopener"` : ''}>${c.l}</a>
  </li>`)}</ul>
  <section class="community-coc card-surface" aria-labelledby="conduct">
    <h2 id="conduct">Code of conduct</h2>
    <p>Everyone who takes part agrees to the <a href="${repo}/blob/main/CODE_OF_CONDUCT.md" rel="noopener">code of conduct</a>: be kind, be patient with newcomers, and keep discussion about the work.</p>
  </section>
</article>`;
  return [{
    path: '/community',
    file: 'community.html',
    title: 'Community',
    description: 'Get help with UND UI, report bugs and security problems, contribute code or docs, and follow releases. Open source and built in public.',
    section: 'community',
    updated: ctx.und.syncedAt,
    breadcrumbs: [{ name: 'Community', path: '/community' }],
    sidebar: null,
    body,
    markdown: `# Community\n\nUND UI is open source (${ctx.site.license}) and built in public: ${repo}\n\n${cards.map((c) => `## ${c.h}\n\n${c.p} ${c.a.startsWith('http') ? c.a : ctx.site.baseUrl + c.a}`).join('\n\n')}\n`,
    und: { autoload: false },
  }];
}
