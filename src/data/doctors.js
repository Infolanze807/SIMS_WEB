import staff01 from '../assets/Staff07.webp';
import staff02 from '../assets/Staff02.webp';
import staff03 from '../assets/Staff03.webp';
import staff04 from '../assets/Staff04.webp';
import staff05 from '../assets/Staff05.webp';

export const DOCTORS = [
  {
    id: 'shraddha-chandegara',
    slug: 'shraddha-chandegara',
    isPhysician: false,
    // Provisional, from specialty: confirm with the client.
    services: [],
    name: 'Shraddha Chandegara',
    specialty: 'Medical Director',
    experience: '10+ Years',
    languages: ['English', 'Hindi'],
    image: staff02,
    clinicalFocus:
      'Clinical governance, DHA regulatory compliance, quality assurance, patient safety standards, and mobile care protocols.',
    dhaLicense: '68816393-002',
    rating: '5.0',
    reviewsCount: 188,
  },
  {
    id: 'sayeda-marsha',
    slug: 'dr-syeda-marsha-noor',
    isPhysician: true,
    // Provisional, from specialty: confirm with the client.
    services: ['doctor-on-call', 'doctor-at-home', 'doctor-at-hotel'],
    name: 'Dr. Syeda Marsha Noor',
    specialty: 'General Practitioner',
    experience: '8+ Years',
    languages: ['English', 'Hindi', 'Urdu'],
    image: staff03,
    clinicalFocus:
      'Acute adult and pediatric medical consultations, fever and infection management, chronic disease monitoring, and urgent non-emergency home/hotel visits.',
    dhaLicense: '20210786-004',
    rating: '4.9',
    reviewsCount: 96,
  },
  {
    id: 'dr-mamoona-fatima',
    slug: 'dr-mamoona-fatima',
    isPhysician: false,
    // Provisional, from specialty: confirm with the client.
    services: ['physiotherapy-at-home', 'post-surgical-care'],
    name: 'Dr. Mamoona Fatima',
    specialty: 'Physiotherapist',
    experience: '12+ Years',
    languages: ['English', 'Arabic'],
    image: staff01,
    clinicalFocus:
      'Post-operative rehabilitation, musculoskeletal pain therapy, sports injury recovery, physical therapy protocols, and active aging mobility care.',
    dhaLicense: '11035623-003',
    rating: '4.9',
    reviewsCount: 142,
  },
  {
    id: 'rina-rathod',
    slug: 'rina-rathod',
    isPhysician: false,
    // Provisional, from specialty: confirm with the client.
    services: ['nursing-care-at-home', 'wound-care', 'dressing-care-at-home', 'iv-therapies', 'post-surgical-care'],
    name: 'Rina Rathod',
    specialty: 'DHA-Licensed Registered Nurse',
    experience: '15+ Years',
    languages: ['English', 'Arabic', 'French'],
    image: staff04,
    clinicalFocus:
      'Post-surgical wound dressing and nursing, IV therapy administration, vital monitoring, and long-term elderly patient support.',
    dhaLicense: '38268146-004',
    rating: '4.8',
    reviewsCount: 215,
  },
  {
    id: 'vivek-nayi',
    slug: 'vivek-nayi',
    isPhysician: false,
    // Provisional, from specialty: confirm with the client.
    services: ['lab-test-at-home', 'injection-service-at-home', 'iv-therapies', 'nursing-care-at-home'],
    name: 'Vivek Nayi',
    specialty: 'DHA-Licensed Registered Nurse',
    experience: '9+ Years',
    languages: ['English', 'Mandarin', 'Hindi'],
    image: staff05,
    clinicalFocus:
      'Mobile blood and laboratory diagnostic sample collection, prescribed injections, IV therapy administration, cold-chain transport integrity, and acute home nursing.',
    dhaLicense: '13794332-003',
    rating: '4.9',
    reviewsCount: 110,
  },
];

export const clinicianPath = (doctor) => `/team/${doctor.slug}`;
export const getDoctorBySlug = (slug) => DOCTORS.find((doctor) => doctor.slug === slug);
export const getDoctorByName = (name = '') =>
  DOCTORS.find((doctor) => doctor.name.replace(/^(Dr|Ms|Mr)\.\s*/, '') === name.replace(/^(Dr|Ms|Mr)\.\s*/, ''));
export const getCliniciansForService = (slug) => DOCTORS.filter((doctor) => doctor.services.includes(slug));

export const getDoctorById = (id) => DOCTORS.find((doctor) => doctor.id === id);
