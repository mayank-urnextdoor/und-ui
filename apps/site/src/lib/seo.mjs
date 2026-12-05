// SEO / GEO / AEO head meta and JSON-LD for ui.urnextdoor.com.
//
//   import { headMeta, pageJsonLd, ogImagePath, canonicalUrl, isIndexable, mdTwinPath } from '../lib/seo.mjs';
//
//   headMeta(ctx, page)   -> SafeHtml: <title>, description, canonical, robots, markdown alternate,
//                            Open Graph, Twitter, theme-color, icons, manifest, author.
//   pageJsonLd(ctx, page) -> object[]: JSON-LD nodes (stable @ids). The layout wraps them:
//                            jsonScript({ '@context': 'https://schema.org', '@graph': pageJsonLd(ctx, page) })
//
// OG image path rule (the 60-og-images hook generates exactly these files):
//   page.og.image if set, else
//   '/'                -> /og/home.png
//   '/404' (noindex)   -> site.ogImage (/og/default.png)
//   '/a/b'             -> /og/a/b.png
// /og/default.png is always generated.

import { html, raw } from './html.mjs';

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;

export const isIndexable = (ctx, page) => !/noindex/i.test(page.robots ?? ctx.site.robots);

export const canonicalUrl = (ctx, path) => ctx.site.baseUrl + (path === '/' ? '/' : path);

// '/' -> '/index.md', '/docs/x' -> '/docs/x.md'
export const mdTwinPath = (path) => (path === '/' ? '/index.md' : `${path}.md`);

export function ogImagePath(ctx, page) {
  if (page.og?.image) return page.og.image;
  if (!isIndexable(ctx, page)) return ctx.site.ogImage;
  if (page.path === '/') return '/og/home.png';
  return `/og${page.path}.png`;
}

export function pageTitle(ctx, page) {
  if (page.fullTitle) return page.fullTitle;
  return `${page.title} | ${ctx.site.titleSuffix}`;
}

const abs = (ctx, url) => (/^https?:/.test(url) ? url : ctx.site.baseUrl + url);

export function headMeta(ctx, page) {
  const { site } = ctx;
  const title = pageTitle(ctx, page);
  const description = page.description ?? site.description;
  const url = canonicalUrl(ctx, page.path);
  const robots = page.robots ?? site.robots;
  const indexable = isIndexable(ctx, page);
  const image = abs(ctx, ogImagePath(ctx, page));
  const imageAlt = page.og?.alt ?? `${page.title} - ${site.brand}`;
  const ogType = page.og?.type ?? (page.path === '/' ? 'website' : 'article');

  return html`<title>${title}</title>
<meta name="description" content="${description}">
<meta name="robots" content="${robots}">
<link rel="canonical" href="${url}">
${indexable ? html`<link rel="alternate" type="text/markdown" href="${mdTwinPath(page.path)}" title="Markdown">
` : ''}<meta name="author" content="${site.org.name}">
<meta name="publisher" content="${site.org.name}">
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="${site.brand}">
<meta property="og:locale" content="${site.locale}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${image}">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="${OG_WIDTH}">
<meta property="og:image:height" content="${OG_HEIGHT}">
<meta property="og:image:alt" content="${imageAlt}">
${ogType === 'article' && page.updated ? html`<meta property="article:modified_time" content="${page.updated}">
` : ''}<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="${site.twitter}">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${description}">
<meta name="twitter:image" content="${image}">
<meta name="twitter:image:alt" content="${imageAlt}">
<meta name="theme-color" content="#f7f7fb" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0f0f17" media="(prefers-color-scheme: dark)">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
`;
}

// ---- JSON-LD -------------------------------------------------------------

export const ids = (ctx) => ({
  org: ctx.site.org.id,
  website: `${ctx.site.baseUrl}/#website`,
  software: `${ctx.site.baseUrl}/#software`,
});

export function organizationNode(ctx) {
  const o = ctx.site.org;
  return {
    '@type': 'Organization',
    '@id': o.id,
    name: o.name,
    alternateName: o.alternateName,
    url: o.url,
    logo: { '@type': 'ImageObject', url: o.logo },
    email: o.email,
    sameAs: o.sameAs,
  };
}

export function softwareNode(ctx) {
  const { site, und } = ctx;
  return {
    '@type': ['SoftwareSourceCode', 'SoftwareApplication'],
    '@id': ids(ctx).software,
    name: site.brand,
    alternateName: 'UND UI design system',
    description: site.description,
    url: site.baseUrl + '/',
    codeRepository: site.repoUrl,
    programmingLanguage: ['TypeScript', 'CSS', 'Dart', 'Swift', 'Kotlin'],
    license: 'https://opensource.org/licenses/MIT',
    version: und?.version,
    softwareVersion: und?.version,
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Web, Android, iOS, macOS, Linux, Windows',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    author: { '@id': site.org.id },
    publisher: { '@id': site.org.id },
    image: abs(ctx, '/og/home.png'),
  };
}

export function pageJsonLd(ctx, page) {
  const { site } = ctx;
  const id = ids(ctx);
  const url = canonicalUrl(ctx, page.path);
  const home = page.path === '/';
  const nodes = [];

  nodes.push(home ? organizationNode(ctx) : { '@type': 'Organization', '@id': id.org, name: site.org.name, url: site.org.url });

  nodes.push({
    '@type': 'WebSite',
    '@id': id.website,
    url: site.baseUrl + '/',
    name: site.brand,
    description: site.description,
    inLanguage: site.lang,
    publisher: { '@id': id.org },
  });

  if (home) nodes.push(softwareNode(ctx));

  let type = 'WebPage';
  if (page.path === '/components' || page.path === '/docs' || page.path === '/themes') type = 'CollectionPage';
  else if (page.section === 'docs' || page.section === 'changelog') type = 'TechArticle';

  const webpage = {
    '@type': type,
    '@id': `${url}#webpage`,
    url,
    name: pageTitle(ctx, page),
    description: page.description ?? site.description,
    inLanguage: site.lang,
    isPartOf: { '@id': id.website },
    publisher: { '@id': id.org },
    primaryImageOfPage: { '@type': 'ImageObject', url: abs(ctx, ogImagePath(ctx, page)), width: OG_WIDTH, height: OG_HEIGHT },
  };
  if (type === 'TechArticle') {
    webpage.headline = page.title;
    webpage.author = { '@id': id.org };
  }
  if (page.updated) webpage.dateModified = page.updated;
  if (page.section !== 'error') webpage.about = { '@id': id.software };
  if (page.breadcrumbs?.length) webpage.breadcrumb = { '@id': `${url}#breadcrumb` };
  nodes.push(webpage);

  if (page.breadcrumbs?.length) {
    nodes.push({
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: page.breadcrumbs.map((b, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: b.name,
        item: canonicalUrl(ctx, b.path),
      })),
    });
  }

  if (page.faq?.length) {
    nodes.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      url,
      isPartOf: { '@id': `${url}#webpage` },
      mainEntity: page.faq.map((f) => ({
        '@type': 'Question',
        name: textOf(f.q),
        acceptedAnswer: { '@type': 'Answer', text: textOf(f.a) },
      })),
    });
  }

  for (const n of page.jsonld ?? []) nodes.push(n);
  return nodes;
}

// FAQ answers may be SafeHtml; JSON-LD gets plain text.
export function textOf(v) {
  return String(v)
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

export { raw };
