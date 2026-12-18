// Writes one HTML file per real route so crawlers see that page's canonical,
// title, and content. Unknown URLs are left for 404.html instead of the homepage shell.
// The page body is the real app rendered for that URL (src/entry-server.jsx, built to dist-ssr),
// so the HTML carries the full copy, headings, FAQs, prices, images and menu/footer links.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import {
  absoluteUrl,
  BLOG_DESCRIPTION,
  BLOG_H1,
  BLOG_TITLE,
  clipText,
  DEFAULT_OG_IMAGE,
  HOME_DESCRIPTION,
  BUSINESS_ADDRESS_LINE,
  BUSINESS_PHONE_DISPLAY,
  HOME_TITLE,
  LEGAL_NAME,
  homepageJsonLd,
  pageJsonLd,
  ROBOTS_META,
  sectionsToPlainText,
  SITE_NAME,
  SITE_URL,
} from '../src/seo/site.js';
import { serviceHref } from '../src/data/servicePaths.js';
import { FACTS } from '../src/seo/facts.js';
import { STD_TEST_PAGE } from '../src/data/stdTestAtHomePage.js';
import { LEGAL_PAGES } from '../src/data/legalContent.js';
import {
  ABOUT_DIRECTOR_HEADING,
  ABOUT_DIRECTOR_LICENSE,
  ABOUT_DIRECTOR_NAME,
  ABOUT_DIRECTOR_PARAGRAPHS,
  ABOUT_DIRECTOR_ROLE,
  ABOUT_EMERGENCY_NOTE,
  ABOUT_CLINICIANS,
  ABOUT_EXECUTIVE_SUMMARY,
  ABOUT_H1,
  ABOUT_META,
  ABOUT_REVIEW_TEXT,
  ABOUT_REVIEW_TITLE,
  ABOUT_TITLE,
  ABOUT_FAQ_TITLE,
  ABOUT_FAQS,
  ABOUT_GOVERNANCE_INTRO,
  ABOUT_GOVERNANCE_STANDARDS,
  ABOUT_GOVERNANCE_TITLE,
} from '../src/data/aboutPageContent.js';
import {
  CONTACT_AREAS,
  CONTACT_EMERGENCY,
  CONTACT_H1,
  CONTACT_HOURS,
  CONTACT_IDENTITY,
  CONTACT_INTRO,
  CONTACT_META,
  CONTACT_TITLE,
  CONTACT_VISIT_INTRO,
} from '../src/data/contactPageContent.js';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const dist = path.join(root, 'dist');
const { render } = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href);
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
})).filter((service) => service.slug && service.title && service.slug !== 'std-test-at-home' && service.slug !== 'home-visit-doctor' && service.slug !== 'doctor-at-home');

const areas = blocks('doctorOnCallAreas.js', 'metaTitle:').map((block) => ({
  slug: field(block, 'slug'),
  metaTitle: field(block, 'metaTitle'),
  metaDescription: field(block, 'metaDescription'),
  heading: field(block, 'heading'),
})).filter((area) => area.slug && area.metaTitle);

// Clinician profiles (/team/:id); <Seo> on each page supplies the real title and schema.
const clinicians = blocks('doctors.js', 'dhaLicense:').map((block) => ({
  id: field(block, 'id'),
  name: field(block, 'name'),
})).filter((doctor) => doctor.id && doctor.name);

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

// Embed the preloaded page data so the browser's first render matches the HTML.
const bootScript = (data) =>
  `<script>window.__SIMS_PRERENDERED__=true;window.__SIMS_DATA__=${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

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
  const jsonLd = page.jsonLd
    ? page.jsonLd
    : page.faqs?.length
    ? {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': page.schemaType || 'WebPage',
            name: page.h1,
            description: page.description,
            url,
          },
          {
            '@type': 'FAQPage',
            mainEntity: page.faqs.map((item) => ({
              '@type': 'Question',
              name: item.question,
              acceptedAnswer: { '@type': 'Answer', text: item.answer },
            })),
          },
        ],
      }
    : {
        '@context': 'https://schema.org',
        '@type': page.schemaType || 'WebPage',
        name: page.h1,
        description: page.description,
        url,
      };
  html = html.replace(
    /<script type="application\/ld\+json" id="sims-jsonld">[\s\S]*?<\/script>/,
    `<script type="application/ld+json" id="sims-jsonld">${JSON.stringify(jsonLd)}</script>`,
  );
  html = html.replace('<div id="root"></div>', () => `<div id="root">${page.body}</div>${bootScript(page.data || {})}`);
  html = html.replace(/<noscript><h1>[^<]*<\/h1><\/noscript>/, '');
  return html;
};

const writeRoute = (shell, page) => {
  const relative = page.path.replace(/^\/|\/$/g, '');
  const file = path.join(dist, relative, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, pageHtml(shell, page));
};

// The home page keeps the built shell, but its JSON-LD is regenerated from site.js/facts.js
// so the rating, phone and address there always match the rest of the site.
const shell = fs
  .readFileSync(path.join(dist, 'index.html'), 'utf8')
  .replace(
    /<script type="application\/ld\+json" id="sims-jsonld">[\s\S]*?<\/script>/,
    () => `<script type="application/ld+json" id="sims-jsonld">${JSON.stringify(homepageJsonLd())}</script>`,
  );
fs.writeFileSync(path.join(dist, 'index.html'), shell);

const staticPages = [
  {
    path: '/about',
    title: ABOUT_TITLE,
    description: ABOUT_META,
    h1: ABOUT_H1,
    faqs: ABOUT_FAQS,
    body: `<main><h1>${esc(ABOUT_H1)}</h1><p>${esc(ABOUT_EXECUTIVE_SUMMARY)}</p><p><a href="/services/doctor-on-call">doctor at home or on call</a> <a href="/services/doctor-at-hotel">doctor at your hotel</a> <a href="/services">all our services</a> <a href="/contact">contact</a> <a href="/legal/patient-rights">patient rights</a> <a href="/legal/privacy-policy">privacy policy</a> <a href="/legal/terms-and-conditions">terms and conditions</a></p><p>${esc(ABOUT_EMERGENCY_NOTE)}</p><h2>Named clinicians</h2><ul>${ABOUT_CLINICIANS.map((person) => `<li>${esc(person.name)}, ${esc(person.role)}, DHA ${esc(person.license)}</li>`).join('')}</ul><h2>${esc(ABOUT_REVIEW_TITLE)}</h2><p>${esc(ABOUT_REVIEW_TEXT)}</p><p>Legal name: ${esc(LEGAL_NAME)}. Address: ${esc(BUSINESS_ADDRESS_LINE)}. Phone: ${esc(BUSINESS_PHONE_DISPLAY)}. Email: ${esc(FACTS.email)}</p><h2>${esc(ABOUT_GOVERNANCE_TITLE)}</h2><p>${esc(ABOUT_GOVERNANCE_INTRO)}</p><ol>${ABOUT_GOVERNANCE_STANDARDS.map((item) => `<li><h3>${esc(item.title)}</h3><p>${esc(item.text)}</p></li>`).join('')}</ol><h2>${esc(ABOUT_DIRECTOR_HEADING)}</h2>${ABOUT_DIRECTOR_PARAGRAPHS.map((paragraph) => `<p>${esc(paragraph)}</p>`).join('')}<p>${esc(ABOUT_DIRECTOR_NAME)}, ${esc(ABOUT_DIRECTOR_ROLE)}. ${esc(ABOUT_DIRECTOR_LICENSE)}</p><h2>${esc(ABOUT_FAQ_TITLE)}</h2>${ABOUT_FAQS.map((item) => `<h3>${esc(item.question)}</h3><p>${esc(item.answer)}</p>`).join('')}</main>`,
  },
  {
    path: '/contact',
    title: CONTACT_TITLE,
    description: CONTACT_META,
    h1: CONTACT_H1,
    jsonLd: pageJsonLd({
      path: '/contact',
      name: CONTACT_H1,
      description: CONTACT_META,
      type: 'ContactPage',
    }),
    body: `<main><h1>${esc(CONTACT_H1)}</h1><p>${esc(CONTACT_INTRO)}</p><p>Trading name: ${esc(CONTACT_IDENTITY.tradingName)}. Legal name: ${esc(CONTACT_IDENTITY.legalName)}. Address: ${esc(CONTACT_IDENTITY.address)}. Phone: ${esc(CONTACT_IDENTITY.phone)}. ${esc(CONTACT_HOURS)}</p><h2>Where we visit</h2><p>${esc(CONTACT_VISIT_INTRO)}</p><ul>${CONTACT_AREAS.map((area) => `<li>${esc(area)}</li>`).join('')}</ul><h2>Emergency notice</h2><p>${esc(CONTACT_EMERGENCY)}</p></main>`,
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
  { path: '/pricing', title: `Pricing | ${SITE_NAME}`, description: 'SIMS Home Healthcare prices in Dubai.', h1: 'Home Healthcare Prices in Dubai', body: '' },
  { path: '/team', title: `Our Team | ${SITE_NAME}`, description: 'Our DHA-licensed clinicians.', h1: 'Our Team', body: '' },
  ...clinicians.map((doctor) => ({
    path: `/team/${doctor.id}`,
    title: `${doctor.name} | ${SITE_NAME}`,
    description: doctor.name,
    h1: doctor.name,
    body: '',
  })),
  ...Object.entries(LEGAL_PAGES).map(([slug, page]) => ({
    path: `/legal/${slug}`,
    title: `${page.title} | ${SITE_NAME}`,
    description: clipText(sectionsToPlainText(page.sections) || page.title),
    h1: page.title,
    body: crawl(page.title, clipText(sectionsToPlainText(page.sections) || page.title)),
  })),
];


// Render each route with the real app. The values <Seo> reported win over the defaults above,
// so the <head> always matches the page's own title, description and schema.
const applyRender = async (page) => {
  const rendered = await render(page.path);
  const head = rendered.head;
  if (head.title) page.title = head.title;
  if (head.description) page.description = head.description;
  if (head.jsonLd) page.jsonLd = head.jsonLd;
  page.body = rendered.html;
  page.data = rendered.data;
  page.wordCount = rendered.html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  page.linkCount = (rendered.html.match(/<a\s[^>]*href="\//g) || []).length;
};

for (const page of routes) {
  await applyRender(page);
  writeRoute(shell, page);
}

// The homepage: same treatment, written over the built shell.
const homePage = { path: '/', title: HOME_TITLE, description: HOME_DESCRIPTION, jsonLd: homepageJsonLd() };
await applyRender(homePage);
fs.writeFileSync(path.join(dist, 'index.html'), pageHtml(shell, homePage));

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
  [new RegExp(`<h1[^>]*>${BLOG_H1}</h1>`).test(blogFile), 'blog h1'],
  [blogFile.includes('max-snippet:-1, max-image-preview:large'), 'blog robots'],
  [blogFile.includes('property="og:title"'), 'blog open graph'],
  [blogFile.includes('name="twitter:card"'), 'blog twitter'],
  [blogPosts.every((post) => blogFile.includes(`/blog/${post.slug}`)), 'blog lists every post'],
  [BLOG_TITLE.length <= 60, 'blog title length'],
  // Visible text only: the Google Business Profile name in the schema is spelled as registered.
  [!blogFile.replace(/<script[\s\S]*?<\/script>/g, '').includes('Doctor on call'), 'blog capitalisation'],
];
// Every sitemap URL must use the no-trailing-slash form and have a built page whose
// canonical points at exactly that URL, so no page is reachable in two indexable forms.
const sitemapLocs = [...fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  (match) => match[1].trim(),
);
const sitemapProblems = sitemapLocs.flatMap((loc) => {
  const pathname = new URL(loc).pathname;
  if (pathname !== '/' && pathname.endsWith('/')) return [`${loc} has a trailing slash`];
  const file = path.join(dist, pathname.replace(/^\/|\/$/g, ''), 'index.html');
  if (!fs.existsSync(file)) return [`${loc} has no prerendered page`];
  const canonical = fs.readFileSync(file, 'utf8').match(/<link\s+rel="canonical"\s+href="([^"]+)"/)?.[1];
  return canonical === loc ? [] : [`${loc} canonical is ${canonical || 'missing'}`];
});
sitemapProblems.forEach((problem) => console.error(`sitemap: ${problem}`));
checks.push([sitemapProblems.length === 0, `sitemap canonicals (${sitemapProblems.length} of ${sitemapLocs.length} wrong)`]);

// Every page must ship real content and crawlable links in its raw HTML.
const thinPages = [homePage, ...routes].filter((page) => page.wordCount < 150 || page.linkCount < 10);
thinPages.forEach((page) => console.error(`thin page: ${page.path} (${page.wordCount} words, ${page.linkCount} links)`));
checks.push([thinPages.length === 0, `pages with full content and links (${thinPages.length} thin)`]);
const wordCounts = [homePage, ...routes].map((page) => page.wordCount).sort((a, b) => a - b);

// Structured data must match what the page shows.
const decode = (text) =>
  text
    .replace(/&amp;/g, '&')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ');
const normalize = (text) => decode(String(text)).replace(/\s+/g, ' ').trim();
const visibleText = (html) => normalize(html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' '));
const schemaProblems = [];
for (const page of [homePage, ...routes]) {
  const nodes = page.jsonLd?.['@graph'] || (page.jsonLd ? [page.jsonLd] : []);
  const text = visibleText(page.body);
  const textNoSpace = text.replace(/\s/g, '');
  for (const node of nodes) {
    if (node['@type'] === 'FAQPage') {
      for (const item of node.mainEntity) {
        // Compare without spaces: the HTML splits answers into linked parts.
        for (const value of [item.name, item.acceptedAnswer.text]) {
          if (!textNoSpace.includes(normalize(value).replace(/\s/g, ''))) {
            schemaProblems.push(`${page.path}: FAQ text not visible: "${normalize(value).slice(0, 70)}"`);
          }
        }
      }
    }
    const price = node.offers?.price;
    if (node['@type'] === 'Service' && price && !text.includes(`AED ${Number(price).toLocaleString('en-US')}`)) {
      schemaProblems.push(`${page.path}: Offer price AED ${price} is not shown on the page`);
    }
  }
}
const seenTitles = new Map();
for (const page of [homePage, ...routes]) {
  if (seenTitles.has(page.title)) schemaProblems.push(`duplicate title "${page.title}" on ${seenTitles.get(page.title)} and ${page.path}`);
  seenTitles.set(page.title, page.path);
}
// Money pages (Tasks 7 and 8): at-a-glance table with the emergency line, and 4-6 question H2s.
for (const slug of ['doctor-on-call', 'nursing-care-at-home', 'iv-therapies', 'lab-test-at-home', 'physiotherapy-at-home', 'doctor-at-hotel']) {
  const page = routes.find((route) => route.path === `/services/${slug}`);
  const questionH2s = (page?.body.match(/<h2[^>]*>[^<]*\?<\/h2>/g) || []).length;
  if (!page?.body.includes('<table') || !page.body.includes('Not for emergencies: call 998')) schemaProblems.push(`${slug}: no at-a-glance table`);
  if (questionH2s < 4 || questionH2s > 6) schemaProblems.push(`${slug}: ${questionH2s} question H2s (need 4-6)`);
}
schemaProblems.forEach((problem) => console.error(`schema: ${problem}`));
checks.push([schemaProblems.length === 0, `schema matches page (${schemaProblems.length} problems)`]);

const failed = checks.filter(([ok]) => !ok).map(([, label]) => label);
if (failed.length) {
  console.error(`prerender checks failed: ${failed.join(', ')}`);
  process.exit(1);
}

console.log(`sitemap: all ${sitemapLocs.length} URLs have a matching canonical`);
console.log(`content: median ${wordCounts[Math.floor(wordCounts.length / 2)]} words per page, smallest ${wordCounts[0]}`);
console.log(`prerender: ${routes.length} routes + 404.html (home title stays ${HOME_TITLE}; home description ${HOME_DESCRIPTION.length} chars)`);
