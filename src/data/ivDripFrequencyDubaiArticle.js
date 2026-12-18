const heading = (level, text) => ({ type: 'heading', level, text });
const paragraph = (parts) => ({ type: 'paragraph', parts: Array.isArray(parts) ? parts : [parts] });

export const IV_DRIP_FREQUENCY_DUBAI_FAQS = [
  {
    question: 'How often can I receive IV therapy?',
    answer:
      'Frequency depends on your formula, dose, health and goal. Many wellness clients book weekly or every two weeks for a defined plan, while hydration and hangover drips are usually as needed. A clinician should review repeat treatment.',
  },
  {
    question: 'Can I get an IV drip every day?',
    answer:
      'Daily IV drips are not a routine wellness recommendation. Repeated daily fluids or high-dose vitamins can create risks and may hide an underlying illness. Get a medical assessment if you feel you need IV treatment every day.',
  },
  {
    question: 'How often should I get a glutathione drip?',
    answer:
      'Glutathione is normally booked as spaced sessions in a reviewed course, not daily. Your clinician should agree the interval, number of sessions, expected results and stop/review point before treatment.',
  },
  {
    question: 'How often should I get NAD+ IV therapy?',
    answer:
      'NAD+ should be spaced, slowly infused and monitored. Exact frequency depends on dose, response, medical history and clinician advice; it is not a daily energy treatment.',
  },
  {
    question: 'Do I need a blood test before IV therapy?',
    answer:
      'A blood test is not always required for a one-off hydration drip, but it is often sensible before repeat vitamin, mineral, iron, glutathione or NAD+ plans, or if fatigue and weakness persist.',
  },
  {
    question: 'When should I see a doctor instead of booking another drip?',
    answer:
      'See a doctor if symptoms keep returning, you need fluids repeatedly, you develop side effects, or you have fever, vomiting, diarrhoea, dizziness, swelling, breathlessness or worsening weakness.',
  },
];

export const IV_DRIP_FREQUENCY_DUBAI_ARTICLE = [
  paragraph([
    { bold: 'Quick answer: ' },
    'There is no single safe schedule for everyone. How often you can get an IV drip in Dubai depends on the formula, dose, your health, medicines, kidney and heart function, and why you are having treatment. Many wellness clients book IV therapy weekly or every two weeks for ongoing goals, while hydration or hangover drips are usually booked as needed. Glutathione and NAD+ plans should be spaced and reviewed by a clinician rather than repeated daily. If you feel you need IV fluids again and again, get assessed first — frequent symptoms can be a sign of an underlying problem that needs diagnosis, not another drip.',
  ]),
  paragraph([
    'SIMS Home Healthcare provides ',
    { link: 'IV therapy at home', to: '/services/iv-therapies' },
    ' in Dubai by DHA-licensed medical professionals at your home, hotel or office, typically arriving across Dubai in 30–45 minutes depending on location. Every repeat session should still start with a suitability check. For a wider look at drip types, read ',
    { link: 'IV drips at home in Dubai', to: '/blog/iv-drip-at-home-dubai' },
    '. Book or ask for clinician advice on +971 52 523 1028.',
  ]),
  heading(2, 'IV drip frequency by goal: a practical guide'),
  {
    type: 'table',
    headers: ['IV drip type', 'Typical booking pattern', 'Important caution'],
    rows: [
      ['Hydration IV drip', 'As needed for dehydration, heat, travel or illness', 'Repeated dehydration needs medical assessment and may need lab tests'],
      ['Hangover IV drip', 'Occasionally, after alcohol-related dehydration', 'Not a daily recovery routine; repeated heavy drinking needs medical support'],
      ['Immunity / vitamin IV drip', 'Weekly to monthly during a defined wellness plan, if suitable', 'More vitamins are not always better; dose and deficiencies matter'],
      ['Energy / Myers\' cocktail IV drip', 'Every 1–4 weeks in a clinician-reviewed plan', 'Persistent fatigue should be investigated, not only treated with drips'],
      ['Glutathione / beauty glow IV drip', 'Spaced sessions in a reviewed course, not daily', 'Results vary; avoid guaranteed skin-lightening claims'],
      ['NAD+ IV therapy', 'Spaced premium sessions with slow, monitored infusion', 'Dose, speed and suitability must be set clinically'],
      ['Athletic recovery IV drip', 'Around intense training or events, as advised', 'Fluids and electrolytes must match sweat loss and medical history'],
    ],
  },
  paragraph({
    italic:
      'These are general booking patterns, not a personal medical recommendation. Your clinician may advise a longer gap, a different formula, lab tests first, or no IV therapy at all.',
  }),
  heading(2, 'Why is there no fixed IV drip schedule for everyone?'),
  paragraph(
    'Two people can book the same drip for very different reasons. A healthy traveller who is dehydrated after a long flight is not the same as a person with kidney disease, heart failure, uncontrolled blood pressure, diabetes, pregnancy, or regular medication that interacts with IV ingredients.',
  ),
  paragraph('Safe IV drip frequency depends on:'),
  {
    type: 'list',
    items: [
      { label: 'Formula and dose:', text: 'Fluids, electrolytes, vitamin C, B vitamins, glutathione, magnesium and NAD+ do not carry the same considerations.' },
      { label: 'Your health history:', text: 'Kidney, heart, liver and lung conditions can change whether IV fluids are safe and how much fluid is appropriate.' },
      { label: 'Medicines and supplements:', text: 'Some ingredients can interact with prescribed medicines or duplicate high-dose supplements you already take.' },
      { label: 'Lab results:', text: 'Repeated vitamin or mineral therapy is safer when guided by blood tests instead of guesswork.' },
      { label: 'Your goal:', text: 'One-off recovery is different from a weekly wellness routine or a skin-glow course.' },
    ],
  },
  paragraph(
    'That is why a proper IV therapy at home visit starts with questions, vital signs and a suitability check — even if you had the same drip before.',
  ),
  heading(2, 'Can you get an IV drip every week?'),
  paragraph(
    'Some people book weekly IV therapy for a short, defined period, such as recovery, travel-heavy weeks, or a clinician-reviewed vitamin plan. Weekly treatment is not automatically safe or necessary for everyone, and it should not continue indefinitely without review.',
  ),
  paragraph('Before booking weekly IV drips in Dubai, ask:'),
  {
    type: 'list',
    items: [
      { label: 'What exact ingredients and doses am I receiving?', text: '' },
      { label: 'What goal are we measuring, and when will we review whether it is working?', text: '' },
      { label: 'Do I need blood tests before continuing?', text: '' },
      { label: 'Could oral fluids, food, sleep or supplements meet the same goal more safely?', text: '' },
      { label: 'What symptoms mean I should stop and see a doctor instead?', text: '' },
    ],
  },
  paragraph([
    'If fatigue, weakness, dizziness, nausea or dehydration keep returning, book a ',
    { link: 'doctor on call in Dubai', to: '/services/doctor-on-call' },
    ' for assessment rather than repeating drips. A ',
    { link: 'lab test at home in Dubai', to: '/services/lab-test-at-home' },
    ' may help check issues such as anemia, vitamin deficiency, thyroid problems, infection, kidney function or blood sugar, depending on your symptoms and doctor\'s advice.',
  ]),
  heading(2, 'How often can you get a glutathione IV drip?'),
  paragraph(
    'Glutathione drips are usually booked as a spaced course for skin radiance and antioxidant support, not as a daily treatment. Frequency and total number of sessions should be agreed after assessment, with realistic expectations: results vary, and no provider should guarantee permanent skin lightening or a specific shade change.',
  ),
  paragraph(
    'Stop and seek medical advice if you develop rash, itching, swelling, breathing difficulty, severe headache, nausea, fever, or pain or redness at the IV site. Tell the clinician about asthma, allergies, pregnancy, breastfeeding, kidney or liver disease, and all medicines or skin treatments you use.',
  ),
  heading(2, 'How often can you get NAD+ IV therapy?'),
  paragraph(
    'NAD+ IV therapy is a premium, slower infusion that should be spaced and monitored. It is not a quick daily energy shot. Dose and infusion speed matter because fast administration can cause discomfort such as nausea, headache, flushing or chest tightness in some people.',
  ),
  paragraph(
    'A clinician should review your heart history, blood pressure, medicines, pregnancy status and previous reactions before each NAD+ session. If your main problem is persistent exhaustion, poor sleep, low mood or reduced concentration, medical assessment and lab tests may be more important than repeating NAD+.',
  ),
  heading(2, 'Signs you may be getting IV drips too often'),
  paragraph('Book a medical review instead of another drip if you notice:'),
  {
    type: 'bullets',
    items: [
      'You need IV fluids repeatedly to feel normal',
      'Bruising, vein pain, swelling or repeated difficult cannulation',
      'Rash, itching, flushing, headache, nausea or fever after sessions',
      'Swelling of feet or legs, breathlessness or rapid weight gain after fluids',
      'Ongoing vomiting, diarrhoea, fever, weakness or dizziness',
      'No improvement in the goal you are paying to treat',
      'You are increasing dose or frequency without lab tests or clinician review',
    ],
  },
  paragraph(
    'For life-threatening symptoms such as chest pain, severe breathing difficulty, fainting, confusion, seizure, severe bleeding or loss of consciousness, call 998 in the UAE immediately.',
  ),
  heading(2, 'Do you need blood tests before repeat IV therapy?'),
  paragraph(
    'Not every one-off hydration drip needs blood tests, but repeated vitamin, mineral, glutathione, iron or NAD+ therapy is safer when the plan is based on your health history and, where appropriate, lab results. Blood tests can help avoid unnecessary high doses and identify causes of fatigue or weakness that a drip cannot fix.',
  ),
  paragraph([
    'With SIMS Home Healthcare, you can combine clinician advice with ',
    { link: 'lab tests at home', to: '/services/lab-test-at-home' },
    ', a ',
    { link: 'doctor at home in Dubai', to: '/services/doctor-on-call' },
    ', or follow-up ',
    { link: 'nurse at home', to: '/services/nursing-care-at-home' },
    ' care if monitoring or recovery support is needed.',
  ]),
  heading(2, 'What should you ask before booking your next IV drip?'),
  paragraph('Use this checklist with any IV drip provider in Dubai:'),
  {
    type: 'ordered-list',
    items: [
      { label: 'Are you DHA-licensed, and who will administer my drip?', text: '' },
      { label: 'What is the exact formula, dose and infusion time?', text: '' },
      { label: 'What assessment and vital-signs checks do you do first?', text: '' },
      { label: 'Is this formula suitable with my conditions and medicines?', text: '' },
      { label: 'How often do you recommend it for my goal, and when do we review?', text: '' },
      { label: 'What side effects should I watch for during and after treatment?', text: '' },
      { label: 'What is the total price, including visit, kit, travel and add-ons?', text: '' },
      { label: 'What happens if I feel unwell during the infusion?', text: '' },
    ],
  },
  heading(2, 'Book IV therapy at home in Dubai — with a safe schedule'),
  paragraph(
    'Whether you need one hydration drip after travel or a reviewed wellness plan, SIMS Home Healthcare can advise on the right formula and spacing after assessment.',
  ),
  paragraph(
    'Call or WhatsApp: +971 52 523 1028. Location: AB Center, 207 Sheikh Zayed Rd, Al Barsha First, Al Barsha, Dubai, UAE. Availability: 24/7 across Dubai — home, hotel and office visits.',
  ),
  paragraph([
    'Explore ',
    { link: 'all our services', to: '/services' },
    ' or learn more ',
    { link: 'about SIMS Home Healthcare', to: '/about' },
    '.',
  ]),
  paragraph(
    'Safety note: IV therapy is subject to clinical assessment and suitability. Individual results vary, and IV therapy does not replace emergency, hospital or ongoing medical care. For life-threatening emergencies in the UAE, call 998.',
  ),
];
