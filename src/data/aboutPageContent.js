import { DHA_LICENSE_NO } from '../seo/site.js';

export const ABOUT_TITLE = 'About SIMS Home Healthcare: DHA-Licensed Home Care in Dubai';
export const ABOUT_META =
  'SIMS Home Healthcare is a Dubai home doctor, nurse and lab service. See our DHA licence, clinicians and how we review medical content.';
export const ABOUT_H1 = 'About SIMS Home Healthcare';
export const ABOUT_EXECUTIVE_SUMMARY = `SIMS Home Healthcare is a Dubai-based provider of doctor visits, nursing, physiotherapy, IV therapy and lab tests at home, in hotels and at offices. We are licensed by the Dubai Health Authority (facility licence no. ${DHA_LICENSE_NO}). Not to be confused with similarly named hospitals or laboratories elsewhere.`;

export const ABOUT_EMERGENCY_NOTE =
  'For immediate, life-threatening medical emergencies, please call 998.';

export const ABOUT_DIRECTOR_EYEBROW = 'Message from the Medical Director';
export const ABOUT_DIRECTOR_HEADING =
  'Committed to Uncompromising Clinical Excellence and Patient-Centered Care';
export const ABOUT_DIRECTOR_PARAGRAPHS = [
  `At SIMS Home Healthcare, our mission extends beyond convenience; it is centered on delivering safe, ethical, and hospital-grade medical care within the comfort and dignity of your home. Operating under the rigorous regulatory framework of the Dubai Health Authority (DHA Facility License No. ${DHA_LICENSE_NO}), we enforce strict clinical governance, continuous practitioner credentialing, and point-of-care infection control protocols across every home visit.`,
  'Whether dispatching mobile clinicians for acute consultations, rehabilitation therapy, or specialized nursing across Dubai communities and hotels, patient safety and clinical transparency remain our guiding principles. Every member of our medical team shares an unwavering dedication to evidence-based healthcare delivery, ensuring our patients receive compassionate, accountable, and high-quality care at every step.',
];
export const ABOUT_DIRECTOR_NAME = 'Ms. Shraddha Chandegara';
export const ABOUT_DIRECTOR_ROLE = 'Medical Director, SIMS Home Healthcare';
export const ABOUT_DIRECTOR_LICENSE = 'DHA Professional License No. 68816393-002';

export const ABOUT_CLINICIANS = [
  { name: 'Shraddha Chandegara', role: 'Medical Director', license: '68816393-002' },
  { name: 'Dr. Syeda Marsha Noor', role: 'General Practitioner', license: '20210786-004' },
  { name: 'Dr. Mamoona Fatima', role: 'Physiotherapist', license: '11035623-003' },
  { name: 'Rina Rathod', role: 'DHA-Licensed Registered Nurse', license: '38268146-004' },
  { name: 'Vivek Nayi', role: 'DHA-Licensed Registered Nurse', license: '13794332-003' },
];

export const ABOUT_REVIEW_TITLE = 'Medical review policy';
export const ABOUT_REVIEW_TEXT = `Clinical information on this website is reviewed by our Medical Director, ${ABOUT_DIRECTOR_NAME} (${ABOUT_DIRECTOR_LICENSE}), before it is published. Pages describe the non-emergency services covered by DHA facility licence no. ${DHA_LICENSE_NO}. They are not a diagnosis and do not replace a consultation. For a life-threatening emergency, call 998.`;

export const ABOUT_FAQ_TITLE = 'Frequently Asked Questions About SIMS Home Healthcare';
export const SHERYAN_URL = 'https://sheryan.dha.gov.ae/';

export const ABOUT_FAQS = [
  {
    question: 'How can I verify the DHA credentials of SIMS Home Healthcare and its clinicians?',
    answer: `SIMS Home Healthcare operates under Dubai Health Authority (DHA) Facility License No. ${DHA_LICENSE_NO}. Patients can independently verify the licensure of our facility and individual medical practitioners via the official DHA online registry (Sheryan portal) by entering the professional license numbers listed alongside our clinician profiles.`,
    answerParts: [
      {
        text: `SIMS Home Healthcare operates under Dubai Health Authority (DHA) Facility License No. ${DHA_LICENSE_NO}. Patients can independently verify the licensure of our facility and individual medical practitioners via the official DHA online registry (`,
      },
      { text: 'Sheryan portal', href: SHERYAN_URL },
      { text: ') by entering the professional license numbers listed alongside our ' },
      { text: 'clinician profiles', href: '#clinical-team' },
      { text: '.' },
    ],
  },
  {
    question: 'What geographical areas in Dubai do you cover, and what are your operating hours?',
    answer:
      'We operate 24 hours a day, 7 days a week, 365 days a year. Our mobile clinical teams are dispatched across the entire Emirate of Dubai, including Downtown Dubai, Dubai Marina, Palm Jumeirah, Al Barsha, Jumeirah, Business Bay, Arabian Ranches, Dubai Hills, Deira, and surrounding districts.',
  },
  {
    question: 'How do I know if my medical condition is suitable for home healthcare rather than the emergency room?',
    answer:
      'SIMS Home Healthcare provides scheduled and urgent non-emergency care. Suitable conditions include sudden fevers, routine injections, wound care, chronic disease monitoring, IV therapy, minor respiratory illnesses, and post-operative nursing. If you or a family member experience crushing chest pain, sudden numbness/paralysis, severe shortness of breath, uncontrolled hemorrhaging, or head trauma, do not wait for a home doctor—dial 998 for an ambulance immediately.',
    answerParts: [
      {
        text: 'SIMS Home Healthcare provides scheduled and urgent non-emergency care. Suitable conditions include sudden fevers, routine injections, wound care, chronic disease monitoring, IV therapy, minor respiratory illnesses, and post-operative nursing. If you or a family member experience crushing chest pain, sudden numbness/paralysis, severe shortness of breath, uncontrolled hemorrhaging, or head trauma, do not wait for a home doctor—dial ',
      },
      { text: '998', href: 'tel:998' },
      { text: ' for an ambulance immediately.' },
    ],
  },
  {
    question: 'Can tourists and business travelers book hotel doctor visits through SIMS Home Healthcare?',
    answer:
      'Yes. Our doctor-at-hotel service is available across all registered hotels, resorts, and serviced apartments in Dubai. Physicians can be dispatched directly to your room 24/7 equipped with diagnostic equipment and essential medications. We provide fully itemized medical receipts, clinical summaries, and diagnostic reports to facilitate international travel insurance claims.',
    answerParts: [
      { text: 'Yes. Our ' },
      { text: 'doctor-at-hotel service', to: '/services/doctor-at-hotel' },
      {
        text: ' is available across all registered hotels, resorts, and serviced apartments in Dubai. Physicians can be dispatched directly to your room 24/7 equipped with diagnostic equipment and essential medications. We provide fully itemized medical receipts, clinical summaries, and diagnostic reports to facilitate international travel insurance claims.',
      },
    ],
  },
  {
    question: 'What payment methods are accepted for home visits, and do you support direct insurance billing?',
    answer:
      'We accept major credit/debit cards, digital bank transfers, and cash payments at the time of consultation. Home health services are primarily provided on a pay-and-claim basis; our administrative team issues comprehensive, DHA-compliant medical invoices and reimbursement claim documentation for submission to your private health insurance provider.',
  },
];

export const ABOUT_GOVERNANCE_TITLE = 'Clinical Governance, Quality & Safety Standards';

export const ABOUT_GOVERNANCE_INTRO =
  'At SIMS Home Healthcare, our operational foundation is built on uncompromising clinical compliance and patient-centered safety protocols regulated by the Dubai Health Authority (DHA). Every home visit adheres to hospital-grade standards outside the traditional clinical environment:';

export const ABOUT_GOVERNANCE_STANDARDS = [
  {
    title: 'DHA-Licensed Medical Personnel',
    text: 'Every attending physician, registered nurse, and physiotherapist holds an active DHA professional registration, undergoing regular clinical audits, background checks, and continuous medical education (CME).',
  },
  {
    title: 'Point-of-Care Infection Control',
    text: 'Our clinicians employ single-use sterile consumables, hospital-grade hand hygiene systems, and rigorous personal protective equipment (PPE) protocols matching DHA and international infection prevention standards.',
  },
  {
    title: 'Cold-Chain Diagnostic Integrity',
    text: 'All mobile diagnostic blood, urine, and swab collections utilize temperature-controlled transport systems. Samples are transferred directly to DHA-accredited pathology laboratories to guarantee diagnostic precision.',
  },
  {
    title: 'Standardized Digital Health Records',
    text: 'Consultations, diagnostic records, and care plans are documented in secure, DHA-compliant electronic medical record systems, ensuring continuity of care and seamless integration with your primary care network.',
  },
  {
    title: 'Non-Emergency Boundary Protocol',
    text: 'Our clinical triage desk evaluates all service inquiries prior to dispatch. If a patient presents symptoms of an acute myocardial infarction, severe stroke, respiratory collapse, or critical trauma, callers are immediately directed to contact emergency services via 998.',
  },
];
