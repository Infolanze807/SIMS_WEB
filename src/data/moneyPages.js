// At-a-glance table (Task 7) and question headings (Task 8) for the six money pages.
// Every value comes from src/seo/facts.js or from the page's own content (its coverage
// list): nothing here is a new claim. Prices appear only where facts.js has a confirmed one.
import { FACTS, aed, servicePriceFrom } from '../seo/facts.js';

const WHATSAPP_URL = `https://wa.me/${FACTS.phoneTel.replace(/\D/g, '')}`;

const MONEY_PAGES = {
  'doctor-on-call': {
    service: 'a doctor on call',
    serviceTitle: 'Doctor on call',
    clinician: 'doctor',
    what: 'A DHA-licensed doctor visit for urgent, non-emergency illness, day or night',
    where: 'Your home, hotel or office anywhere in Dubai',
  },
  'nursing-care-at-home': {
    service: 'a nurse at home',
    serviceTitle: 'Nurse at home',
    clinician: 'nurse',
    what: 'Nursing care at home from a DHA-licensed nurse, for recovery, elderly support and ongoing needs',
    where: 'Your home, hotel or office anywhere in Dubai',
  },
  'iv-therapies': {
    service: 'IV therapy at home',
    serviceTitle: 'IV therapy at home',
    clinician: 'nurse',
    what: 'IV drips for hydration, recovery, energy and immunity, given by a DHA-licensed nurse after a suitability check',
    where: 'Your home, hotel or office anywhere in Dubai',
  },
  'lab-test-at-home': {
    service: 'a lab test at home',
    serviceTitle: 'Lab test at home',
    clinician: 'phlebotomist',
    what: 'Blood and sample collection at home, tested in DHA-approved labs, with digital reports',
    where: 'Your home, hotel or office anywhere in Dubai',
  },
  'physiotherapy-at-home': {
    service: 'physiotherapy at home',
    serviceTitle: 'Physiotherapy at home',
    clinician: 'physiotherapist',
    what: 'One-on-one physiotherapy sessions at home for pain, mobility, sports injuries and rehab',
    where: 'Your home, hotel or office anywhere in Dubai',
  },
  'doctor-at-hotel': {
    service: 'a doctor at your hotel',
    serviceTitle: 'Doctor at hotel',
    clinician: 'doctor',
    what: 'A DHA-licensed doctor visit to your hotel room for illness or injury during your stay',
    where: 'Your hotel room or serviced apartment anywhere in Dubai',
  },
};

const listToText = (items) =>
  items.length > 1 ? `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}` : items[0] || '';

const lowerFirst = (text) => text.charAt(0).toLowerCase() + text.slice(1);

export const getMoneyPage = (slug, coverage = []) => {
  const page = MONEY_PAGES[slug];
  if (!page) return null;
  const price = servicePriceFrom(slug);
  const priceText = price ? `From ${aed(price)}` : 'Price on enquiry';
  const examples = coverage
    .filter((item) => typeof item === 'string')
    .slice(0, 4)
    .map((item) => lowerFirst(item.replace(/\s*[–-].*$/, '').trim()));

  const rows = [
    { label: 'What', value: page.what },
    { label: 'Where', value: page.where },
    { label: 'Price', value: priceText },
    { label: 'Arrival', value: `Usually within ${FACTS.doctorArrival} of booking` },
    { label: 'Hours', value: FACTS.hours },
    { label: 'Licence', value: `DHA facility licence ${FACTS.dhaLicense}` },
    { label: 'Booking', value: `Call or WhatsApp ${FACTS.phoneDisplay}`, href: WHATSAPP_URL },
    { label: 'Emergencies', value: 'Not for emergencies: call 998' },
  ];

  const questions = [
    {
      question: `How much does ${page.service} cost in Dubai?`,
      answer: price
        ? `${page.serviceTitle} with SIMS Home Healthcare starts from ${aed(price)}. The final cost depends on any tests, treatment or extra time needed during the visit, and we confirm it before the visit.`
        : `The price depends on what you need, so we quote it when you book. Call or WhatsApp ${FACTS.phoneDisplay} and we will confirm the cost before the visit.`,
    },
    {
      question: `How quickly can a ${page.clinician} reach me in Dubai?`,
      answer: `A DHA-licensed ${page.clinician} usually arrives within ${FACTS.doctorArrival} of booking, depending on your area and traffic. Visits are available ${FACTS.hours}.`,
    },
    ...(examples.length
      ? [
          {
            question: `What does ${page.service} cover?`,
            answer: `Common reasons people book include ${listToText(examples)}. The ${page.clinician} assesses you on site and explains the next steps.`,
          },
        ]
      : []),
    {
      question: `Is SIMS Home Healthcare licensed by the DHA?`,
      answer: `Yes. SIMS Home Healthcare is licensed by the Dubai Health Authority (facility licence ${FACTS.dhaLicense}), and the clinicians who visit hold DHA professional licences. You can check them on the DHA Sheryan portal.`,
    },
    {
      question: `Can I use ${page.service} in an emergency?`,
      answer: `No. Home visits are for non-emergency care. For chest pain, severe breathing difficulty, loss of consciousness or any other emergency, call 998.`,
    },
  ];

  return { rows, questions, serviceTitle: page.serviceTitle };
};
