import stdTestImage from '../assets/blog/std-test-at-home-dubai.webp';

const heading = (level, text) => ({ type: 'heading', level, text });
const paragraph = (text) => ({ type: 'paragraph', parts: [text] });
const list = (...items) => ({
  type: 'list',
  items: items.map(([label, text]) => ({ label, text })),
});
const orderedList = (...items) => ({
  type: 'ordered-list',
  items: items.map(([label, text]) => ({ label, text })),
});

export const STD_TEST_AT_HOME_DUBAI_ARTICLE = [
  paragraph(
    'An STD test at home in Dubai is a private, clinical-grade diagnostic service in which a Dubai Health Authority (DHA)-certified nurse visits your apartment, villa, or hotel room to collect blood, urine, or swab samples in 10 to 15 minutes. Samples are analyzed in CAP-accredited laboratories in Dubai, with fully confidential digital results delivered within 12 to 48 hours.'
  ),
  {
    type: 'image',
    src: stdTestImage,
    alt: 'DHA-certified nurse collecting a discreet STD test sample at home in Dubai',
    caption:
      'Confidential STD testing at your home or hotel in Dubai with DHA-certified nurses.',
  },
  {
    type: 'paragraph',
    parts: [
      'Whether you live in Dubai full-time or are visiting on a business trip or holiday, looking after your sexual health—including timely HIV and STI screening—should not mean sitting in crowded hospital waiting rooms or worrying about privacy. At SIMS Home Healthcare (DHA License No. 6394609), our mobile medical team provides judgment-free, fully confidential ',
      { link: 'STD testing at home', to: '/services/std-test-at-home' },
      ' across all Dubai residential and hotel communities, 7 days a week.',
    ],
  },
  heading(2, 'Why Residents & Travelers Choose SIMS Home Healthcare'),
  paragraph(
    'Dubai’s healthcare sector is strictly regulated, yet many individuals delay routine sexual health checks because they feel uncomfortable walking into a clinic or unsure about local procedures. Private doorstep sample collection removes those barriers immediately:'
  ),
  list(
    [
      'Fully Confidential Doorstep Visits:',
      'Our nurses arrive in plain, smart-casual attire without hospital uniforms or branded vehicles. Neighbors, building security, and hotel staff never know the reason for your visit.',
    ],
    [
      'DHA-Certified Nurses & Physicians:',
      'Every sample is collected by a healthcare professional licensed by the Dubai Health Authority (DHA), using sealed, sterile, single-use medical kits.',
    ],
    [
      'Accredited Diagnostic Laboratories:',
      'Samples are transported in temperature-controlled bio-carriers directly to EIAC- and ISO-accredited diagnostic laboratories in Dubai—delivering the exact same clinical accuracy as leading hospitals.',
    ],
    [
      '30–45 Minute Arrival Across Dubai:',
      'Whether you live in Dubai Marina, JBR, Downtown Dubai, Business Bay, Al Barsha, or Arabian Ranches—or are staying at a hotel on Palm Jumeirah, DIFC, or Sheikh Zayed Road—our mobile team reaches you promptly.',
    ]
  ),
  heading(2, 'Dubai Residents vs. Tourists: Booking Requirements at a Glance'),
  paragraph(
    'You do not need a UAE residency visa or a prior doctor’s referral to schedule a private checkup with SIMS Home Healthcare:'
  ),
  {
    type: 'table',
    headers: ['Requirement', 'Dubai & UAE Residents', 'Tourists & Hotel Guests'],
    rows: [
      ['Identification Needed', 'Emirates ID (or passport copy)', 'Passport copy (no Emirates ID required)'],
      ['Doctor’s Referral', 'Not required', 'Not required'],
      [
        'Visit Location',
        'Apartment, villa, townhouse, or private office',
        'Hotel room, serviced apartment, or holiday home',
      ],
      ['Standard Turnaround', '12–24 hrs (blood) / 24–48 hrs (PCR)', '12–24 hrs (blood) / 24–48 hrs (PCR)'],
      [
        'Urgent Same-Day Option',
        '4–6 hrs (Express HIV & Blood Screen)',
        '4–6 hrs (ideal before international flights)',
      ],
      [
        'Report Delivery',
        'Encrypted digital PDF via WhatsApp or email',
        'Encrypted digital PDF via WhatsApp or email',
      ],
    ],
  },
  paragraph(
    'Note for Hotel Guests: You do not need to notify hotel reception beforehand. Share your hotel name, tower (if applicable), and room number with our WhatsApp medical coordinator when booking so our nurse can come straight to your door smoothly.'
  ),
  heading(2, 'How an At-Home STD Visit Works (4 Simple Steps)'),
  orderedList(
    [
      'Private WhatsApp or Online Booking (2 Minutes):',
      'Message our medical coordination team on WhatsApp or call directly to choose your test or panel. If you are unsure which screening matches your timeline, a DHA-licensed medical coordinator can guide you privately. Select any appointment window—early morning, late evening, or weekends.',
    ],
    [
      'Discreet Sample Collection (10–15 Minutes):',
      'A DHA-certified SIMS nurse arrives at your doorstep at your chosen time. Sample collection is quick and clinical, and every vial is barcode-labeled in front of you and sealed inside an insulated medical transport box.',
    ],
    [
      'Accredited Lab Processing & Encrypted Results:',
      'Your samples go directly to our accredited partner laboratory in Dubai. Once testing is complete, your encrypted digital PDF report is sent exclusively to your private WhatsApp or email.',
    ],
    [
      'Confidential Doctor Consultation:',
      'A DHA-licensed physician reviews your lab report and is available for a private phone or video consultation to explain every result clearly, answer your questions, and issue an electronic prescription if treatment is required.',
    ]
  ),
  heading(3, 'Samples Collected During Your Visit'),
  list(
    [
      'Blood Draw:',
      'A gentle venous draw from the arm for viral and bacterial serology (HIV, Syphilis, Hepatitis B & C, Herpes).',
    ],
    ['Urine Sample:', 'A simple first-catch urine cup for molecular PCR testing.'],
    ['Swab Sample:', 'A quick, gentle swab when clinically appropriate.']
  ),
  heading(2, 'People Also Ask About STD Testing in Dubai'),
  heading(3, 'Is STD testing legal and confidential for tourists in Dubai?'),
  paragraph(
    'Yes. Voluntary sexual health screening is legal and routinely provided by DHA-licensed clinics and home healthcare providers like SIMS Home Healthcare. Outpatient STI test records are strictly confidential under UAE medical privacy laws and are never shared with hotels, employers, or immigration authorities.'
  ),
  heading(3, 'How should I prepare before my SIMS nurse arrives?'),
  paragraph(
    'Fasting is not required—you may eat and drink water normally before your visit. However, if your panel includes a urine PCR test, avoid urinating for 1 to 2 hours before your scheduled appointment so the laboratory receives a concentrated first-catch urine sample.'
  ),
  heading(3, 'Can I get same-day HIV or STD test results before leaving Dubai?'),
  paragraph(
    'Yes. SIMS Home Healthcare offers an Express Same-Day HIV & Blood Check that delivers accredited laboratory results within 4 to 6 hours, making it suitable for business travelers and tourists with upcoming flights.'
  ),
  heading(3, 'Are at-home nurse visits more accurate than over-the-counter self-test kits?'),
  paragraph(
    'Yes. Store-bought finger-prick kits rely on small capillary blood drops that carry a higher risk of user error or inconclusive readings. With SIMS Home Healthcare, a DHA-certified nurse collects clinical-grade venous blood and PCR swabs analyzed on hospital-standard diagnostic equipment inside an EIAC- and ISO-accredited laboratory.'
  ),
  heading(2, 'Book Your Fully Confidential STD Test at Home in Dubai'),
  paragraph(
    'Take charge of your health without leaving your home or hotel. Our DHA-certified medical team is available 7 days a week across all Dubai communities.'
  ),
  list(
    ['Book via WhatsApp:', 'Chat with SIMS Home Healthcare on WhatsApp at +971 52 523 1028.'],
    ['Website:', 'https://simshomehealthcare.ae'],
    [
      'Service Areas:',
      'Dubai Marina · JBR · Downtown Dubai · Business Bay · Palm Jumeirah · DIFC · Al Barsha · Arabian Ranches · All Dubai Communities',
    ]
  ),
  paragraph(
    'Medical Disclaimer: This article is provided for educational and awareness purposes only and does not replace professional medical advice. Always consult a DHA-licensed physician at SIMS Home Healthcare regarding symptoms, testing window periods, or treatment plans.'
  ),
];

export const STD_TEST_AT_HOME_DUBAI_FAQS = [
  {
    question: 'Will the SIMS nurse wear a medical uniform when visiting my building or hotel?',
    answer:
      'No. To protect your privacy in residential towers and hotels, DHA-certified SIMS nurses arrive in plain, smart-casual attire and carry supplies in a discreet, unmarked medical bag.',
  },
  {
    question: 'What appears on my bank statement or invoice?',
    answer:
      'All payment receipts and card descriptors display general healthcare terminology (SIMS Home Healthcare) without listing specific laboratory test names.',
  },
  {
    question: 'How soon after potential exposure should I get tested?',
    answer:
      'Testing too early during an infection’s “window period” can miss early markers. Chlamydia & Gonorrhea (PCR): 7 to 14 days post-exposure. HIV (4th Generation p24 Antigen/Antibody): 14 to 28 days post-exposure. Syphilis, Hepatitis B & C: 3 to 6 weeks post-exposure.',
  },
  {
    question: 'What happens if one of my test results comes back positive?',
    answer:
      'You receive a private, judgment-free consultation with a DHA-licensed SIMS physician who will explain your report clearly and provide an appropriate treatment plan right away.',
  },
];
