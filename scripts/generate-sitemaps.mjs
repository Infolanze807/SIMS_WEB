// Splits public/sitemap.xml (the master list you edit) into a sitemap index plus
// one sitemap per content type, with an XSL stylesheet so they read nicely in a browser:
//   /sitemap_index.xml   -> page-sitemap.xml, service-sitemap.xml, post-sitemap.xml
// Runs automatically before `npm run build` (prebuild). Run by hand: node scripts/generate-sitemaps.mjs
import fs from 'node:fs';
import path from 'node:path';

const publicDir = path.join(process.cwd(), 'public');
const SITE_URL = 'https://www.simshomehealthcare.ae';
const master = fs.readFileSync(path.join(publicDir, 'sitemap.xml'), 'utf8');

const urls = [...master.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, block]) => {
  const tag = (name) => block.match(new RegExp(`<${name}>([^<]*)</${name}>`))?.[1]?.trim();
  return { loc: tag('loc'), lastmod: tag('lastmod'), changefreq: tag('changefreq'), priority: tag('priority') };
});

const groups = {
  'page-sitemap.xml': urls.filter((u) => !/\/(services|blog)\/[^/]+$/.test(u.loc)),
  'service-sitemap.xml': urls.filter((u) => /\/services\/[^/]+$/.test(u.loc)),
  'post-sitemap.xml': urls.filter((u) => /\/blog\/[^/]+$/.test(u.loc)),
};

const STYLESHEET = '<?xml-stylesheet type="text/xsl" href="/main-sitemap.xsl"?>';
const latest = (list) => list.map((u) => u.lastmod).filter(Boolean).sort().at(-1);

const urlset = (list) =>
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    STYLESHEET,
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...list.map((u) =>
      [
        '  <url>',
        `    <loc>${u.loc}</loc>`,
        u.lastmod && `    <lastmod>${u.lastmod}</lastmod>`,
        u.changefreq && `    <changefreq>${u.changefreq}</changefreq>`,
        u.priority && `    <priority>${u.priority}</priority>`,
        '  </url>',
      ].filter(Boolean).join('\n'),
    ),
    '</urlset>',
    '',
  ].join('\n');

for (const [file, list] of Object.entries(groups)) {
  fs.writeFileSync(path.join(publicDir, file), urlset(list));
}

const index = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  STYLESHEET,
  '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...Object.entries(groups)
    .filter(([, list]) => list.length)
    .map(([file, list]) =>
      [
        '  <sitemap>',
        `    <loc>${SITE_URL}/${file}</loc>`,
        latest(list) && `    <lastmod>${latest(list)}</lastmod>`,
        '  </sitemap>',
      ].filter(Boolean).join('\n'),
    ),
  '</sitemapindex>',
  '',
].join('\n');
fs.writeFileSync(path.join(publicDir, 'sitemap_index.xml'), index);

console.log(
  `sitemaps: ${Object.entries(groups).map(([f, l]) => `${f} (${l.length})`).join(', ')} + sitemap_index.xml`,
);
