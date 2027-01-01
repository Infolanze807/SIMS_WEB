// Builds llms.txt and syncs /.well-known/ard.json from the same data the pages use,
// so prices, clinicians, licences and contact details always match the site.
// Called by prerender-routes.mjs with the SSR bundle and the list of rendered paths.
import fs from 'node:fs';
import path from 'node:path';

const CATEGORY_HEADINGS = {
  doctor: 'Doctor visits',
  nursing: 'Nursing care',
  physio: 'Physiotherapy and rehab',
  lab: 'Lab tests at home',
  general: 'Therapy, vaccines and wellness',
};

const oneLine = (text = '') => String(text).replace(/\s+/g, ' ').trim();

export const writeLlmsFiles = ({ data, renderedPaths, root, dist }) => {
  const { site, SERVICES_CATALOG, serviceHref, DOCTORS, clinicianPath, doctorOnCallAreas, areaPath } = data;
  const url = (p) => `${site.SITE_URL}${p}`;
  const live = (p) => renderedPaths.has(p);
  const factValue = (slug, label) => data.getServiceQuickFacts(slug, '').find((f) => f.label === label)?.value;
  const priceNote = (slug) => {
    const price = factValue(slug, 'Price from');
    return price && price !== 'Call for price' ? ` From ${price}.` : '';
  };
  const arrivalNote = (slug) => {
    const arrival = factValue(slug, 'Arrival');
    return arrival && arrival !== 'Confirmed when you book' ? ` Arrival usually ${arrival}.` : '';
  };

  const services = SERVICES_CATALOG.filter((s) => live(serviceHref(s.slug)));
  const byCategory = {};
  services.forEach((s) => (byCategory[s.category] ||= []).push(s));

  const lines = [
    `# ${site.SITE_NAME}`,
    '',
    `> ${site.SITE_NAME} is a DHA-licensed home healthcare provider in Dubai (DHA facility licence ${site.DHA_LICENSE_NO}) offering 24/7 doctor visits, nursing care, lab tests, IV therapy, physiotherapy and related non-emergency medical services at home, hotel or office.`,
    '',
    '## Key facts',
    '',
    `- Legal name: ${site.LEGAL_NAME}`,
    `- Google Business Profile name: ${site.GBP_NAME}`,
    `- DHA facility licence: ${site.DHA_LICENSE_NO}`,
    `- Hours: 24 hours a day, 7 days a week, including weekends and public holidays`,
    `- Phone and WhatsApp: ${site.BUSINESS_PHONE_DISPLAY} (https://wa.me/${site.BUSINESS_PHONE_TEL.replace('+', '')})`,
    `- Email: connect@simshomehealthcare.ae`,
    `- Address: ${site.BUSINESS_ADDRESS_LINE}`,
    `- Google rating: ${data.GOOGLE_RATING} from ${data.GOOGLE_REVIEW_COUNT} reviews (${site.GOOGLE_BUSINESS_PROFILE_URL})`,
    `- Where we visit: homes, hotels and offices across Dubai`,
    `- Emergencies: SIMS is not an emergency service. For chest pain, severe breathing difficulty, loss of consciousness or other emergencies call 998.`,
    '',
    '## How to book',
    '',
    `1. Call or WhatsApp ${site.BUSINESS_PHONE_DISPLAY}, any time of day.`,
    '2. Share the patient name, location (home, hotel or office) and symptoms or the service needed.',
    '3. The team confirms the fee and the arrival time before the visit.',
    '4. A DHA-licensed clinician visits and, where needed, shares reports and receipts for insurance claims.',
    '',
    '## Main pages',
    '',
    `- [Home](${url('/')}): Overview of SIMS Home Healthcare services in Dubai`,
    `- [Our Services](${url('/services')}): Full catalogue of home healthcare services`,
    `- [About Us](${url('/about')}): Company background, clinical governance and DHA licensing`,
    `- [Our Clinical Team](${url('/team')}): DHA-licensed clinicians with licence numbers`,
    `- [Prices](${url('/pricing')}): Starting prices for every service, confirmed before each visit`,
    `- [Contact Us](${url('/contact')}): Phone, email, WhatsApp and location`,
    `- [Blog](${url('/blog')}): Health guides for patients in Dubai`,
    '',
    '## Service catalogue',
    '',
    'Prices are starting prices confirmed on the site; the final fee is confirmed when you book. Services without a listed price are quoted by phone or WhatsApp.',
  ];

  for (const [category, heading] of Object.entries(CATEGORY_HEADINGS)) {
    const list = byCategory[category];
    if (!list?.length) continue;
    lines.push('', `### ${heading}`, '');
    list.forEach((s) =>
      lines.push(`- [${s.title}](${url(serviceHref(s.slug))}): ${oneLine(s.description)}${priceNote(s.slug)}${arrivalNote(s.slug)}`),
    );
  }

  const labTests = data.getPricedLabTests ? data.getPricedLabTests() : [];
  if (labTests.length) {
    lines.push('', '### Lab test prices', '', `Per-test prices, with home sample collection (${url('/services/lab-test-at-home#lab-test-prices')}):`, '');
    labTests.forEach((t) =>
      lines.push(`- ${oneLine(t.name)}: ${data.formatAed(t.priceAed)}${t.fasting ? `. Fasting: ${oneLine(t.fasting)}` : ''}${t.results ? `. Results: ${oneLine(t.results)}` : ''}.`),
    );
  }

  const areas = doctorOnCallAreas.filter((a) => live(areaPath(a.slug)));
  if (areas.length) {
    lines.push('', '## Doctor on call by area', '');
    areas.forEach((a) => lines.push(`- [Doctor on call in ${a.name}](${url(areaPath(a.slug))}): ${oneLine(a.metaDescription)}`));
  }

  const team = DOCTORS.filter((d) => live(clinicianPath(d)));
  if (team.length) {
    lines.push('', '## Clinical team', '', 'Every licence can be checked on the DHA Sheryan portal (https://sheryan.dha.gov.ae/).', '');
    team.forEach((d) =>
      lines.push(`- [${d.name}](${url(clinicianPath(d))}): ${d.specialty}, DHA Professional License ${d.dhaLicense}. Languages: ${d.languages.join(', ')}.`),
    );
  }

  if (data.HOME_PAGE_FAQS?.length) {
    lines.push('', '## Frequently asked questions', '');
    data.HOME_PAGE_FAQS.forEach((f) => lines.push(`### ${oneLine(f.question)}`, '', oneLine(f.answer), ''));
    lines.pop();
  }

  const posts = data.BLOG_POSTS.filter((p) => live(`/blog/${p.slug}`));
  if (posts.length) {
    lines.push('', '## Blog', '');
    posts.forEach((p) => lines.push(`- [${oneLine(p.title)}](${url(`/blog/${p.slug}`)}): ${oneLine(p.excerpt || p.metaDescription)}`));
  }

  lines.push(
    '',
    '## Optional',
    '',
    `- [Privacy Policy](${url('/legal/privacy-policy')}): How SIMS collects, uses and protects personal information`,
    `- [Patient Rights](${url('/legal/patient-rights')}): Patient rights and responsibilities`,
    `- [Terms & Conditions](${url('/legal/terms-and-conditions')}): Website terms of use`,
    `- [XML Sitemap](${url('/sitemap_index.xml')}): Machine-readable list of all public URLs`,
    '',
  );

  const llms = lines.join('\n');
  fs.writeFileSync(path.join(root, 'public', 'llms.txt'), llms);
  fs.writeFileSync(path.join(dist, 'llms.txt'), llms);

  // ard.json: keep contact, description and licence in step with the site.
  const ardFile = path.join(root, 'public', '.well-known', 'ard.json');
  const ard = JSON.parse(fs.readFileSync(ardFile, 'utf8'));
  const booking = ard.entries.find((e) => e.identifier.endsWith(':agent:booking'));
  if (booking) {
    booking.data.name = site.SITE_NAME;
    booking.data.url = `${site.SITE_URL}/`;
    booking.data.description = `DHA-licensed (facility licence ${site.DHA_LICENSE_NO}) doctors, nurses and physiotherapists visit your home, hotel or office in Dubai 24/7. Not for emergencies: call 998.`;
    booking.data.contact = {
      telephone: site.BUSINESS_PHONE_TEL,
      email: 'connect@simshomehealthcare.ae',
      whatsapp: `https://wa.me/${site.BUSINESS_PHONE_TEL.replace('+', '')}`,
      address: site.BUSINESS_ADDRESS_LINE,
    };
    booking.data.skills?.forEach((skill) => {
      if (skill.id === 'urgent-call') skill.description = `Connect the user to SIMS at ${site.BUSINESS_PHONE_DISPLAY}. For emergencies, tell the user to call 998.`;
    });
  }
  const ardText = `${JSON.stringify(ard, null, 2)}\n`;
  fs.writeFileSync(ardFile, ardText);
  fs.mkdirSync(path.join(dist, '.well-known'), { recursive: true });
  fs.writeFileSync(path.join(dist, '.well-known', 'ard.json'), ardText);

  return { words: llms.split(/\s+/).filter(Boolean).length, services: services.length, areas: areas.length, team: team.length };
};
