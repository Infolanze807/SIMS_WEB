// Writes one HTML file per real route so crawlers see that page's canonical,
// title, and content. Unknown URLs are left for 404.html instead of the homepage shell.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { writeLlmsFiles } from './generate-llms.mjs';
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
  SERVICES_HUB_DESCRIPTION,
  SERVICES_HUB_TITLE,
  blogPostingJsonLd,
  homepageJsonLd,
  LEGAL_NAME,
  pageJsonLd,
  ROBOTS_META,
  sectionsToPlainText,
  SITE_NAME,
  SITE_URL,
} from '../src/seo/site.js';
import { serviceHref } from '../src/data/servicePaths.js';
import { STD_TEST_PAGE } from '../src/data/stdTestAtHomePage.js';
import { LEGAL_PAGES } from '../src/data/legalContent.js';
import {
  HOME_AREAS,
  HOME_PAGE_FAQS,
  HOME_H1,
  HOME_HERO_SUBLINE,
  HOME_HOW_IT_WORKS,
  HOME_SERVICE_CARDS,
  HOME_WHO_WE_HELP,
  HOME_WHY_FACTS,
} from '../src/data/homePageContent.js';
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
import {
  SERVICES_HUB_AREAS,
  SERVICES_HUB_BOOKING,
  SERVICES_HUB_PAGE_FAQS,
  SERVICES_HUB_GUIDE,
  SERVICES_HUB_H1,
  SERVICES_HUB_INTRO,
  SERVICES_HUB_TABLE,
} from '../src/data/servicesHubContent.js';
import {
  BLOOD_TEST_PREPARATION_DUBAI_ARTICLE,
  BLOOD_TEST_PREPARATION_DUBAI_FAQS,
} from '../src/data/bloodTestPreparationDubaiArticle.js';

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

const blogPartHtml = (part) => {
  if (typeof part === 'string') return esc(part);
  if (part?.link && part?.to) return `<a href="${esc(part.to)}">${esc(part.link)}</a>`;
  return esc(part?.bold || part?.italic || '');
};

const blogSectionHtml = (section) => {
  if (!section) return '';
  if (section.type === 'heading') {
    const tag = section.level === 3 ? 'h3' : 'h2';
    return `<${tag}>${esc(section.text)}</${tag}>`;
  }
  if (section.type === 'paragraph') {
    return `<p>${(section.parts || []).map(blogPartHtml).join('')}</p>`;
  }
  if (section.type === 'bullets') {
    return `<ul>${(section.items || []).map((item) => `<li>${esc(item)}</li>`).join('')}</ul>`;
  }
  if (section.type === 'ordered-list' || section.type === 'list') {
    return `<ol>${(section.items || [])
      .map((item) => {
        if (typeof item === 'string') return `<li>${esc(item)}</li>`;
        return `<li><strong>${esc(item.label)}</strong>${item.text ? ` ${esc(item.text)}` : ''}</li>`;
      })
      .join('')}</ol>`;
  }
  if (section.type === 'image') {
    return `<figure><img alt="${esc(section.alt)}" />${section.caption ? `<figcaption>${esc(section.caption)}</figcaption>` : ''}</figure>`;
  }
  return '';
};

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
  // Values the real React page passed to <Seo> win over the script's own copies.
  if (page.seo?.title) page = { ...page, title: page.seo.title };
  if (page.seo?.description) page = { ...page, description: page.seo.description };
  if (page.seo?.jsonLd) page = { ...page, jsonLd: page.seo.jsonLd };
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
  if (page.ssrHtml) {
    html = html.replace('<div id="root"></div>', () => `<div id="root" data-ssr="">${page.ssrHtml}</div>`);
    return html.replace(/<noscript><h1>[^<]*<\/h1><\/noscript>/, '');
  }
  html = html.replace(
    '<div id="root"></div>',
    `<div id="root"><div class="prerender-loader" aria-hidden="true"><div class="prerender-spinner"></div></div>${page.body}</div>`,
  );
  if (!html.includes('id="prerender-fallback-style"')) {
    const fallbackStyle = `<style id="prerender-fallback-style">
#root>main{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
.prerender-loader{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;background:#fff;z-index:9999}
.prerender-spinner{width:36px;height:36px;border:3px solid #e2e8f0;border-top-color:#004658;border-radius:50%;animation:prerender-spin .7s linear infinite}
@keyframes prerender-spin{to{transform:rotate(360deg)}}
</style>`;
    html = html.replace('</head>', `${fallbackStyle}\n  </head>`);
  }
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
    title: ABOUT_TITLE,
    description: ABOUT_META,
    h1: ABOUT_H1,
    faqs: ABOUT_FAQS,
    body: `<main><h1>${esc(ABOUT_H1)}</h1><p>${esc(ABOUT_EXECUTIVE_SUMMARY)}</p><p><a href="/services/doctor-at-home">doctor at home</a> <a href="/services/doctor-on-call">doctor on call</a> <a href="/services">all our services</a> <a href="/contact">contact</a> <a href="/legal/patient-rights">patient rights</a> <a href="/legal/privacy-policy">privacy policy</a> <a href="/legal/terms-and-conditions">terms and conditions</a></p><p>${esc(ABOUT_EMERGENCY_NOTE)}</p><h2>Named clinicians</h2><ul>${ABOUT_CLINICIANS.map((person) => `<li>${esc(person.name)}, ${esc(person.role)}, DHA ${esc(person.license)}</li>`).join('')}</ul><h2>${esc(ABOUT_REVIEW_TITLE)}</h2><p>${esc(ABOUT_REVIEW_TEXT)}</p><p>Legal name: ${esc(LEGAL_NAME)}. Address: ${esc(BUSINESS_ADDRESS_LINE)}. Phone: ${esc(BUSINESS_PHONE_DISPLAY)}. Email: connect@simshomehealthcare.ae</p><h2>${esc(ABOUT_GOVERNANCE_TITLE)}</h2><p>${esc(ABOUT_GOVERNANCE_INTRO)}</p><ol>${ABOUT_GOVERNANCE_STANDARDS.map((item) => `<li><h3>${esc(item.title)}</h3><p>${esc(item.text)}</p></li>`).join('')}</ol><h2>${esc(ABOUT_DIRECTOR_HEADING)}</h2>${ABOUT_DIRECTOR_PARAGRAPHS.map((paragraph) => `<p>${esc(paragraph)}</p>`).join('')}<p>${esc(ABOUT_DIRECTOR_NAME)}, ${esc(ABOUT_DIRECTOR_ROLE)}. ${esc(ABOUT_DIRECTOR_LICENSE)}</p><h2>${esc(ABOUT_FAQ_TITLE)}</h2>${ABOUT_FAQS.map((item) => `<h3>${esc(item.question)}</h3><p>${esc(item.answer)}</p>`).join('')}</main>`,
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
    title: SERVICES_HUB_TITLE,
    description: SERVICES_HUB_DESCRIPTION,
    h1: SERVICES_HUB_H1,
    body: `<main><h1>${esc(SERVICES_HUB_H1)}</h1><p>${esc(SERVICES_HUB_INTRO)}</p><p><a href="tel:+971525231028">Call +971 52 523 1028</a> <a href="https://wa.me/971525231028">WhatsApp us</a></p><h2>Our services</h2><ul>${SERVICES_HUB_TABLE.map((service) => `<li><a href="${esc(service.href)}">${esc(service.name)}</a></li>`).join('')}</ul><h2>Which service do I need?</h2><ul>${SERVICES_HUB_GUIDE.map((item) => `<li>${esc(item.need)} <a href="${esc(item.href)}">${esc(item.service)}</a></li>`).join('')}</ul><h2>Where we visit</h2><ul>${SERVICES_HUB_AREAS.map((item) => `<li>${esc(item.line)}</li>`).join('')}</ul><h2>How booking works</h2><ol>${SERVICES_HUB_BOOKING.map((step) => `<li>${esc(step)}</li>`).join('')}</ol><h2>FAQs</h2>${SERVICES_HUB_PAGE_FAQS.map((item, index) => `<h3>${index + 1}. ${esc(item.question)}</h3><p>${esc(item.answer)}</p>`).join('')}</main>`,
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

const homePage = {
  path: '/',
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  h1: HOME_H1,
  jsonLd: homepageJsonLd(),
  body: `<main><h1>${esc(HOME_H1)}</h1><p>${esc(HOME_HERO_SUBLINE)}</p><p><a href="/services/doctor-at-home">doctor at home in Dubai</a> <a href="/services/doctor-on-call">doctor on call Dubai</a> <a href="tel:+971525231028">Call +971 52 523 1028</a> <a href="https://wa.me/971525231028">WhatsApp us</a></p><h2>Our home healthcare services</h2><ul>${HOME_SERVICE_CARDS.map((card) => `<li><h3>${esc(card.title)}</h3><p>${esc(card.title)}: ${esc(card.text)}</p><p><a href="${esc(card.to)}">${esc(card.anchor)}</a></p></li>`).join('')}</ul><p><a href="/services">all home healthcare services</a></p><h2>How it works</h2><ol>${HOME_HOW_IT_WORKS.map((step) => `<li>${esc(step)}</li>`).join('')}</ol><h2>Who we help</h2><p>${esc(HOME_WHO_WE_HELP)}</p><p><a href="/services/doctor-at-hotel">doctor at hotel Dubai</a></p><h2>Where we visit</h2><ul>${HOME_AREAS.map((area) => `<li><a href="/services">${esc(area)}</a></li>`).join('')}</ul><h2>Why patients choose SIMS</h2><ul>${HOME_WHY_FACTS.map((fact) => `<li>${esc(fact)}</li>`).join('')}</ul><p><a href="/about">about SIMS and our DHA licence</a></p><h2>Frequently asked questions</h2>${HOME_PAGE_FAQS.map((item, index) => `<h3>${index + 1}. ${esc(item.question)}</h3><p>${esc(item.answer)}</p>`).join('')}</main>`,
};

const routes = [
  homePage,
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
  { path: '/pricing', title: `Prices | ${SITE_NAME}`, description: 'Starting prices for SIMS home healthcare in Dubai.', h1: 'Home Healthcare Prices in Dubai' },
  // Team pages: React fills the real title, copy and schema; these are fallbacks.
  { path: '/team', title: `Our clinical team | ${SITE_NAME}`, description: 'DHA-licensed SIMS clinicians in Dubai.', h1: 'Our Clinical Team in Dubai' },
  ...['shraddha-chandegara', 'dr-syeda-marsha-noor', 'dr-mamoona-fatima', 'rina-rathod', 'vivek-nayi'].map((slug) => ({
    path: `/team/${slug}`,
    title: `${slug} | ${SITE_NAME}`,
    description: 'DHA-licensed clinician at SIMS Home Healthcare Dubai.',
    h1: slug,
  })),
  ...Object.entries(LEGAL_PAGES).map(([slug, page]) => ({
    path: `/legal/${slug}`,
    title: `${page.title} | ${SITE_NAME}`,
    description: clipText(sectionsToPlainText(page.sections) || page.title),
    h1: page.title,
    body: crawl(page.title, clipText(sectionsToPlainText(page.sections) || page.title)),
  })),
];

const doctorAtHomePage = routes.find((page) => page.path === '/services/doctor-at-home');
if (doctorAtHomePage) {
  doctorAtHomePage.title = 'Doctor at Home Dubai: 24/7 DHA-Licensed Visits - SIMS';
  doctorAtHomePage.description =
    'Book a DHA-licensed doctor to visit your home, hotel or office in Dubai, 24/7. Call or WhatsApp SIMS Home Healthcare for non-emergency care.';
  doctorAtHomePage.h1 = 'Doctor at Home in Dubai: 24/7 DHA-Licensed Home Visits';
  doctorAtHomePage.body = crawl(
    doctorAtHomePage.h1,
    'SIMS Home Healthcare sends a DHA-licensed doctor to your home, hotel or office in Dubai for non-emergency care, 24 hours a day. Call or WhatsApp +971 52 523 1028, share your location and symptoms, and the team arranges the visit. The doctor usually arrives within 30–45 minutes, depending on your location in Dubai, and the team confirms the fee before dispatch. In an emergency, call 998.',
    [
      { href: '/services/doctor-on-call', title: '24/7 doctor on call' },
      { href: '/services/doctor-at-hotel', title: 'doctor at hotel in Dubai' },
      { href: '/services/lab-test-at-home', title: 'blood tests at home' },
      { href: '/services/iv-therapies', title: 'IV drip at home in Dubai' },
      { href: '/services/physiotherapy-at-home', title: 'physiotherapy at home' },
      { href: '/services/nursing-care-at-home', title: 'home nursing care' },
      { href: '/blog/home-doctor-visit-dubai-step-by-step-guide', title: 'step-by-step guide to a home doctor visit' },
      { href: '/blog/conditions-treated-doctor-at-home-dubai', title: 'conditions a home doctor can treat' },
      { href: '/about', title: 'our doctors and DHA licence' },
      { href: '/contact', title: 'contact SIMS' },
    ],
  );
}

const doctorAtHotelPage = routes.find((page) => page.path === '/services/doctor-at-hotel');
if (doctorAtHotelPage) {
  doctorAtHotelPage.title = 'Doctor at Hotel Dubai: 24/7 Hotel Room Visits - SIMS';
  doctorAtHotelPage.description =
    'A doctor can visit your Dubai hotel room for non-emergency care. Share your hotel and room number and call or WhatsApp SIMS. Available 24/7.';
  doctorAtHotelPage.h1 = 'Doctor at Your Hotel in Dubai: 24/7 Room Visits';
  doctorAtHotelPage.body = `<main><h1>${esc(doctorAtHotelPage.h1)}</h1><p>Feeling unwell on your trip? SIMS can send a DHA-licensed doctor to your hotel room in Dubai for non-emergency care. Call or WhatsApp +971 52 523 1028 with your hotel name, room number and a contact number. The doctor usually arrives within 30–45 minutes, depending on your hotel location in Dubai. For emergencies call 998.</p><p>Staying at a residence rather than a hotel? See our <a href="/services/doctor-at-home">doctor at home in Dubai</a>.</p><h2>Conditions We Treat at Your Hotel</h2><p>If samples are needed, we can arrange <a href="/services/lab-test-at-home">blood tests at your hotel</a>. If fluids are needed, ask about <a href="/services/iv-therapies">IV therapy at your hotel</a>. Staying in the Marina? Read about <a href="/blog/iv-therapy-at-hotel-dubai-marina">IV therapy at a Dubai Marina hotel</a>.</p><h2>How It Works – Doctor at Hotel in 3 Simple Steps</h2><p>Travelling in Dubai? Read about a <a href="/blog/doctor-at-hotel-dubai-for-tourists">doctor at hotel in Dubai for tourists</a>.</p><h2>Doctor at Hotel — Areas We Cover in Dubai</h2><p>See how care works as <a href="/blog/healthcare-at-your-doorstep-dubai-hotels-doctors-on-call">healthcare at your hotel doorstep</a>.</p><p>Or <a href="/contact">contact SIMS</a>.</p><h2>Doctor at Hotel Frequently Asked Questions</h2><h3>1. Is this service available at night or on holidays?</h3><p>Yes, SIMS doctors are available 24/7, including nights, weekends, and public holidays.</p><h3>2. Can you provide a medical report for my travel insurance claim?</h3><p>Yes, we provide a detailed medical report and invoice you can submit to your travel insurance provider for reimbursement.</p><h3>3. Can you treat food poisoning or travel sickness?</h3><p>Yes, our doctors regularly treat food poisoning, travel sickness, dehydration, and other common travel-related illnesses.</p><h3>4. Does SIMS Home Healthcare provide doctor visits to hotels in Dubai?</h3><p>Yes, SIMS Home Healthcare sends DHA-approved doctors directly to hotel rooms across Dubai, offering fast, private medical care for tourists, business travelers, and hotel guests without needing to leave the hotel.</p><h3>5. How quickly can a doctor reach my hotel?</h3><p>A doctor from SIMS Home Healthcare can usually reach your hotel in Dubai within 30-45 Minutes of booking, with priority dispatch for urgent medical situations.</p><h3>6. What common travel-related issues can a hotel doctor treat?</h3><p>A hotel doctor from SIMS Home Healthcare can treat food poisoning, jet lag-related issues, dehydration, fever, allergic reactions, minor injuries, and general illness, with medication prescribed and delivered if needed.</p><h3>7. Do I need travel insurance to book a hotel doctor visit?</h3><p>No, travel insurance is not required to book a hotel doctor visit with SIMS Home Healthcare, though guests with insurance may be able to claim reimbursement afterward depending on their provider.</p></main>`;
}

const labTestPage = routes.find((page) => page.path === '/services/lab-test-at-home');
if (labTestPage) {
  labTestPage.title = 'Lab Tests at Home Dubai: Blood Tests and Results - SIMS';
  labTestPage.description =
    'Book blood tests at home in Dubai. Trained staff collect samples and send them to DHA- and MOH-approved labs. Call or WhatsApp SIMS to arrange.';
  labTestPage.h1 = 'Lab Tests at Home in Dubai';
  labTestPage.body = `<main><h1>${esc(labTestPage.h1)}</h1><p>SIMS arranges blood and other lab tests at your home, hotel or office in Dubai. A trained nurse or phlebotomist visits at your chosen time, collects your samples and delivers them to accredited Labs. Results are sent by E-mail or WhatsApp within 12 to 24 Hours. Call or WhatsApp +971 52 523 1028.</p><h2>Types of Lab Tests You Can Book from Home</h2><p>For a wider screening, book a <a href="/services/health-checkup-at-home">health checkup at home</a>. Check hormone levels with <a href="/services/hormones-lab-test">hormone tests at home</a>. Review nutrient levels with <a href="/services/vitamin-minerals-test-at-home">vitamin and mineral tests</a>. Book <a href="/services/allergy-food-intolerance-test">allergy and food intolerance tests</a>. Arrange <a href="/services/semen-analysis">semen analysis at home</a>. Confirm pregnancy with a <a href="/services/beta-hcg-test-at-home">beta hCG pregnancy test</a>. Book discreet <a href="/std-test-at-home-dubai/">STD tests at home</a>. Book a confidential <a href="/services/hiv-test-at-home">HIV test at home</a>. For prenatal screening, see the <a href="/services/nipt-test-at-home">NIPT test at home</a>. For identity or relationship testing, see the <a href="/services/dna-test-at-home">DNA test at home</a>.</p><h2>Lab at Home in 3 Easy Steps</h2><p>Read <a href="/blog/at-home-blood-tests-dubai-lab-quality-diagnostics">how home blood testing works</a>.</p><h2>Preparation, fasting, sample handling and results</h2><p>Tell us the test you need, your location, and your preferred time. Keep your Emirates ID or passport available if the laboratory asks for identification.</p><p>If your test needs fasting, such as glucose or a lipid profile, avoid food and all drinks except plain water for 8 to 12 hours before collection. An early morning visit lets you eat soon after the sample is taken.</p><p>A trained nurse or phlebotomist collects the sample with sterile equipment. Samples are then sent to DHA- and MOH-approved laboratories for testing.</p><p>Results are sent by email or WhatsApp, usually within 12 to 24 hours. The timing can vary by test. NIPT results are usually available in 5 to 7 working days.</p><p>If you also need a consultation, book a <a href="/services/doctor-at-home">doctor at home in Dubai</a>.</p><p>Read more about <a href="/blog/lab-tests-at-home-dubai-fast-accurate-convenient">lab tests at home in Dubai</a>.</p><p>Before collection, read the <a href="/blog/blood-test-preparation-dubai-fasting-guide">blood test preparation guide</a>.</p><h2>Lab Test at Home Frequently Asked Questions</h2><h3>1. What is a Lab at Home service in Dubai?</h3><p>Lab at Home is a convenient healthcare service that allows you to get blood tests and diagnostics done without visiting a clinic. A DHA-certified medical professional comes to your home, hotel, or office to collect your sample, which is then processed in a licensed lab. Reports are delivered digitally, usually within 12–24 hours.</p><h3>2. Who can benefit from a Lab at Home service?</h3><p>This service is perfect for seniors or patients with limited mobility, busy professionals, parents, tourists, and anyone seeking privacy and convenience.</p><h3>3. Can I book a Lab at Home test to my hotel or office in Dubai?</h3><p>Yes. Samples can be collected from a hotel, office, or another location across Dubai.</p><h3>4. What types of lab tests can I request from home?</h3><p>Tests include CBC, vitamin D, B12, iron, diabetes, thyroid, liver and kidney function, COVID-19 PCR, lipid profiles, full body checkups, and hormone and allergy panels.</p><h3>5. Are the results accurate and reliable?</h3><p>Samples are processed in DHA/MOH-approved laboratories using the same standards as hospitals.</p><h3>6. How long does it take to get the results?</h3><p>Most test results are delivered within 12 to 24 hours, depending on the type of test, by email or WhatsApp.</p><h3>7. Is the Lab at Home service available 24/7?</h3><p>Yes. Tests can be scheduled any day of the week, including weekends and holidays.</p><h3>8. Is the service safe and hygienic?</h3><p>Yes. Medical professionals follow strict hygiene protocols using sterilized equipment and PPE during every visit.</p></main>`;
}

const appendMainLink = (pagePath, sentence) => {
  const page = routes.find((item) => item.path === pagePath);
  if (!page) return;
  if (!page.body) page.body = crawl(page.h1, page.description);
  if (!page.body.includes('/services/lab-test-at-home')) {
    page.body = page.body.replace('</main>', `${sentence}</main>`);
  }
};

[
  '/services/nipt-test-at-home',
  '/services/dna-test-at-home',
  '/services/hiv-test-at-home',
  '/services/semen-analysis',
  '/services/hormones-lab-test',
  '/services/allergy-food-intolerance-test',
  '/services/beta-hcg-test-at-home',
  '/services/vitamin-minerals-test-at-home',
].forEach((pagePath) => {
  appendMainLink(
    pagePath,
    '<p>See every home test on our <a href="/services/lab-test-at-home">lab tests at home</a> page.</p>',
  );
});
appendMainLink(
  STD_TEST_PAGE.path,
  '<p>See all home tests on our <a href="/services/lab-test-at-home">lab tests at home</a> page.</p>',
);
appendMainLink(
  '/blog/at-home-blood-tests-dubai-lab-quality-diagnostics',
  '<p>Book collection through our <a href="/services/lab-test-at-home">lab tests at home in Dubai</a> page.</p>',
);
appendMainLink(
  '/blog/lab-tests-at-home-dubai-fast-accurate-convenient',
  '<p>SIMS Home Healthcare makes it easy with <a href="/services/lab-test-at-home">lab tests at home in Dubai</a>.</p>',
);

const bloodTestPrepPage = routes.find(
  (page) => page.path === '/blog/blood-test-preparation-dubai-fasting-guide',
);
if (bloodTestPrepPage) {
  const prepPost = {
    slug: 'blood-test-preparation-dubai-fasting-guide',
    title: 'Before Your Blood Test in Dubai: Fasting, Timing and 7 Mistakes That Can Affect Results',
    author: 'Dr. Syeda Marsha Noor',
    authorCredential: 'General Practitioner, DHA License 20210786-004',
    reviewer: 'Shraddha Chandegara',
    reviewerCredential: 'Medical Director, DHA Professional License 68816393-002',
    date: 'December 31, 2026',
    category: 'Lab Tests',
  };
  bloodTestPrepPage.jsonLd = blogPostingJsonLd({
    post: prepPost,
    path: bloodTestPrepPage.path,
    articleBody: sectionsToPlainText(BLOOD_TEST_PREPARATION_DUBAI_ARTICLE),
    description: bloodTestPrepPage.description,
    faqs: BLOOD_TEST_PREPARATION_DUBAI_FAQS,
  });
  bloodTestPrepPage.body = `<main><h1>${esc(bloodTestPrepPage.h1)}</h1><p>Written by ${esc(prepPost.author)}, ${esc(prepPost.authorCredential)}. Reviewed by ${esc(prepPost.reviewer)}, ${esc(prepPost.reviewerCredential)}. ${esc(prepPost.date)}.</p><figure><img alt="DHA nurse preparing blood test sample at home in Dubai" /></figure>${BLOOD_TEST_PREPARATION_DUBAI_ARTICLE.map(blogSectionHtml).join('')}<h2>Blood Test Preparation FAQs</h2>${BLOOD_TEST_PREPARATION_DUBAI_FAQS.map((item) => `<h3>${esc(item.question)}</h3><p>${esc(item.answer)}</p>`).join('')}</main>`;
}

const doctorOnCallPage = routes.find((page) => page.path === '/services/doctor-on-call');
if (doctorOnCallPage) {
  doctorOnCallPage.title = 'Doctor on Call Dubai: 24/7 Urgent Home Visits - SIMS';
  doctorOnCallPage.description =
    'Need a doctor tonight? SIMS sends a DHA-licensed doctor on call to your Dubai home, hotel or office, 24/7. Call or WhatsApp now.';
  doctorOnCallPage.h1 = 'Doctor on Call in Dubai: 24/7 Urgent Non-Emergency Visits';
  doctorOnCallPage.body = crawl(
    doctorOnCallPage.h1,
    'If you or a family member is unwell at night, at the weekend or on a public holiday, SIMS can send a DHA-licensed doctor to your home, hotel or office in Dubai. Call or WhatsApp +971 52 523 1028. Doctor on call visits are for non-emergency illness; for chest pain, severe breathing difficulty or loss of consciousness call 998.',
    [
      { href: '/services/doctor-at-home', title: 'doctor at home in Dubai' },
      { href: '/services/doctor-at-hotel', title: 'doctor at hotel' },
      { href: '/services/lab-test-at-home', title: 'home blood tests' },
      {
        href: '/blog/doctor-on-call-in-dubai-fast-reliable-healthcare-at-your-doorstep',
        title: 'how doctor on call works in Dubai',
      },
      { href: '/contact', title: 'call or WhatsApp us' },
    ],
  );
}

// Render each route with the real React app. If one fails, that route keeps
// the simple crawl body and the build reports it, so nothing ships blank.
const ssrEntry = path.join(root, 'dist-ssr', 'entry-server.js');
const ssrModule = await import(pathToFileURL(ssrEntry).href);
const { render } = ssrModule;
const ssrFailed = [];
for (const page of routes) {
  if (!page.body) page.body = crawl(page.h1, page.description);
  try {
    const { html, seo } = await render(page.path);
    if (/<h1[\s>]/.test(html)) {
      page.ssrHtml = html;
      page.seo = seo;
    } else ssrFailed.push(`${page.path} (no h1)`);
  } catch (error) {
    ssrFailed.push(`${page.path} (${error.message})`);
  }
  writeRoute(shell, page);
}
const llms = writeLlmsFiles({
  data: ssrModule,
  renderedPaths: new Set(routes.filter((page) => page.ssrHtml).map((page) => page.path)),
  root,
  dist,
});
console.log(`llms.txt: ${llms.words} words, ${llms.services} services, ${llms.areas} areas, ${llms.team} clinicians; ard.json synced`);
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });

// Every clinical page needs the 998 disclaimer and a medical review block.
const isClinical = (p) => /^\/(services\/[^/]+|blog\/[^/]+|std-test-at-home-dubai|doctor-on-call-[^/]+)\/?$/.test(p);
const clinical = routes.filter((page) => isClinical(page.path) && page.ssrHtml);
const noDisclaimer = clinical.filter((page) => !page.ssrHtml.includes('998')).map((page) => page.path);
const noReview = clinical.filter((page) => !/Medically reviewed by/.test(page.ssrHtml)).map((page) => page.path);
if (noDisclaimer.length) console.warn(`prerender: ${noDisclaimer.length} clinical page(s) without the 998 disclaimer:\n  ${noDisclaimer.join('\n  ')}`);
if (noReview.length) console.warn(`prerender: ${noReview.length} of ${clinical.length} clinical pages have no confirmed medical review yet (add them to src/data/medicalReviews.js).`);
if (ssrFailed.length) console.warn(`prerender: fell back to crawl body for ${ssrFailed.length} route(s):\n  ${ssrFailed.join('\n  ')}`);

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
  [!blogFile.replace(/<script[\s\S]*?<\/script>/g, '').includes('Doctor on call'), 'blog capitalisation'],
];
// robots.txt must keep the AI search bots allowed, list the sitemap, and never block money pages.
const robots = fs.readFileSync(path.join(dist, 'robots.txt'), 'utf8');
const disallowed = [...robots.matchAll(/^\s*Disallow:\s*(\S+)/gim)].map(([, rule]) => rule);
const blocksPath = (p) => disallowed.some((rule) => rule === '/' || p.startsWith(rule));
checks.push(
  ...['OAI-SearchBot', 'PerplexityBot', 'Claude-SearchBot'].map((bot) => [
    new RegExp(`User-agent:\\s*${bot}\\s*\\n\\s*Allow:\\s*/\\s*$`, 'im').test(robots),
    `robots.txt allows ${bot}`,
  ]),
  [robots.includes(`Sitemap: ${SITE_URL}/sitemap_index.xml`), 'robots.txt lists the sitemap'],
  [!['/services/doctor-at-home', '/blog/iv-drip-at-home-dubai', '/std-test-at-home-dubai/', '/team', '/doctor-on-call-jvc'].some(blocksPath), 'robots.txt blocks no money page'],
);
// Every confirmed price in a service page's quick facts table must appear on /pricing.
const pricingHtml = routes.find((page) => page.path === '/pricing')?.ssrHtml || '';
const quickFactPrice = (html) => html.replace(/<!-- -->/g, '').match(/>Price from<\/th><td[^>]*>(AED [\d,]+)/)?.[1];
const priceMismatch = routes
  .filter((page) => page.ssrHtml && /^\/(services\/|std-test)/.test(page.path))
  .map((page) => [page.path, quickFactPrice(page.ssrHtml)])
  .filter(([, price]) => price && !pricingHtml.includes(`From ${price}`));
checks.push([pricingHtml.includes('<h1') && !priceMismatch.length, `pricing page matches service prices${priceMismatch.length ? `: ${priceMismatch.map(([p, v]) => `${p} ${v}`).join(', ')}` : ''}`]);
// Area pages must not be doorway duplicates: compare each pair's own copy (word 3-grams).
const areaText = (a) =>
  [a.intro, a.dispatch, a.accessTip, ...(a.groups || []).flatMap((g) => g.items), ...(a.faqs || []).flatMap((f) => [f.question, f.answer])]
    .join(' ')
    .toLowerCase()
    .replaceAll(a.name.toLowerCase(), '')
    .replaceAll((a.shortName || a.name).toLowerCase(), '');
const shingles = (text) => {
  const words = text.split(/[^a-z0-9]+/).filter(Boolean);
  return new Set(words.slice(0, -2).map((_, i) => words.slice(i, i + 3).join(' ')));
};
const areaSets = ssrModule.doctorOnCallAreas.map((a) => [a.slug, shingles(areaText(a))]);
const similarAreas = [];
areaSets.forEach(([slugA, setA], i) =>
  areaSets.slice(i + 1).forEach(([slugB, setB]) => {
    const shared = [...setA].filter((x) => setB.has(x)).length;
    const score = shared / Math.min(setA.size, setB.size);
    if (score > 0.35) similarAreas.push(`${slugA} ~ ${slugB} (${Math.round(score * 100)}%)`);
  }),
);
checks.push([!similarAreas.length, `area pages have unique copy${similarAreas.length ? `: ${similarAreas.join(', ')}` : ''}`]);
const failed = checks.filter(([ok]) => !ok).map(([, label]) => label);
if (failed.length) {
  console.error(`prerender checks failed: ${failed.join(', ')}`);
  process.exit(1);
}

console.log(`prerender: ${routes.length} routes + 404.html (home title stays ${HOME_TITLE}; home description ${HOME_DESCRIPTION.length} chars)`);
