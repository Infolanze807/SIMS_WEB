const heading = (level, text) => ({ type: 'heading', level, text });
const paragraph = (parts) => ({ type: 'paragraph', parts: Array.isArray(parts) ? parts : [parts] });

export const BLOOD_TEST_PREPARATION_DUBAI_FAQS = [
  {
    question: 'I ate breakfast. Can I still do my test?',
    answer:
      'Tell the team what you ate and when. Fasting glucose/lipids may need rescheduling. HbA1c/CBC often can continue.',
  },
  {
    question: 'Should I take my morning medicine?',
    answer:
      'Take prescribed medicine unless your doctor advises otherwise. Tell the nurse what you took.',
  },
  {
    question: 'Can sample collection happen at my hotel?',
    answer:
      'Yes, home/hotel/office collection is available in Dubai. Inform hotel reception and keep a well-lit space ready.',
  },
  {
    question: 'Do children need fasting?',
    answer:
      'Depends on test and age. Share age when booking. Parents/guardians must be present.',
  },
  {
    question: 'How much does it cost?',
    answer:
      'Price depends on tests selected. Ask for full total including visit fee before booking.',
  },
];

export const BLOOD_TEST_PREPARATION_DUBAI_ARTICLE = [
  paragraph(
    'Many people in Dubai book a blood test, then worry about one question: "Can I eat before this?" The answer depends on the test. Getting preparation wrong can mean a repeat sample, delayed results, or a result that does not reflect your usual health.',
  ),
  paragraph(
    'This guide from SIMS Home Healthcare explains fasting, timing, medicines and common mistakes in simple steps, so your sample is collected correctly the first time at home, hotel or office.',
  ),
  heading(2, 'Do you need to fast before a blood test?'),
  paragraph('Not every test needs fasting.'),
  paragraph('Tests that often need 8-12 hours fasting:'),
  {
    type: 'bullets',
    items: [
      'Fasting blood glucose',
      'Lipid profile, when your doctor asks for fasting lipids',
      'Some metabolic panels',
    ],
  },
  paragraph('Tests that usually do not need fasting:'),
  {
    type: 'bullets',
    items: [
      'HbA1c (average sugar over about 3 months)',
      'Complete blood count (CBC)',
      'Thyroid profile, unless your doctor advises otherwise',
      'Vitamin D and many vitamin tests',
    ],
  },
  paragraph(
    'Always confirm when booking. If you have diabetes and use insulin or glucose-lowering medicine, ask your doctor how to fast safely. Do not fast longer than advised.',
  ),
  heading(2, 'Can you drink water while fasting?'),
  paragraph(
    'Plain water is usually allowed and can make blood collection easier. Avoid tea, coffee, juice, milk, energy drinks and chewing gum with sugar during fasting unless your doctor says otherwise.',
  ),
  heading(2, '7 mistakes that can affect blood test results'),
  {
    type: 'ordered-list',
    items: [
      {
        label: 'Eating before a fasting test',
        text: '- raises glucose and triglycerides.',
      },
      {
        label: 'Taking biotin supplements before thyroid tests',
        text: '- high-dose biotin can distort some hormone results. Tell the nurse about supplements.',
      },
      {
        label: 'Stopping prescribed medicine without advice',
        text: '- never stop medicine unless your doctor tells you.',
      },
      {
        label: 'Heavy exercise just before collection',
        text: '- can affect some muscle and metabolic markers.',
      },
      {
        label: 'Alcohol the night before',
        text: '- can affect liver and lipid results.',
      },
      {
        label: 'Not telling the nurse about blood thinners, fainting history or easy bruising.',
        text: '',
      },
      {
        label: 'Booking at the wrong time',
        text: '- some hormone tests are best in the morning. Ask when booking.',
      },
    ],
  },
  heading(2, 'What time is best for blood collection in Dubai?'),
  paragraph(
    'Morning collection suits fasting tests and many hormone tests. For non-fasting tests, choose a time when you are hydrated and relaxed. In Dubai heat, drink plain water if fasting rules allow, especially for home or hotel visits in areas like Dubai Marina, Downtown Dubai, Jumeirah, Business Bay, Al Barsha and JVC.',
  ),
  heading(2, 'How SIMS Home Healthcare collects your sample'),
  paragraph(
    'SIMS is a DHA-licensed home healthcare provider in Dubai, Facility Licence 6394609. A DHA-licensed nurse confirms your identity and requests tests, cleans the skin, collects the sample using sterile single-use supplies, labels tubes at your side, and sends the sample for laboratory analysis.',
  ),
  paragraph('Press the site for a few minutes after collection. A small bruise can be normal.'),
  paragraph([
    'For booking collection, see our ',
    { link: 'lab tests at home in Dubai', to: '/services/lab-test-at-home' },
    '. Call or WhatsApp +971 52 523 1028.',
  ]),
  paragraph([
    'Related services: ',
    { link: 'vitamin and mineral tests', to: '/services/vitamin-minerals-test-at-home' },
    ', ',
    { link: 'hormone tests', to: '/services/hormones-lab-test' },
    ', ',
    { link: 'allergy tests', to: '/services/allergy-food-intolerance-test' },
    ' - confirm availability and preparation for your specific panel.',
  ]),
  heading(2, 'When will results come?'),
  paragraph(
    'Result time depends on the test. Confirm expected time when booking within 12 to 24 Hours. A result outside the reference range does not always mean disease. Discuss abnormal results with a doctor.',
  ),
  paragraph([
    'SIMS Doctor on Call can help review results at home or hotel: ',
    { link: 'doctor on call', to: '/services/doctor-on-call' },
    '.',
  ]),
  paragraph(
    'Emergency warning: chest pain, severe breathing difficulty, stroke signs, heavy bleeding or loss of consciousness - call 998 immediately. Do not wait for a blood test.',
  ),
  heading(2, 'Book with correct preparation'),
  paragraph(
    'WhatsApp SIMS Home Healthcare +971 52 523 1028 with test name, location and preferred time. We will confirm fasting and timing before the nurse visit.',
  ),
];
