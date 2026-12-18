// Builds public/llms.txt from scripts/llms.template.txt, filling {{tokens}} from src/seo/facts.js
// and from the site's own data (services, areas, clinicians, money-page answers, blog posts), so
// llms.txt always lists what the site shows. Also keeps the contact details in
// public/.well-known/ard.json in step with facts.js.
// Runs automatically before `npm run build` (prebuild). Run by hand: node scripts/generate-llms.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { FACTS, aed } from '../src/seo/facts.js';
import { getMoneyPage } from '../src/data/moneyPages.js';
import { serviceHref } from '../src/data/servicePaths.js';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataDir = path.join(root, 'src', 'data');
const price = (value) => (value == null ? 'price on enquiry' : aed(value));
const url = (p) => `${FACTS.website.replace(/\/$/, '')}${p}`;

// The data files import images, so Node cannot import them: read their fields as text instead.
const field = (block, name) => {
  const match = block.match(new RegExp(`${name}:\\s*(?:\\n\\s*)?'((?:\\\\'|[^'])*)'`));
  return match ? match[1].replace(/\\'/g, "'") : '';
};
const blocks = (file, marker) =>
  fs
    .readFileSync(path.join(dataDir, file), 'utf8')
    .split(/\n {2}\{/)
    .filter((block) => block.includes(marker) && !/^\s*\/\//.test(block.trimStart().split('\n')[0]));

const services = blocks('servicesCatalog.js', 'category:')
  .map((block) => ({ slug: field(block, 'slug'), title: field(block, 'title') }))
  .filter((s) => s.slug && s.title && !['home-visit-doctor', 'doctor-at-home'].includes(s.slug));

const areas = blocks('doctorOnCallAreas.js', 'metaTitle:')
  .map((block) => ({ slug: field(block, 'slug'), name: field(block, 'name') }))
  .filter((a) => a.slug && a.name);

const clinicians = blocks('doctors.js', 'dhaLicense:')
  .map((block) => ({
    id: field(block, 'id'),
    name: field(block, 'name'),
    specialty: field(block, 'specialty'),
    license: field(block, 'dhaLicense'),
    languages: (block.match(/languages:\s*\[([^\]]*)\]/)?.[1] || '').replace(/'/g, '').trim(),
  }))
  .filter((c) => c.id && c.name);

const posts = blocks('blogPosts.js', 'excerpt:')
  .map((block) => ({ slug: field(block, 'slug'), title: field(block, 'title') }))
  .filter((p) => p.slug && p.title);

const MONEY_SLUGS = ['doctor-on-call', 'nursing-care-at-home', 'iv-therapies', 'lab-test-at-home', 'physiotherapy-at-home', 'doctor-at-hotel'];
const titleOf = (slug) => services.find((s) => s.slug === slug)?.title || slug;

const pricingList = [
  `- Doctor home visit (Doctor on Call): from ${price(FACTS.prices.doctorVisitFrom)}`,
  `- Physiotherapy at home: ${price(FACTS.prices.physioBasic)} (basic) or ${price(FACTS.prices.physioAdvanced)} (advanced) per session`,
  `- STD test at home: ${price(FACTS.prices.stdTestFrom)} to ${price(FACTS.prices.stdTestTo)} per package`,
  `- IV drips: ${price(FACTS.prices.ivDripFrom)}`,
  '- Nursing, lab tests, doctor at hotel and all other services: price on enquiry',
  `- Full price table: ${url('/pricing')}`,
].join('\n');

const moneyFaqs = MONEY_SLUGS.map((slug) => {
  const page = getMoneyPage(slug);
  const answers = page.questions.map((q) => `- ${q.question} ${q.answer}`).join('\n');
  return `### ${titleOf(slug)} (${url(serviceHref(slug))})\n\n${answers}`;
}).join('\n\n');

const areasList = areas.map((a) => `- [Doctor on Call ${a.name}](${url(`/doctor-on-call-${a.slug}`)})`).join('\n');

const cliniciansList = clinicians
  .map((c) => `- [${c.name}](${url(`/team/${c.id}`)}): ${c.specialty}, DHA professional licence ${c.license}${c.languages ? `; languages: ${c.languages}` : ''}`)
  .join('\n');

const blogList = posts.map((p) => `- [${p.title}](${url(`/blog/${p.slug}`)})`).join('\n');

const tokens = {
  name: FACTS.name,
  phoneDisplay: FACTS.phoneDisplay,
  email: FACTS.email,
  website: FACTS.website,
  addressLine: FACTS.address.line,
  hours: FACTS.hours,
  dhaLicense: FACTS.dhaLicense,
  rating: FACTS.rating,
  reviewCount: FACTS.reviewCount,
  googleProfileUrl: FACTS.googleProfileUrl,
  doctorArrival: FACTS.doctorArrival,
  pricingList,
  moneyFaqs,
  areasList,
  cliniciansList,
  blogList,
  ...Object.fromEntries(Object.entries(FACTS.prices).map(([key, value]) => [key, price(value)])),
};

const template = fs.readFileSync(path.join(root, 'scripts', 'llms.template.txt'), 'utf8');
let body = template
  .split('\n')
  .filter((line) => !line.startsWith('# Template for') && !line.startsWith('# {{tokens}}'))
  .join('\n')
  .replace(/\{\{(\w+)\}\}/g, (match, key) => {
    if (!(key in tokens)) throw new Error(`llms.template.txt: unknown token ${match}`);
    return String(tokens[key]);
  });

// Every service page must be listed: add any the template's grouped lists miss.
const missing = services.filter((s) => !body.includes(url(serviceHref(s.slug))));
if (missing.length) {
  body = body.replace(
    '\n## Doctor on call by area',
    `\n## Other services\n\n${missing.map((s) => `- [${s.title}](${url(serviceHref(s.slug))})`).join('\n')}\n\n## Doctor on call by area`,
  );
}

fs.writeFileSync(path.join(root, 'public', 'llms.txt'), body);

// ard.json: keep the booking agent's contact details equal to facts.js.
const ardPath = path.join(root, 'public', '.well-known', 'ard.json');
const ard = JSON.parse(fs.readFileSync(ardPath, 'utf8'));
const digits = FACTS.phoneTel.replace(/\D/g, '');
for (const entry of ard.entries) {
  if (!entry.data) continue;
  entry.data.name = FACTS.name;
  entry.data.url = `${FACTS.website.replace(/\/$/, '')}/`;
  if (entry.data.contact) {
    entry.data.contact.telephone = FACTS.phoneTel;
    entry.data.contact.email = FACTS.email;
    entry.data.contact.whatsapp = `https://wa.me/${digits}`;
  }
  for (const skill of entry.data.skills || []) {
    if (skill.id === 'urgent-call') skill.description = `Connect the user to SIMS urgent care at ${FACTS.phoneDisplay}.`;
  }
}
fs.writeFileSync(ardPath, `${JSON.stringify(ard, null, 2)}\n`);

const words = body.split(/\s+/).filter(Boolean).length;
console.log(`llms.txt generated from facts.js and site data (${words} words, ${services.length} services, ${areas.length} areas); ard.json synced`);
