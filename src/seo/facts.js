// Single source of truth for public business facts.
// The website, JSON-LD schema and llms.txt all read from this file.
// Google Business Profile and directory listings are updated by hand:
// run `npm run facts` to print a copy-paste sheet from these values.
//
// Change a fact here only, then rebuild. Do not type these numbers anywhere else.
// Keep this file free of imports so Node build scripts can load it directly.

export const FACTS = {
  name: 'SIMS Home Healthcare',
  legalName: 'Sims Home Health Care Center L.L.C',
  dhaLicense: '6394609',

  phoneDisplay: '+971 52 523 1028',
  phoneTel: '+971525231028',
  email: 'connect@simshomehealthcare.ae',
  website: 'https://www.simshomehealthcare.ae',
  address: {
    street: 'AB Center - 207 Sheikh Zayed Rd - Al Barsha First',
    locality: 'Al Barsha',
    region: 'Dubai',
    country: 'AE',
    line: 'AB Center - 207 Sheikh Zayed Rd - Al Barsha First - Al Barsha - Dubai',
  },
  hours: '24/7, including weekends and public holidays',

  // Google reviews (from the Google Business Profile)
  rating: 4.9,
  reviewCount: 146,
  googleProfileUrl: 'https://www.google.com/maps?cid=17407437960497757157&hl=en',

  // Typical doctor arrival time after booking
  doctorArrival: '30–45 minutes',

  // Company stats shown on every service page. Client confirmed (sheet, 18 Dec 2026): no
  // years figure; show "DHA Certified Staff Experienced in Home Healthcare" instead.
  // PENDING VERIFICATION: medicalStaff and patientsServed.
  stats: {
    medicalStaff: '30+',
    staffExperience: 'DHA Certified Staff Experienced in Home Healthcare',
    patientsServed: '1K+',
  },

  // Starting prices in AED. null = no public price; pages say "price on enquiry".
  prices: {
    doctorVisitFrom: 199,
    physioBasic: 249,
    physioAdvanced: 299,
    stdTestFrom: 379,
    stdTestTo: 1799,
    ivDripFrom: null,
  },
};

// Which confirmed starting price belongs to which service page. Services not listed here have
// no confirmed public price: their pages say "price on enquiry" and their schema has no Offer.
const SERVICE_PRICE_KEYS = {
  'doctor-on-call': 'doctorVisitFrom',
  'physiotherapy-at-home': 'physioBasic',
  'std-test-at-home': 'stdTestFrom',
  'iv-therapies': 'ivDripFrom',
};

export const servicePriceFrom = (slug) => FACTS.prices[SERVICE_PRICE_KEYS[slug]] ?? null;

export const aed = (amount) => `AED ${amount.toLocaleString('en-US')}`;
