import { CONTACT_AREAS } from './contactPageContent.js';
import { GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from './googleReviews.js';
import { DHA_LICENSE_NO } from '../seo/site.js';

export const HOME_H1 = 'SIMS Home Healthcare: 24/7 Doctor on Call in Dubai';
export const HOME_HERO_SUBLINE =
  'DHA-licensed doctors, nurses and physiotherapists come to your home, hotel or office anywhere in Dubai.';

export const HOME_SERVICE_CARDS = [
  {
    title: 'Doctor at Home',
    text: 'a DHA-licensed doctor visits you for non-emergency illness, any time of day.',
    anchor: 'Doctor at home in Dubai',
    to: '/services/doctor-at-home',
  },
  {
    title: 'IV Therapy at Home',
    text: 'doctor-assessed IV drips at your home or hotel.',
    anchor: 'IV drip at home Dubai',
    to: '/services/iv-therapies',
  },
  {
    title: 'Lab Tests at Home',
    text: 'blood and other tests collected at your door.',
    anchor: 'lab tests at home Dubai',
    to: '/services/lab-test-at-home',
  },
  {
    title: 'Physiotherapy at Home',
    text: 'therapist-led recovery for pain, injury and post-surgery.',
    anchor: 'physiotherapy at home Dubai',
    to: '/services/physiotherapy-at-home',
  },
  {
    title: 'Home Nursing',
    text: 'injections, wound care and ongoing nursing care.',
    anchor: 'home nursing Dubai',
    to: '/services/nursing-care-at-home',
  },
];

export const HOME_HOW_IT_WORKS = [
  'Call or WhatsApp.',
  'We confirm time.',
  'We come to you.',
];

export const HOME_WHO_WE_HELP =
  'Residents, families, older adults, professionals, and hotel guests use SIMS home healthcare in Dubai.';

export const HOME_AREAS = CONTACT_AREAS;

export const HOME_WHY_FACTS = [
  `SIMS Home Healthcare is licensed by the Dubai Health Authority, licence no. ${DHA_LICENSE_NO}.`,
  `Google Business Profile rating: ${GOOGLE_RATING.toFixed(1)} from ${GOOGLE_REVIEW_COUNT} reviews.`,
];

export const HOME_FAQS = [
  {
    question: 'Is SIMS DHA-licensed?',
    answer: `Yes. SIMS Home Healthcare is licensed by the Dubai Health Authority, licence no. ${DHA_LICENSE_NO}.`,
  },
  {
    question: 'How fast can a doctor arrive?',
    answer: 'A doctor usually arrives within 30–45 minutes, depending on your location in Dubai.',
  },
  {
    question: 'Do you visit hotels?',
    answer: 'Yes. SIMS visits hotels in Dubai, as well as homes and offices.',
  },
  {
    question: 'What does it cost?',
    answer:
      'The fee depends on the service. A doctor at home consultation starts from AED 199. Call or WhatsApp +971 52 523 1028 and the team confirms the fee before the visit.',
  },
  {
    question: 'When should I call 998?',
    answer:
      'Call 998 for chest pain, severe breathing difficulty, stroke signs, heavy bleeding, seizures, or loss of consciousness.',
  },
];

export const HOME_EXISTING_FAQS = [
  {
    question: 'What areas in Dubai do you cover for home healthcare services ?',
    answer:
      'We provide comprehensive home healthcare services across all major areas in Dubai including Downtown, Marina, JLT, Al Barsha, Mirdif, and more. Contact us to confirm service availability in your area.',
  },
  {
    question: 'Are your doctors and nurses certified?',
    answer:
      'Yes, all our doctors are DHA-certified and our nurses are licensed professionals trained to deliver medical care at home, in hotels, or at workplaces.',
  },
  {
    question: 'How do I book a doctor on call or lab test at home?',
    answer:
      "You can book any service through our website, WhatsApp, or call. Just share your location and preferred time — we'll take care of the rest.",
  },
  {
    question: 'Is the COVID PCR test at home approved for travel?',
    answer:
      'Yes, our COVID-19 PCR tests are DHA-approved and come with official reports accepted for travel, work, or medical purposes.',
  },
  {
    question: 'What types of lab tests do you offer at home?',
    answer:
      'We offer a wide range of lab tests including blood tests, vitamin profiles, diabetes, cholesterol, hormone panels, and more — all collected safely at your home.',
  },
  {
    question: 'Do you offer physiotherapy at home for elderly patients?',
    answer:
      'Absolutely. Our personalized physiotherapy sessions are designed for all age groups, including seniors, and are conducted by trained physiotherapists in the comfort of your home.',
  },
];

export const HOME_PAGE_FAQS = [...HOME_FAQS, ...HOME_EXISTING_FAQS];
