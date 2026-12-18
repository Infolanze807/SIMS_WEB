// Builds public/llms.txt from scripts/llms.template.txt, filling {{tokens}} from src/seo/facts.js.
// Runs automatically before `npm run build` (prebuild). Run by hand: node scripts/generate-llms.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { FACTS, aed } from '../src/seo/facts.js';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const price = (value) => (value == null ? 'price on enquiry' : aed(value));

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
  ...Object.fromEntries(Object.entries(FACTS.prices).map(([key, value]) => [key, price(value)])),
};

const template = fs.readFileSync(path.join(root, 'scripts', 'llms.template.txt'), 'utf8');
const body = template
  .split('\n')
  .filter((line) => !line.startsWith('# Template for') && !line.startsWith('# {{tokens}}'))
  .join('\n')
  .replace(/\{\{(\w+)\}\}/g, (match, key) => {
    if (!(key in tokens)) throw new Error(`llms.template.txt: unknown token ${match}`);
    return String(tokens[key]);
  });

fs.writeFileSync(path.join(root, 'public', 'llms.txt'), body);
console.log('llms.txt generated from facts.js');
