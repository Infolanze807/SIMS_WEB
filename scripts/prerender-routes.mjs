// Writes one HTML file per real route so crawlers see that page's canonical,
// title, and content. Unknown URLs are left for 404.html instead of the homepage shell.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  absoluteUrl,
  BLOG_DESCRIPTION,
  BLOG_H1,
  BLOG_TITLE,
  clipText,
  DEFAULT_OG_IMAGE,
  HOME_DESCRIPTION,
  HOME_TITLE,
  ROBOTS_META,
  sectionsToPlainText,
  SITE_NAME,
  SITE_URL,
} from '../src/seo/site.js';
import { serviceHref } from '../src/data/servicePaths.js';
import { STD_TEST_PAGE } from '../src/data/stdTestAtHomePage.js';
import { LEGAL_PAGES } from '../src/data/legalContent.js';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const dist = path.join(root, 'dist');
const src = path.join(root, 'src', 'data');

const esc = (value) =>
  String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const field = (block, name) => {
  const pattern = new RegExp(`${name}:\\s*(?:\\n\\s*)?'((?:\\\\'|[^'])*)'`);
  const match = block.match(pattern);
  return match ? match[1].replace(/\\'/g, "'") : '';
};

const blocks = (file, marker) =>
  fs
    .readFileSync(path.join(src, file), 'utf8')
    .replace(/^\s*\/\/.*$/gm, '')
    .split(/\n {2}\{/)
    .filter((block) => block.includes(marker));

const blogPosts = blocks('blogPosts.js', 'excerpt:').map((block) => ({
  slug: field(block, 'slug'),
  title: field(block, 'title'),
  metaTitle: field(block, 'metaTitle'),
  excerpt: field(block, 'excerpt'),
  metaDescription: field(block, 'metaDescription'),
})).filter((post) => post.slug && post.title);

const services = blocks('servicesCatalog.js', 'category:').map((block) => ({
  slug: field(block, 'slug'),
  title: field(block, 'title'),
  description: field(block, 'description'),
})).filter((service) => service.slug && service.title && service.slug !== 'std-test-at-home');

const areas = blocks('doctorOnCallAreas.js', 'metaTitle:').map((block) => ({
  slug: field(block, 'slug'),
  metaTitle: field(block, 'metaTitle'),
  metaDescription: field(block, 'metaDescription'),
  heading: field(block, 'heading'),
})).filter((area) => area.slug && area.metaTitle);

const crawl = (h1, intro, items = []) => {
  const list = items
    .map(
      (item) =>
        `<li><h2><a href="${esc(item.href)}">${esc(item.title)}</a></h2>${item.text ? `<p>${esc(item.text)}</p>` : ''}</li>`,
    )
    .join('');
  return `<main><h1>${esc(h1)}</h1>${intro ? `<p>${esc(intro)}</p>` : ''}${list ? `<ul>${list}</ul>` : ''}</main>`;
};

const replaceTag = (html, pattern, tag) => (pattern.test(html) ? html.replace(pattern, tag) : html.replace('</head>', `    ${tag}\n  </head>`));

const pageHtml = (shell, page) => {
  const url = absoluteUrl(page.path);
  const type = page.path.startsWith('/blog/') ? 'article' : 'website';
  let html = shell;
  html = replaceTag(html, /<title>[^<]*<\/title>/, `<title>${esc(page.title)}</title>`);
  html = replaceTag(html, /<meta\s+[^>]*name="description"[^>]*>/, `<meta name="description" content="${esc(page.description)}" />`);
  html = replaceTag(html, /<link\s+rel="canonical"[^>]*>/, `<link rel="canonical" href="${esc(url)}" />`);
  html = replaceTag(html, /<meta\s+[^>]*name="robots"[^>]*>/, `<meta name="robots" content="${ROBOTS_META}" />`);
  html = replaceTag(html, /<meta\s+[^>]*property="og:type"[^>]*>/, `<meta property="og:type" content="${type}" />`);
  html = replaceTag(html, /<meta\s+[^>]*property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(page.title)}" />`);
  html = replaceTag(html, /<meta\s+[^>]*property="og:description"[^>]*>/, `<meta property="og:description" content="${esc(page.description)}" />`);
  html = replaceTag(html, /<meta\s+[^>]*property="og:url"[^>]*>/, `<meta property="og:url" content="${esc(url)}" />`);
  html = replaceTag(html, /<meta\s+[^>]*property="og:image"[^>]*>/, `<meta property="og:image" content="${DEFAULT_OG_IMAGE}" />`);
  html = replaceTag(html, /<meta\s+[^>]*name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${esc(page.title)}" />`);
  html = replaceTag(html, /<meta\s+[^>]*name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${esc(page.description)}" />`);
  html = replaceTag(html, /<meta\s+[^>]*name="twitter:image"[^>]*>/, `<meta name="twitter:image" content="${DEFAULT_OG_IMAGE}" />`);
  html = html.replace(
    /<script type="application\/ld\+json" id="sims-jsonld">[\s\S]*?<\/script>/,
    `<script type="application/ld+json" id="sims-jsonld">${JSON.stringify({
      '@context': 'https://schema.org',
      '@type': page.schemaType || 'WebPage',
      name: page.h1,
      description: page.description,
      url,
    })}</script>`,
  );
  html = html.replace('<div id="root"></div>', `<div id="root">${page.body}</div>`);
  html = html.replace(/<noscript><h1>[^<]*<\/h1><\/noscript>/, '');
  return html;
};

const writeRoute = (shell, page) => {
  const relative = page.path.replace(/^\/|\/$/g, '');
  const file = path.join(dist, relative, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, pageHtml(shell, page));
};

const shell = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

const staticPages = [
  {
    path: '/about',
    title: `About ${SITE_NAME} | DHA-Licensed Care in Dubai`,
    description: 'SIMS Home Healthcare brings DHA-approved doctors, nurses, and physiotherapists to your home, hotel, or office across Dubai, 24 hours a day.',
    h1: `About ${SITE_NAME}`,
  },
  {
    path: '/contact',
    title: `Contact ${SITE_NAME} | Book a Home Visit in Dubai`,
    description: 'Call or WhatsApp SIMS Home Healthcare on +971 52 523 1028. We visit homes and hotels across Dubai 24/7 from AB Center, Sheikh Zayed Rd, Al Barsha.',
    h1: `Contact ${SITE_NAME}`,
  },
  {
    path: '/services',
    title: 'Home Healthcare Services in Dubai | SIMS Home Healthcare',
    description: 'Book DHA-licensed doctor visits, nursing, IV therapy, physiotherapy, and lab tests at your home or hotel in Dubai. Available 24/7, including holidays.',
    h1: 'Home Healthcare Services in Dubai',
    body: crawl(
      'Home Healthcare Services in Dubai',
      'Book DHA-licensed doctor visits, nursing, IV therapy, physiotherapy, and lab tests at your home or hotel in Dubai.',
      services.map((service) => ({
        href: serviceHref(service.slug),
        title: service.title,
        text: service.description,
      })),
    ),
  },
  {
    path: STD_TEST_PAGE.path,
    title: STD_TEST_PAGE.title,
    description: STD_TEST_PAGE.description,
    h1: STD_TEST_PAGE.h1,
  },
];

const blogPage = {
  path: '/blog',
  title: BLOG_TITLE,
  description: BLOG_DESCRIPTION,
  h1: BLOG_H1,
  schemaType: 'Blog',
  body: crawl(
    BLOG_H1,
    BLOG_DESCRIPTION,
    blogPosts.map((post) => ({
      href: `/blog/${post.slug}`,
      title: post.title,
      text: post.excerpt,
    })),
  ),
};

const routes = [
  ...staticPages,
  blogPage,
  ...blogPosts.map((post) => ({
    path: `/blog/${post.slug}`,
    title: post.metaTitle || `${post.title} | ${SITE_NAME}`,
    description: post.metaDescription || clipText(post.excerpt),
    h1: post.title,
    schemaType: 'BlogPosting',
    body: crawl(post.title, post.excerpt || post.metaDescription),
  })),
  ...services.map((service) => ({
    path: serviceHref(service.slug),
    title: `${service.title} | ${SITE_NAME}`,
    description: clipText(service.description),
    h1: service.title,
    schemaType: 'WebPage',
    body: crawl(service.title, service.description),
  })),
  ...areas.map((area) => ({
    path: `/doctor-on-call-${area.slug}`,
    title: area.metaTitle,
    description: area.metaDescription,
    h1: area.heading || area.metaTitle,
    body: crawl(area.heading || area.metaTitle, area.metaDescription),
  })),
  ...Object.entries(LEGAL_PAGES).map(([slug, page]) => ({
    path: `/legal/${slug}`,
    title: `${page.title} | ${SITE_NAME}`,
    description: clipText(sectionsToPlainText(page.sections) || page.title),
    h1: page.title,
    body: crawl(page.title, clipText(sectionsToPlainText(page.sections) || page.title)),
  })),
];

routes.forEach((page) => {
  if (!page.body) page.body = crawl(page.h1, page.description);
  writeRoute(shell, page);
});

const notFound = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Page not found | ${SITE_NAME}</title>
    <meta name="robots" content="noindex, nofollow" />
  </head>
  <body>
    <main>
      <h1>Page not found</h1>
      <p>This address is not a page on ${SITE_NAME}.</p>
      <p><a href="/">Homepage</a> · <a href="/blog">Blog</a> · <a href="/services">Services</a></p>
    </main>
  </body>
</html>
`;
fs.writeFileSync(path.join(dist, '404.html'), notFound);

const blogFile = fs.readFileSync(path.join(dist, 'blog', 'index.html'), 'utf8');
const canonicals = blogFile.match(/rel="canonical"/g) || [];
const checks = [
  [canonicals.length === 1, 'blog has one canonical'],
  [blogFile.includes(`href="${SITE_URL}/blog"`), 'blog canonical is self-referencing'],
  [!blogFile.includes(`href="${SITE_URL}/"`), 'blog canonical is not the homepage'],
  [blogFile.includes(`<title>${BLOG_TITLE}</title>`), 'blog title'],
  [blogFile.includes(BLOG_DESCRIPTION), 'blog description'],
  [blogFile.includes(`<h1>${BLOG_H1}</h1>`), 'blog h1'],
  [blogFile.includes('max-snippet:-1, max-image-preview:large'), 'blog robots'],
  [blogFile.includes('property="og:title"'), 'blog open graph'],
  [blogFile.includes('name="twitter:card"'), 'blog twitter'],
  [blogPosts.every((post) => blogFile.includes(`/blog/${post.slug}`)), 'blog lists every post'],
  [BLOG_TITLE.length <= 60, 'blog title length'],
  [!blogFile.includes('Doctor on call'), 'blog capitalisation'],
];
const failed = checks.filter(([ok]) => !ok).map(([, label]) => label);
if (failed.length) {
  console.error(`prerender checks failed: ${failed.join(', ')}`);
  process.exit(1);
}

console.log(`prerender: ${routes.length} routes + 404.html (home title stays ${HOME_TITLE}; home description ${HOME_DESCRIPTION.length} chars)`);
