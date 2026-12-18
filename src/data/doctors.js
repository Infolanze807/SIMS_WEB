import staff01 from '../assets/Staff07.webp';
import staff02 from '../assets/Staff02.webp';
import staff03 from '../assets/Staff03.webp';
import staff04 from '../assets/Staff04.webp';
import staff05 from '../assets/Staff05.webp';

export const DOCTORS = [
  {
    id: 'shraddha-chandegara',
    // Services this clinician provides (from their clinical focus below); shown on their profile
    // and used to list them on those service pages.
    services: [],
    name: 'Shraddha Chandegara',
    specialty: 'Medical Director',
    experience: '10+ Years',
    languages: ['English', 'Hindi'],
    image: staff02,
    clinicalFocus:
      'Clinical governance, DHA regulatory compliance, quality assurance, patient safety standards, and mobile care protocols.',
    dhaLicense: '68816393-002',
  },
  {
    id: 'sayeda-marsha',
    // Services this clinician provides (from their clinical focus below); shown on their profile
    // and used to list them on those service pages.
    services: ['doctor-on-call', 'doctor-at-hotel'],
    name: 'Dr. Syeda Marsha Noor',
    specialty: 'General Practitioner',
    experience: '8+ Years',
    languages: ['English', 'Hindi', 'Urdu'],
    image: staff03,
    clinicalFocus:
      'Acute adult and pediatric medical consultations, fever and infection management, chronic disease monitoring, and urgent non-emergency home/hotel visits.',
    dhaLicense: '20210786-004',
  },
  {
    id: 'dr-mamoona-fatima',
    // Services this clinician provides (from their clinical focus below); shown on their profile
    // and used to list them on those service pages.
    services: ['physiotherapy-at-home'],
    name: 'Dr. Mamoona Fatima',
    specialty: 'Physiotherapist',
    experience: '12+ Years',
    languages: ['English', 'Arabic'],
    image: staff01,
    clinicalFocus:
      'Post-operative rehabilitation, musculoskeletal pain therapy, sports injury recovery, physical therapy protocols, and active aging mobility care.',
    dhaLicense: '11035623-003',
  },
  {
    id: 'rina-rathod',
    // Services this clinician provides (from their clinical focus below); shown on their profile
    // and used to list them on those service pages.
    services: ['nursing-care-at-home', 'iv-therapies', 'wound-care', 'post-surgical-care'],
    name: 'Rina Rathod',
    specialty: 'DHA-Licensed Registered Nurse',
    experience: '15+ Years',
    languages: ['English', 'Arabic', 'French'],
    image: staff04,
    clinicalFocus:
      'Post-surgical wound dressing and nursing, IV therapy administration, vital monitoring, and long-term elderly patient support.',
    dhaLicense: '38268146-004',
  },
  {
    id: 'vivek-nayi',
    // Services this clinician provides (from their clinical focus below); shown on their profile
    // and used to list them on those service pages.
    services: ['lab-test-at-home', 'injection-service-at-home', 'iv-therapies', 'nursing-care-at-home'],
    name: 'Vivek Nayi',
    specialty: 'DHA-Licensed Registered Nurse',
    experience: '9+ Years',
    languages: ['English', 'Mandarin', 'Hindi'],
    image: staff05,
    clinicalFocus:
      'Mobile blood and laboratory diagnostic sample collection, prescribed injections, IV therapy administration, cold-chain transport integrity, and acute home nursing.',
    dhaLicense: '13794332-003',
  },
];

export const getDoctorById = (id) => DOCTORS.find((doctor) => doctor.id === id);

export const teamPath = (id) => `/team/${id}`;

export const getDoctorsForService = (slug) => DOCTORS.filter((doctor) => doctor.services.includes(slug));

export const getDoctorByLicense = (license) => DOCTORS.find((doctor) => doctor.dhaLicense === license);

// Clinical content is reviewed by the Medical Director before publication
// (published policy: ABOUT_REVIEW_TEXT in aboutPageContent.js).
export const MEDICAL_REVIEWER = getDoctorById('shraddha-chandegara');

// Blog bylines use the author's name as written on the post; map it to their profile.
export const getDoctorByName = (name = '') => {
  const clean = (value) => value.toLowerCase().replace(/^(dr|ms|mr)\.\s*/, '').split(',')[0].trim();
  return DOCTORS.find((doctor) => clean(doctor.name) === clean(name));
};
