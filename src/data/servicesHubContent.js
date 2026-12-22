import { CONTACT_AREAS } from './contactPageContent.js';
import { DHA_LICENSE_NO } from '../seo/site.js';
import { serviceHref } from './servicePaths.js';

export const SERVICES_HUB_TITLE = 'Home Healthcare Services in Dubai - Doctor, Lab, IV, Physio';
export const SERVICES_HUB_DESCRIPTION =
  'Home healthcare in Dubai from SIMS: doctor visits, IV therapy, lab tests, physiotherapy, nursing and vaccinations. DHA-licensed. Call or WhatsApp to book.';
export const SERVICES_HUB_H1 = 'Home Healthcare Services in Dubai';
export const SERVICES_HUB_INTRO = `Home healthcare means medical care delivered where you are: your home, hotel or office. SIMS Home Healthcare provides doctor visits, nursing, physiotherapy, IV therapy, lab tests and vaccinations across Dubai, under DHA licence ${DHA_LICENSE_NO}. Choose a service below or call +971 52 523 1028.`;

export const SERVICES_HUB_TABLE = [
  {
    name: 'Doctor at Home',
    who: 'People who need a DHA-licensed doctor at home or at the office for non-emergency illness.',
    slug: 'doctor-at-home',
  },
  {
    name: 'Doctor on Call',
    who: 'People who need a doctor visit at home, hotel or office, including evenings, weekends and holidays.',
    slug: 'doctor-on-call',
  },
  {
    name: 'Doctor at Hotel',
    who: 'Hotel guests and tourists who need a doctor in the room.',
    slug: 'doctor-at-hotel',
  },
  {
    name: 'Home Visit Doctor',
    who: 'People looking for a doctor home visit in Dubai.',
    slug: 'home-visit-doctor',
  },
  {
    name: 'Lab Test at Home',
    who: 'People who need blood or other samples collected at home, hotel or office.',
    slug: 'lab-test-at-home',
  },
  {
    name: 'IV Therapy at Home',
    who: 'People who need a doctor-assessed IV drip at home or hotel.',
    slug: 'iv-therapies',
  },
  {
    name: 'Physiotherapy at Home',
    who: 'People recovering from pain, injury or surgery who need therapy at home.',
    slug: 'physiotherapy-at-home',
  },
  {
    name: 'Nurse at Home',
    who: 'People who need nursing care, injections or ongoing support at home.',
    slug: 'nursing-care-at-home',
  },
  {
    name: 'Injection Service at Home',
    who: 'People who need a prescribed injection given at home by a nurse.',
    slug: 'injection-service-at-home',
  },
  {
    name: 'Oxygen Therapy at Home',
    who: 'People who need oxygen support monitored at home.',
    slug: 'oxygen-therapy-at-home',
  },
  {
    name: 'Flu Vaccination at Home',
    who: 'People who want a seasonal flu vaccine at home.',
    slug: 'flu-vaccination-at-home-in-dubai',
  },
  {
    name: 'Health Checkup at Home',
    who: 'People who want a health screening at home.',
    slug: 'health-checkup-at-home',
  },
  {
    name: 'Post-Surgical Care',
    who: 'People who need nursing support at home after surgery.',
    slug: 'post-surgical-care',
  },
  {
    name: 'Wound Care',
    who: 'People who need wound assessment or dressing at home.',
    slug: 'wound-care',
  },
  {
    name: 'Medication Management',
    who: 'People who need help managing medicines at home.',
    slug: 'medication-management',
  },
  {
    name: 'ECG at Home',
    who: 'People who need a heart tracing recorded at home.',
    slug: 'ecg-at-home',
  },
  {
    name: 'Covid PCR Test at Home',
    who: 'People who need a COVID-19 PCR sample collected at home.',
    slug: 'covid-pcr-test-at-home',
  },
  {
    name: 'Pediatrician at Home',
    who: 'Families who need a doctor visit for a child at home.',
    slug: 'pediatrician-at-home',
  },
  {
    name: 'STD Test at Home',
    who: 'People who need confidential STD testing with home sample collection.',
    slug: 'std-test-at-home',
  },
  {
    name: 'NIPT Test at Home',
    who: 'Expectant mothers who need NIPT sample collection at home.',
    slug: 'nipt-test-at-home',
  },
  {
    name: 'DNA Test at Home',
    who: 'People who need DNA sample collection at home.',
    slug: 'dna-test-at-home',
  },
  {
    name: 'HIV Test at Home',
    who: 'People who need discreet HIV sample collection at home.',
    slug: 'hiv-test-at-home',
  },
  {
    name: 'Semen Analysis',
    who: 'People who need semen analysis sample collection at home.',
    slug: 'semen-analysis',
  },
  {
    name: 'Hormones Lab Test',
    who: 'People who need hormone blood tests collected at home.',
    slug: 'hormones-lab-test',
  },
  {
    name: 'Allergy & Food Intolerance Test',
    who: 'People who need allergy or food intolerance sample collection at home.',
    slug: 'allergy-food-intolerance-test',
  },
  {
    name: 'Beta HCG Test at Home',
    who: 'People who need a Beta HCG pregnancy or health test collected at home.',
    slug: 'beta-hcg-test-at-home',
  },
  {
    name: 'Vitamin & Minerals Test at Home',
    who: 'People who need vitamin and mineral blood tests collected at home.',
    slug: 'vitamin-minerals-test-at-home',
  },
  {
    name: 'Dressing Care at Home',
    who: 'People who need wound dressing changed at home.',
    slug: 'dressing-care-at-home',
  },
  {
    name: 'Urine Catheter Management',
    who: 'People who need catheter care at home.',
    slug: 'urine-catheter-management',
  },
].map((service) => ({ ...service, href: serviceHref(service.slug) }));

export const SERVICES_HUB_GUIDE = [
  {
    need: 'Fever, cough, stomach pain or another non-emergency illness',
    service: 'Doctor at Home',
    slug: 'doctor-at-home',
  },
  {
    need: 'You need a doctor visit, including at night, at the weekend or on a holiday',
    service: 'Doctor on Call',
    slug: 'doctor-on-call',
  },
  {
    need: 'You are staying in a hotel and need a doctor in the room',
    service: 'Doctor at Hotel',
    slug: 'doctor-at-hotel',
  },
  {
    need: 'You need a blood test or another sample collected where you are',
    service: 'Lab Test at Home',
    slug: 'lab-test-at-home',
  },
  {
    need: 'You need an IV drip at home or hotel',
    service: 'IV Therapy at Home',
    slug: 'iv-therapies',
  },
  {
    need: 'Pain, injury, or recovery after surgery needs physiotherapy',
    service: 'Physiotherapy at Home',
    slug: 'physiotherapy-at-home',
  },
  {
    need: 'You need a nurse for injections, wound care or ongoing care',
    service: 'Nurse at Home',
    slug: 'nursing-care-at-home',
  },
  {
    need: 'A clinician has prescribed an injection',
    service: 'Injection Service at Home',
    slug: 'injection-service-at-home',
  },
  {
    need: 'You need oxygen support at home',
    service: 'Oxygen Therapy at Home',
    slug: 'oxygen-therapy-at-home',
  },
  {
    need: 'You want a flu vaccine at home',
    service: 'Flu Vaccination at Home',
    slug: 'flu-vaccination-at-home-in-dubai',
  },
  {
    need: 'You want a health screening without visiting a clinic',
    service: 'Health Checkup at Home',
    slug: 'health-checkup-at-home',
  },
  {
    need: 'You need nursing care after surgery',
    service: 'Post-Surgical Care',
    slug: 'post-surgical-care',
  },
  {
    need: 'A wound needs assessment or a dressing change',
    service: 'Wound Care',
    slug: 'wound-care',
  },
  {
    need: 'You need help taking or organising medicines',
    service: 'Medication Management',
    slug: 'medication-management',
  },
  {
    need: 'A clinician has asked for an ECG at home',
    service: 'ECG at Home',
    slug: 'ecg-at-home',
  },
].map((item) => ({ ...item, href: serviceHref(item.slug) }));

export const SERVICES_HUB_AREAS = CONTACT_AREAS.map((area) => ({
  area,
  line: `SIMS visits homes, hotels and offices in ${area}.`,
}));

export const SERVICES_HUB_BOOKING = [
  'Call or WhatsApp +971 52 523 1028.',
  'Share your location, the service you need, and your preferred time.',
  'The team confirms the fee, then the clinician comes to your home, hotel or office.',
];

export const SERVICES_HUB_FAQS = [
  {
    question: 'What is home healthcare?',
    answer:
      'Home healthcare means medical care delivered where you are: your home, hotel or office. SIMS Home Healthcare provides doctor visits, nursing, physiotherapy, IV therapy, lab tests and vaccinations across Dubai.',
  },
  {
    question: 'Is it covered by insurance?',
    answer:
      'Insurance cover depends on your policy. Ask your insurer, and we can provide an invoice and medical report if you need to make a claim.',
  },
  {
    question: 'Can tourists use it?',
    answer:
      'Yes. Tourists and hotel guests can book SIMS home healthcare in Dubai, including a doctor visit at the hotel.',
  },
];

export const SERVICES_HUB_EXISTING_FAQS = [
  {
    question: 'What is the Doctor On Call service?',
    answer:
      'Our Doctor On Call service allows you to receive expert medical care at your home, hotel, or office in Dubai — available 24/7 for your convenience.',
  },
  {
    question: 'Can I request a pediatrician for my child at home or hotel?',
    answer:
      'Yes, we provide experienced pediatricians for home or hotel visits to ensure your child receives safe and comfortable care without the hassle of clinic visits.',
  },
  {
    question: 'What types of lab tests can be done at home?',
    answer:
      'We offer a wide range of lab tests at home including STD tests, NIPT, DNA, HIV, semen analysis, hormone tests, allergy & food intolerance tests, and more.',
  },
  {
    question: 'Are IV drips and vitamin injections safe at home?',
    answer:
      'Absolutely. All our IV therapies and vitamin injections are administered by licensed nurses using sterilized equipment and under doctor guidance.',
  },
  {
    question: 'Do you offer post-surgical care and physiotherapy at home?',
    answer:
      'Yes, our home care team provides post-surgical care, wound dressing, catheter management, and physiotherapy sessions based on your recovery plan.',
  },
  {
    question: 'Do you offer elderly and nursing care at home?',
    answer:
      'We specialize in elderly care services, including 24/7 nursing, medication management, hygiene care, and chronic illness support, all at home.',
  },
];

export const SERVICES_HUB_PAGE_FAQS = [...SERVICES_HUB_FAQS, ...SERVICES_HUB_EXISTING_FAQS];
