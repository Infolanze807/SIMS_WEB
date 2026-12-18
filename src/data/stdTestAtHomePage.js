import { FACTS, aed } from '../seo/facts.js';
export const STD_TEST_PAGE = {
  path: '/std-test-at-home-dubai',
  title: `STD Test at Home in Dubai | 24/7 DHA-Licensed, from ${aed(FACTS.prices.stdTestFrom)} | SIMS`,
  description:
    `Confidential STD test at home in Dubai. A DHA-licensed nurse collects your sample at home, hotel or office. Doctor-reviewed results. From ${aed(FACTS.prices.stdTestFrom)}.`,
  h1: 'STD Test at Home in Dubai: Confidential, Doctor-Reviewed Screening',
  intro:
    'A DHA-licensed nurse comes to your home, hotel or office anywhere in Dubai, collects a blood, urine or swab sample, and a licensed doctor reviews your report before it reaches you.',
  quickAnswer:
    `Yes, you can take an STD test at home in Dubai with SIMS Home Healthcare. A DHA-licensed nurse collects your sample, a doctor reviews the report, and packages start from ${aed(FACTS.prices.stdTestFrom)}. Estimated turnaround runs from 4-6 hours for the express blood panel to 48-72 hours for advanced PCR panels, depending on the package.`,
};

export const STD_TEST_FAQS = [
  {
    question: 'How much does an STD test cost in Dubai?',
    answer:
      `At SIMS Home Healthcare, packages run from ${aed(FACTS.prices.stdTestFrom)} to ${aed(FACTS.prices.stdTestTo)} depending on the infections screened. Each price includes home sample collection and a doctor's report review.`,
  },
  {
    question: 'Can I take an STD test at home in Dubai?',
    answer:
      'Yes. A DHA-licensed nurse visits your home, hotel or office to collect a blood, urine or swab sample.',
  },
  {
    question: 'Is STD testing at home confidential?',
    answer: 'Yes. Results are shared only with you and the reviewing doctor.',
  },
  {
    question: 'How long do STD test results take?',
    answer:
      'Estimated turnaround is 4-6 hours for the Travel-Ready Express blood panel, 12-24 hours for blood-only screening, 24-48 hours for PCR panels and 48-72 hours for advanced panels.',
  },
  {
    question: 'Do I need to fast before an STD test?',
    answer:
      'No. You can eat and drink normally. Your nurse will tell you if you need to hold your urine beforehand.',
  },
  {
    question: 'Which sample is used: blood, urine or swab?',
    answer:
      'HIV, Hepatitis and Syphilis use blood. Chlamydia, Gonorrhea and Mycoplasma use urine or a swab for PCR. Most packages combine them in one visit.',
  },
  {
    question: 'How soon after exposure should I test?',
    answer:
      'It depends on the infection, from about 5 days for Trichomonas to 12-16 weeks for Herpes antibodies. See the testing windows table, or message us with your timing and we will advise.',
  },
  {
    question: 'Which package should I choose?',
    answer:
      'For routine screening, Confidence Screen covers blood and urine in one visit. For blood only, choose Discreet Starter. For no blood draw, choose Bacterial Basics. Our team can guide you.',
  },
  {
    question: 'What if my result is positive?',
    answer:
      'A doctor explains the result, may recommend confirmatory testing, and discusses follow-up care with you.',
  },
  {
    question: 'Can I test at a hotel in Dubai?',
    answer:
      'Yes. Our nurse can visit hotels across Dubai. Share the hotel name and your preferred time when you book.',
  },
  {
    question: 'Do I need to book in advance?',
    answer: 'Send your preferred date and time on WhatsApp and we will confirm availability.',
  },
  {
    question: 'Can I get a result for travel purposes?',
    answer:
      "The Travel-Ready Express report is a laboratory result. Check your destination's own requirements, as some countries need specific certificates or approved labs.",
  },
];

export const STD_TEST_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'blood', label: 'Blood' },
  { id: 'urine', label: 'Urine' },
  { id: 'advanced', label: 'Advanced' },
];

const packageDescription = ({ card, tests, sample, results }) =>
  `${card} Tests included: ${tests}. Sample: ${sample}. Estimated results: ${results}. Includes home sample collection and a doctor's report review.`;

export const STD_TEST_PACKAGES = [
  {
    id: 'discreet-starter',
    name: 'Discreet Starter',
    bestFor: 'A basic blood-borne infection check',
    tests: 'HIV 1 & 2, Hepatitis B, Hepatitis C, urine culture',
    sample: 'Blood + urine',
    results: '12-24 hours',
    card: 'The essential blood-borne infection check, done privately at home.',
    samples: ['blood', 'urine'],
  },
  {
    id: 'bacterial-basics',
    name: 'Bacterial Basics',
    bestFor: 'A needle-free bacterial check',
    tests:
      'Chlamydia, Gonorrhea, Trichomonas, Mycoplasma genitalium, Mycoplasma hominis, Ureaplasma urealyticum, Ureaplasma parvum',
    sample: 'Urine (PCR)',
    results: '24-48 hours',
    card: 'A urine-only PCR screen for common bacterial infections. No needle needed.',
    samples: ['urine'],
  },
  {
    id: 'urogenital-clarity',
    name: 'Urogenital Clarity',
    bestFor: 'Bacterial, viral and yeast-related coverage',
    tests:
      'Everything in Bacterial Basics + Herpes (HSV-1 & 2), Candida albicans, Gardnerella vaginalis, Syphilis',
    sample: 'Urine / swab',
    results: '24-48 hours',
    card: 'Adds viral and yeast-related infections to the bacterial core.',
    samples: ['urine'],
  },
  {
    id: 'confidence-screen',
    name: 'Confidence Screen',
    bestFor: 'A full blood and urine screen in one visit',
    tests:
      'Everything in Urogenital Clarity + HIV 1 & 2 (4th generation, p24 antigen), Hepatitis B & C, Syphilis (TPHA)',
    sample: 'Blood + urine / swab',
    results: '24-48 hours',
    card: 'Blood and urine collected together, so one visit covers both.',
    samples: ['blood', 'urine'],
  },
  {
    id: 'full-spectrum',
    name: 'Full Spectrum Panel',
    bestFor: 'Broader coverage including HPV',
    tests:
      'Everything in Confidence Screen + high-risk HPV screening, Hepatitis A, extended Candida species, additional bacterial markers',
    sample: 'Blood + urine / swab',
    results: '48-72 hours',
    card: 'Broader coverage, including high-risk HPV screening.',
    samples: ['blood', 'urine'],
    advanced: true,
  },
  {
    id: 'advanced-genotyping',
    name: 'Advanced Genotyping Panel',
    bestFor: 'Extended HPV genotyping and multiplex PCR',
    tests:
      'Everything in Full Spectrum + full HPV genotyping, extended viral and bacterial multiplex PCR',
    sample: 'Blood + urine / swab',
    results: '48-72 hours',
    card: 'Our broadest panel, with extended HPV genotyping and multiplex PCR.',
    samples: ['blood', 'urine'],
    advanced: true,
  },
  {
    id: 'travel-ready-express',
    name: 'Travel-Ready Express',
    bestFor: 'Blood results within hours before a flight',
    tests: 'HIV 1 & 2 (4th generation), Syphilis, Hepatitis B & C',
    sample: 'Blood',
    results: '4-6 hours',
    card: 'A blood panel with an estimated 4-6 hour turnaround, for travelers on a schedule.',
    samples: ['blood'],
  },
].map((pkg) => ({
  ...pkg,
  description: packageDescription(pkg),
}));

export const STD_TEST_PRICE_NOTE =
  `Prices are in AED and the home visit is included. Packages run from ${aed(FACTS.prices.stdTestFrom)} to ${aed(FACTS.prices.stdTestTo)}. Turnaround times are estimates counted from when the lab receives your sample and can vary.`;

export const STD_TEST_FIT_INTRO =
  'The right panel depends on what you want screened and when. These are general starting points, and a licensed professional can guide your final choice.';

export const STD_TEST_FIT = [
  {
    situation: 'Routine screening, no symptoms',
    choice: 'Confidence Screen',
    why: 'Covers blood-borne and bacterial infections in one visit',
  },
  {
    situation: 'A basic blood check only',
    choice: 'Discreet Starter',
    why: 'Focused on HIV, Hepatitis B and C',
  },
  {
    situation: 'Prefer no blood draw',
    choice: 'Bacterial Basics',
    why: 'Urine PCR only',
  },
  {
    situation: 'Want viral and yeast-related infections included',
    choice: 'Urogenital Clarity',
    why: 'Adds Herpes, Candida, Gardnerella and Syphilis',
  },
  {
    situation: 'Want HPV included',
    choice: 'Full Spectrum Panel',
    why: 'Adds high-risk HPV screening and Hepatitis A',
  },
  {
    situation: 'Want extended HPV genotyping',
    choice: 'Advanced Genotyping Panel',
    why: 'Adds full genotyping and multiplex PCR',
  },
  {
    situation: 'Flying soon and need blood results quickly',
    choice: 'Travel-Ready Express',
    why: "Estimated 4-6 hour turnaround. Check your destination's own requirements.",
  },
  {
    situation: 'Symptoms such as discharge, burning or itching',
    choice: 'Book a doctor consultation first',
    why: 'Symptoms need a medical assessment, not self-selection of a test',
    to: '/services/doctor-on-call',
  },
];

export const STD_TEST_STEPS = [
  {
    title: 'Choose your package',
    text: 'Pick a panel above, or message us and we will help you choose.',
  },
  {
    title: 'Book a time',
    text: 'Send your preferred date and time on WhatsApp. We confirm availability.',
  },
  {
    title: 'Sample collection',
    text: 'A DHA-licensed nurse visits your home, hotel or office and collects blood, urine or a swab discreetly.',
  },
  {
    title: 'Doctor-reviewed results',
    text: 'A licensed doctor reviews your report, and results are delivered digitally.',
  },
];

export const STD_TEST_VISIT = [
  {
    title: 'Before your visit',
    points: [
      'No fasting is needed. Eat and drink normally.',
      'Your nurse will tell you if you need to hold your urine before the visit.',
      'Have your Emirates ID or passport ready for registration.',
    ],
  },
  {
    title: 'During your visit',
    points: [
      'The nurse explains each sample and confirms your package.',
      'Blood and urine are collected in the same visit, so you do not need two appointments.',
    ],
  },
  {
    title: 'After your visit',
    points: [
      'Results arrive digitally within the estimated turnaround for your package.',
      'A doctor explains the report and the next steps.',
    ],
  },
];

export const STD_TEST_DETECT_INTRO =
  'Infections in the bloodstream, such as HIV, Hepatitis B and C, and Syphilis, are tested with a blood sample. Bacterial and parasitic infections are usually detected by PCR from urine or a swab. Most packages combine both in one visit.';

export const STD_TEST_INFECTIONS = [
  ['HIV 1 & 2 (4th generation)', 'Virus that affects the immune system. Antigen and antibody test.', 'Blood'],
  ['Syphilis', 'Bacterial infection', 'Blood'],
  ['Hepatitis B and C', 'Viral infections of the liver', 'Blood'],
  ['Hepatitis A', 'Viral liver infection', 'Blood'],
  ['Herpes (HSV-1 and HSV-2)', 'Viral infection', 'Blood or swab'],
  ['Chlamydia and Gonorrhea', 'Common bacterial infections', 'Urine or swab (PCR)'],
  ['Trichomonas', 'Parasitic infection', 'Urine or swab (PCR)'],
  ['Mycoplasma and Ureaplasma', 'Bacteria found in the urogenital tract', 'Urine (PCR)'],
  ['Candida and Gardnerella', 'Yeast and bacterial imbalance', 'Urine or swab'],
  ['HPV', 'Virus with many types, some high-risk', 'Swab or urine (PCR)'],
];

export const STD_TEST_WINDOWS_INTRO =
  'Testing too early can return a false negative. These are approximate ranges, and our team can advise on timing for your situation.';

export const STD_TEST_WINDOWS = [
  ['Trichomonas', '5-7 days'],
  ['Chlamydia and Gonorrhea', '1-2 weeks'],
  ['HIV (4th generation)', '2-6 weeks, with a repeat test at 3 months'],
  ['Syphilis', '3-6 weeks'],
  ['Hepatitis B', 'About 6 weeks'],
  ['Herpes (HSV-1 and HSV-2)', '12-16 weeks'],
];

export const STD_TEST_WINDOW_NOTE =
  'Many STIs cause no symptoms, so a clear symptom check does not rule out infection. Screening can be part of routine health care or follow a possible exposure.';

export const STD_TEST_RESULTS = [
  ['Negative', 'No infection was detected at the time of testing. If you tested inside the window period, a repeat test may be advised.'],
  ['Positive', 'A doctor explains the result, may recommend confirmatory testing, and discusses treatment and follow-up options.'],
  ['Inconclusive', 'The lab may ask for a repeat sample.'],
];

export const STD_TEST_LIMITS = [
  'Screening results depend on the timing of your test relative to exposure.',
  'A negative result inside the window period does not rule out infection.',
  'Some positive screening results need confirmatory testing.',
  'Screening does not replace a medical consultation. If you have symptoms, our doctor can assess you.',
  'Turnaround times are estimates and depend on the lab and the sample.',
];

export const STD_TEST_SETTINGS = [
  ['Setting', 'Your home, hotel or office', 'A clinic or lab'],
  ['Convenience', 'No travel. You choose the time slot.', 'Walk-in options may be available'],
  ['Physical examination', 'Not part of a sample collection visit', 'Possible during the visit'],
  ['Best suited to', 'Screening without symptoms, or a planned test', 'Visible sores, pain or symptoms that need an in-person examination'],
];

export const STD_TEST_AREAS = [
  'Dubai Marina',
  'JLT',
  'Downtown Dubai',
  'Business Bay',
  'Palm Jumeirah',
  'JVC',
  'Al Barsha',
  'DIFC',
  'Jumeirah',
  'Dubai Hills',
  'JBR & Burj Al Arab',
  'Hotels across Dubai',
];

export const STD_TEST_INTERNAL_LINKS = [
  {
    label: 'Lab Test at Home',
    to: '/services/lab-test-at-home',
    text: 'Other blood and urine tests collected at your home, hotel, or office.',
  },
  {
    label: 'Doctor On Call',
    to: '/services/doctor-on-call',
    text: 'A DHA-licensed doctor at your door if you want results explained in person.',
  },
  {
    label: 'Doctor at Hotel',
    to: '/services/doctor-at-hotel',
    text: 'Hotel-room medical care for guests who need a doctor as well as a test.',
  },
  {
    label: 'Discreet STD Test at Home in Dubai for Residents & Tourists',
    to: '/blog/std-test-dubai',
    text: 'How a home or hotel visit works, from booking to confidential results.',
  },
  {
    label: 'Same-Day STD, Vitamin Deficiency, and Full Body Checkups at Home in Dubai',
    to: '/blog/same-day-std-vitamin-full-body-checkups-at-home-dubai',
    text: 'When an STD screen is booked with other same-day lab tests.',
  },
];
