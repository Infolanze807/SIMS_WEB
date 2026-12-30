import { BUSINESS_PHONE_DISPLAY, DHA_LICENSE_NO } from '../seo/site';

// Only facts that the page copy already states. Add a price or arrival time
// here once the team confirms it; until then the table says to call.
const KNOWN = {
  'doctor-at-home': { priceFrom: 'AED 199' },
  'physiotherapy-at-home': { priceFrom: 'AED 249 per session' },
  'doctor-at-hotel': { where: 'Hotel, home or office', arrival: '30–45 minutes' },
  'covid-pcr-test-at-home': { arrival: '30–45 minutes' },
  'std-test-at-home': { priceFrom: 'AED 379' },
};

// Short service names for page titles: "[Service] in Dubai | 24/7 DHA-Licensed, from AED X | SIMS".
const TITLE_NAMES = {
  'allergy-food-intolerance-test': 'Allergy & Food Intolerance Test at Home',
  'beta-hcg-test-at-home': 'Beta HCG Test at Home',
  'covid-pcr-test-at-home': 'COVID PCR Test at Home',
  'dna-test-at-home': 'DNA Test at Home',
  'doctor-at-home': 'Doctor at Home',
  'doctor-at-hotel': 'Doctor at Hotel',
  'doctor-on-call': 'Doctor on Call',
  'dressing-care-at-home': 'Dressing Care at Home',
  'ecg-at-home': 'ECG at Home',
  'flu-vaccination-at-home-in-dubai': 'Flu Vaccination at Home',
  'health-checkup-at-home': 'Health Checkup at Home',
  'hiv-test-at-home': 'HIV Test at Home',
  'hormones-lab-test': 'Hormone Test at Home',
  'injection-service-at-home': 'Injection at Home',
  'iv-therapies': 'IV Therapy at Home',
  'lab-test-at-home': 'Lab Test at Home',
  'medication-management': 'Medication Management at Home',
  'nipt-test-at-home': 'NIPT Test at Home',
  'nursing-care-at-home': 'Nurse at Home',
  'oxygen-therapy-at-home': 'Oxygen Therapy at Home',
  'pediatrician-at-home': 'Pediatrician at Home',
  'physiotherapy-at-home': 'Physiotherapy at Home',
  'post-surgical-care': 'Post-Surgical Care at Home',
  'semen-analysis': 'Semen Analysis at Home',
  'std-test-at-home': 'STD Test at Home',
  'urine-catheter-management': 'Urine Catheter Care at Home',
  'vitamin-minerals-test-at-home': 'Vitamin & Mineral Test at Home',
  'wound-care': 'Wound Care at Home',
};

// "from AED X" is added only when KNOWN has a price for the service.
export const getServicePageTitle = (slug, fallbackName) => {
  const name = TITLE_NAMES[slug] || fallbackName;
  const price = KNOWN[slug]?.priceFrom?.match(/AED [\d,]+/)?.[0];
  return `${name} in Dubai | 24/7 DHA-Licensed${price ? `, from ${price}` : ''} | SIMS`;
};

export const getServiceQuickFacts = (slug, what) => {
  const known = KNOWN[slug] || {};
  return [
    { label: 'What', value: what },
    { label: 'Where', value: known.where || 'Home, hotel or office in Dubai' },
    { label: 'Price from', value: known.priceFrom || 'Call for price' },
    { label: 'Arrival', value: known.arrival || 'Confirmed when you book' },
    { label: 'Hours', value: '24/7' },
    { label: 'Licence', value: `DHA licensed (${DHA_LICENSE_NO})` },
    { label: 'Booking', value: `Call or WhatsApp ${BUSINESS_PHONE_DISPLAY}` },
    { label: 'Emergencies', value: 'Not for emergencies. Call 998.', urgent: true },
  ];
};
