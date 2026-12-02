// dist/robots.txt. The same AI bot policy as urnextdoor.com and tools.urnextdoor.com:
// a default group, then search engines, answer / live-citation engines and training /
// bulk crawlers, each named explicitly (RFC 9309: a bot obeys only its most specific
// group, so every group repeats the rules). Everything public is allowed; only the
// playground's sandboxed preview frame is kept out (an empty shell without its parent
// page). Keep the bot lists in step with the other UND sites.

const SEARCH_BOTS = ['Googlebot', 'Bingbot', 'Applebot', 'DuckDuckBot', 'YandexBot'];
const ANSWER_BOTS = [
  'OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'Perplexity-User',
  'Claude-SearchBot', 'Claude-User', 'Claude-Web', 'DuckAssistBot', 'MistralAI-User',
];
const TRAINING_BOTS = [
  'GPTBot', 'ClaudeBot', 'anthropic-ai', 'Google-Extended', 'Applebot-Extended',
  'CCBot', 'Bytespider', 'Amazonbot', 'cohere-ai', 'Meta-ExternalAgent', 'DiffBot',
];

const RULES = 'Allow: /\nDisallow: /playground/frame\n';

export default async function robots(ctx) {
  const base = ctx.site.baseUrl;
  const group = (bots) => bots.map((b) => `User-agent: ${b}`).join('\n') + '\n' + RULES;
  const body =
    `# robots.txt - ${ctx.site.brand} (${base})\n` +
    '# Public documentation: crawl, index, cite and learn from it. The Markdown twins\n' +
    `# (<page>.md) and ${base}/llms.txt are the easiest form for AI agents.\n\n` +
    'User-agent: *\n' + RULES + '\n' +
    '# Search engines.\n' + group(SEARCH_BOTS) + '\n' +
    '# Answer engines (live citation): welcome to surface and cite these pages.\n' + group(ANSWER_BOTS) + '\n' +
    '# Training / bulk crawlers: welcome on every public page.\n' + group(TRAINING_BOTS) + '\n' +
    `Sitemap: ${base}/sitemap.xml\n`;
  ctx.write('robots.txt', body);
}
