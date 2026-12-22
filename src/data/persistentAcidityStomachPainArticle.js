import acidityImage from '../assets/blog/acidity-stomach-pain-doctor-at-home-dubai.webp';

const heading = (level, text) => ({ type: 'heading', level, text });
const paragraph = (text) => ({ type: 'paragraph', parts: [text] });
const list = (...items) => ({
  type: 'list',
  items: items.map(([label, text]) => ({ label, text })),
});

export const PERSISTENT_ACIDITY_STOMACH_PAIN_ARTICLE = [
  paragraph(
    'Experiencing heartburn once in a while after a heavy evening meal is a common occurrence. However, when a localized burning sensation behind the breastbone, acid regurgitation into the throat, or a continuous aching in the upper abdomen recurs consistently over a two-week period, standard over-the-counter antacids typically fail to address the core clinical cause. Without proper evaluation, long-term gastric acidity and localized stomach pain—frequently linked to Gastroesophageal Reflux Disease (GERD), acute or chronic gastritis, or a Helicobacter pylori (H. pylori) bacterial infection—can progressively damage the mucosal lining of the esophagus and stomach.'
  ),
  {
    type: 'image',
    src: acidityImage,
    alt: 'DHA-licensed doctor examining a patient with persistent acidity and stomach pain at home in Dubai',
    caption:
      'A home visit doctor in Dubai can examine, test, and treat persistent acidity and stomach pain within 30 to 45 minutes.',
  },
  {
    type: 'paragraph',
    parts: [
      'In a fast-paced urban environment like Dubai, acute digestive distress often conflicts with daily responsibilities. Navigating heavy traffic along major arteries like Sheikh Zayed Road or Al Khail Road while managing severe stomach discomfort or nausea presents a significant hurdle to visiting an outpatient clinic. Requesting a ',
      { link: 'doctor at home in Dubai', to: '/services/doctor-at-home' },
      ' or a ',
      { link: 'DHA-licensed physician', to: '/services/doctor-on-call' },
      ' via SIMS Home Healthcare (located in Al Barsha 1, DHA License No. 6394609) provides comprehensive physical examinations, doorstep laboratory diagnostics, and targeted intravenous (IV) medical relief direct to your residence, office, or hotel room within 30 to 45 minutes.',
    ],
  },
  heading(2, 'How Daily Routines Across Dubai Communities Influence Gastric Health'),
  paragraph(
    'SIMS Home Healthcare professionals providing medical care across Dubai regularly identify specific lifestyle patterns and environmental factors that contribute to digestive disorders within distinct local areas:'
  ),
  list(
    [
      'Commercial & Financial Districts (Downtown Dubai, Business Bay, DIFC, JLT):',
      'Corporate schedules frequently involve high caffeine intake on an empty stomach, irregular meal times, and late-evening dining. Recumbent positioning shortly after consuming large meals can compromise the lower esophageal sphincter, causing nocturnal acid reflux and vocal irritation upon waking.',
    ],
    [
      'Coastal & Hospitality Hubs (Dubai Marina, JBR, Palm Jumeirah, Bluewaters):',
      'Residents and international visitors in these regions frequently report acute gastric distress, localized gastritis, or dehydration following rich meals, warm weather exposure, or jet lag after long-distance travel.',
    ],
    [
      'Suburban Residential Estates (Arabian Ranches, Dubai Hills Estate, Mirdif, Jumeirah):',
      'In multi-generational households, elderly family members may experience chronic upper abdominal discomfort associated with regular routine medications, such as non-steroidal anti-inflammatory drugs (NSAIDs) or long-standing H. pylori colonization, which benefits from consistent home clinical oversight.',
    ],
    [
      'High-Density Residential Zones (Jumeirah Village Circle [JVC], Al Barsha, Deira, Bur Dubai):',
      'Dense daily schedules and traditional late-evening family dining patterns make accessible home nursing care and on-site diagnostic testing a practical solution for immediate medical management.',
    ]
  ),
  heading(2, 'Five Medical Factors Contributing to Persistent Acidity and Upper Abdominal Pain'),
  paragraph(
    'When standard oral antacids provide insufficient relief, a home visit doctor evaluates several primary diagnostic possibilities:'
  ),
  list(
    [
      'Gastroesophageal Reflux Disease (GERD):',
      'Chronic reflux of gastric acid into the esophagus resulting from transient relaxations or weakness of the lower esophageal sphincter, leading to persistent heartburn and acid regurgitation.',
    ],
    [
      'Gastritis:',
      'Acute or chronic inflammation of the gastric mucosa, commonly caused by H. pylori bacterial infection, regular use of anti-inflammatory medications (such as ibuprofen or aspirin), or physiological stress.',
    ],
    [
      'Peptic Ulcer Disease:',
      'Mucosal lesions developing within the stomach lining or the duodenal region of the small intestine, characteristically presenting as a localized burning pain between meals or during early morning hours.',
    ],
    [
      'Gallbladder & Biliary Colic:',
      'Sharp discomfort localized to the right upper quadrant of the abdomen, frequently triggered 30 to 60 minutes after consuming meals high in dietary fats.',
    ],
    [
      'Hiatal Hernia:',
      'A structural variation where a portion of the upper stomach protrudes upward through the diaphragmatic hiatus, exacerbating acid reflux symptoms during recumbency or forward bending.',
    ]
  ),
  heading(2, 'Differentiating Mild Indigestion from Chronic Gastric Symptoms'),
  paragraph(
    'While occasional digestive discomfort may resolve spontaneously, persistent symptoms warrant formal medical assessment. The following clinical overview outlines key differences:'
  ),
  {
    type: 'table',
    headers: ['Health Indicator', 'Occasional Indigestion', 'Persistent Acidity / Stomach Pain'],
    rows: [
      [
        'Symptom Frequency',
        'Occurs isolated once or twice per month, typically following high-volume or spiced meals.',
        'Recurs two or more days per week for a period exceeding 14 consecutive days.',
      ],
      [
        'Response to OTC Antacids',
        'Resolves following a single standard dose of over-the-counter antacids.',
        'Temporary response only, with symptoms recurring rapidly and requiring higher dosages.',
      ],
      [
        'Impact on Sleep',
        'Does not typically disrupt sleep once established.',
        'Wakes the individual due to coughing, throat irritation, or acute retrosternal burning.',
      ],
      [
        'Associated Clinical Indicators',
        'Mild postprandial fullness or transient abdominal gas.',
        'Persistent nausea, painful swallowing (odynophagia), vocal hoarseness, or ongoing fatigue.',
      ],
    ],
  },
  heading(2, 'Red Flag Symptoms Requiring Emergency Hospital Care'),
  paragraph(
    'While home healthcare services can manage many presentations of gastritis, acid reflux, and general abdominal pain, certain symptoms indicate severe medical conditions that require immediate emergency department transport (contact 998 for Dubai Ambulance services):'
  ),
  {
    type: 'bullets',
    items: [
      'Retrosternal pressure, tightness, or severe burning accompanied by dyspnea, diaphoresis, lightheadedness, or pain radiating to the jaw, neck, or left arm.',
      'Hematemesis (vomiting fresh blood) or dark, altered blood resembling coffee grounds.',
      'Melena (passage of black, tarry, foul-smelling stools).',
      'Acute, severe, or sudden-onset abdominal pain associated with abdominal rigidity or severe tenderness to touch.',
      'Progressive dysphagia (difficulty swallowing), persistent unexplained weight loss, or persistent vomiting.',
    ],
  },
  heading(2, 'The SIMS Home Healthcare Clinical Visit Process'),
  paragraph(
    'Utilizing mobile doctor services from SIMS Home Healthcare (DHA License No. 6394609) avoids unnecessary travel during illness and allows clinicians to evaluate the patient’s immediate home environment, dietary patterns, and current medication inventory.'
  ),
  list(
    [
      'Comprehensive On-Site Physical Examination:',
      'Within 30 to 45 minutes of booking, a DHA-licensed General Practitioner arrives at your location. The visit includes vital signs measurement, systematic abdominal palpation, and a thorough medical history review. Care teams include multilingual medical staff fluent in English, Arabic, Hindi, Urdu, and Tagalog.',
    ],
    [
      'On-Site Diagnostics & Cardiac Evaluation:',
      'Accompanying DHA-registered nursing personnel can perform immediate blood sampling and stool collection at home. Diagnostic capabilities include H. pylori antigen testing, Complete Blood Count (CBC) for anemia screening, and comprehensive metabolic, liver, and pancreatic enzyme panels. When upper abdominal pain presents alongside atypical chest discomfort, an immediate 12-lead electrocardiogram (ECG) is performed to rule out acute cardiac involvement.',
    ],
    [
      'Intravenous (IV) Symptom Management:',
      'In cases of acute gastritis or active vomiting where oral medications cannot be retained, nursing staff administer physician-prescribed IV hydration fluids alongside antiemetic agents and proton pump inhibitors (PPIs) for rapid symptom stabilization.',
    ]
  ),
  heading(2, 'Initial Self-Care Measures Prior to Medical Arrival'),
  paragraph(
    'If a physician home visit has been scheduled, the following evidence-based measures can help minimize gastric acid irritation while awaiting arrival:'
  ),
  list(
    [
      'Maintain an Upright Posture:',
      'Remain seated or standing for at least three hours post-meal to allow gravity to hinder acid migration into the esophagus.',
    ],
    [
      'Optimize Resting Position:',
      'If resting, elevate the head and upper torso by 6 to 8 inches using a structured wedge support rather than standard pillows, which only flex the neck.',
    ],
    [
      'Hydrate with Small Sips of Water:',
      'Consume room-temperature water in small amounts to assist in clearing residual acid from the lower esophagus.',
    ],
    [
      'Avoid Known Dietary Irritants:',
      'Temporarily restrict intake of caffeinated beverages, carbonated drinks, citrus products, tomato preparations, high-fat items, and spicy seasonings.',
    ]
  ),
];

export const PERSISTENT_ACIDITY_STOMACH_PAIN_FAQS = [
  {
    question: 'What is the expected response time for a SIMS Home Healthcare visit in Dubai?',
    answer:
      'Operating from Al Barsha 1 with mobile clinical teams positioned across the emirate, DHA-licensed physicians and nurses reach locations across Dubai Marina, Downtown Dubai, Business Bay, Palm Jumeirah, JVC, and Arabian Ranches within 30 to 45 minutes, 24 hours a day.',
  },
  {
    question: 'Can diagnostic testing for H. pylori be completed during a home visit?',
    answer:
      'Yes. A DHA-registered nurse collects the necessary stool or blood samples directly at your residence. Samples are processed via certified diagnostic laboratories, with digital results and targeted treatment protocols provided by your attending physician within 12 to 24 hours.',
  },
  {
    question: 'Are home healthcare services available for visitors residing in Dubai hotels?',
    answer:
      'Yes. Hotel guests and short-term residents in areas such as JBR, Downtown Dubai, Palm Jumeirah, Al Barsha, and Deira can access 24/7 on-site doctor consultations. Patients receive full diagnostic reports and official itemized documentation suitable for processing through international travel health insurance plans.',
  },
  {
    question:
      'What are the benefits of home medical visits for elderly individuals with chronic stomach pain?',
    answer:
      'For senior patients living in areas such as Arabian Ranches, Jumeirah, Mirdif, and Dubai Hills Estate, home clinical visits eliminate physical travel demands, reduce exposure to healthcare-acquired pathogens, and allow the physician to directly inspect all daily medications to identify potential gastrointestinal side effects.',
  },
];
