import { FACTS, aed } from '../seo/facts.js';
import physiotherapyImage from '../assets/blog/physiotherapy-at-home-dubai.webp';

const heading = (level, text) => ({ type: 'heading', level, text });
const paragraph = (text) => ({ type: 'paragraph', parts: [text] });
const list = (...items) => ({
  type: 'list',
  items: items.map(([label, text]) => ({ label, text })),
});

export const PHYSIOTHERAPY_AT_HOME_DUBAI_ARTICLE = [
  paragraph(
    'Recovering from an injury, surgery, or chronic musculoskeletal pain requires consistency. In a fast-paced city like Dubai, commuting across Sheikh Zayed Road or Al Khail Road, navigating parking, and waiting in outpatient clinics can create physical strain that works against your recovery.'
  ),
  {
    type: 'paragraph',
    parts: [
      'Physiotherapy at home in Dubai brings DHA-licensed clinical care directly to your residence, villa, or apartment. ',
      { link: 'Home physiotherapy', to: '/services/physiotherapy-at-home' },
      ' lets you focus on guided movement and pain management in a familiar environment, without a clinic commute.',
    ],
  },
  {
    type: 'paragraph',
    parts: [
      {
        italic:
          'Medically reviewed by Mamoona Fatima, Senior Physiotherapist, DHA Licence No. 11035623-003, on 8 December 2026. Last updated 10 December 2026.',
      },
    ],
  },
  {
    type: 'image',
    src: physiotherapyImage,
    alt: 'DHA-licensed physiotherapist guiding a knee exercise during a home visit in a Dubai apartment',
    caption:
      'A mobile physiotherapist in Dubai brings a treatment table and guided exercises to your living space.',
  },
  heading(2, 'Common Challenges Faced During Traditional Clinic Rehab'),
  paragraph(
    'Patients who rely only on outpatient clinic visits often meet practical and physical barriers that interrupt progress.'
  ),
  list(
    [
      'Post-session commute strain:',
      'Sitting in traffic immediately after manual therapy or joint mobilization can re-tighten muscles and aggravate lower back, neck, or knee pain.',
    ],
    [
      'Scheduling friction:',
      'Coordinating work, family responsibilities, and peak traffic hours frequently leads to delayed or missed appointments.',
    ],
    [
      'A gap between the clinic and home:',
      'Exercises practiced on specialized gym machines do not always translate to your own bed height, stairs, bathroom, or home workstation.',
    ],
    [
      'Mobility and safety risks:',
      'For post-operative patients, older adults, or people with balance problems, leaving home increases discomfort, fatigue, and fall risk.',
    ]
  ),
  heading(2, 'How Focused Physiotherapy at Home Solves These Barriers'),
  paragraph(
    'Physical therapy at home adapts evidence-based rehabilitation around your daily routine and living space.'
  ),
  heading(3, '1. Dedicated one-on-one clinical attention'),
  paragraph(
    'During a home visit with SIMS Home Healthcare, your DHA-licensed physiotherapist focuses only on your assessment, hands-on manual therapy, and supervised exercises for the whole session.'
  ),
  heading(3, '2. Real-environment ergonomic and functional assessment'),
  paragraph(
    'Your physiotherapist watches how you move in your actual living space. They can recommend practical changes to your desk, stair use, or chair-to-bed transfers, using your own furniture to reduce everyday strain.'
  ),
  heading(3, '3. Stronger adherence to your rehabilitation schedule'),
  paragraph(
    'Removing travel time makes it easier to keep the sessions in your care plan. Your therapist can then track joint range of motion, muscle activation, and functional milestones from one visit to the next.'
  ),
  heading(3, '4. Portable clinical equipment brought to your doorstep'),
  paragraph(
    'In-home sessions go beyond basic stretching. Physiotherapists arrive with portable clinical tools, such as a treatment table, resistance bands, balance pads, and electrotherapy where it is clinically appropriate, so treatment stays structured.'
  ),
  heading(2, 'Conditions Supported Through In-Home Physiotherapy'),
  paragraph(
    'A DHA-licensed physiotherapist at home can support non-emergency rehabilitation across several clinical areas.'
  ),
  list(
    [
      'Post-surgical rehabilitation:',
      "Guided mobility and strength rebuilding after knee replacement, hip replacement, ACL reconstruction, or spinal procedures, aligned with your surgeon's protocol. Post-surgery rehab at home in Dubai can be paired with nursing care when dressings or daily support are also needed.",
    ],
    [
      'Spine and joint pain:',
      'Conservative management for lower back pain, sciatica, cervical stiffness, shoulder impingement, and frozen shoulder.',
    ],
    [
      'Neurological rehabilitation:',
      'Functional movement, coordination, and balance retraining after stroke, or for chronic neurological conditions.',
    ],
    [
      'Geriatric mobility and fall prevention:',
      'Strength conditioning, safe gait training, and home hazard guidance for older adults.',
    ],
    [
      'Sports and soft-tissue recovery:',
      'Targeted rehabilitation for sprains, strains, and tendinopathies.',
    ]
  ),
  {
    type: 'paragraph',
    parts: [
      {
        bold: 'When not to book a home visit: ',
      },
      'Call 998 or go to the nearest emergency department immediately for acute trauma, a suspected fracture, sudden loss of limb sensation, loss of bladder or bowel control, chest pain, or severe shortness of breath.',
    ],
  },
  heading(2, 'What to Expect During Your First Home Visit in Dubai'),
  list(
    [
      'Initial clinical assessment:',
      'Your physiotherapist reviews your medical history, surgical notes, or imaging reports, and evaluates posture, joint range of motion, strength, and pain triggers.',
    ],
    [
      'Personalized care plan:',
      'Together, you set realistic functional goals, such as climbing stairs comfortably, walking farther, or returning to daily work.',
    ],
    [
      'Hands-on therapy and guided movement:',
      'Sessions combine targeted manual therapy with supervised therapeutic exercises matched to your tolerance.',
    ],
    [
      'A structured home exercise program:',
      'You leave with clear instructions for safe exercises to practise between visits.',
    ]
  ),
  heading(2, 'Areas We Serve Across Dubai'),
  paragraph(
    'SIMS Home Healthcare provides home physiotherapy visits across Business Bay, Downtown Dubai, Dubai Marina, JBR, DIFC, Palm Jumeirah, Jumeirah, JLT, Arabian Ranches, Dubai Hills Estate, JVC, Mirdif, Al Barsha, Dubai Creek Harbour, and Dubai Festival City, and anywhere else in Dubai.'
  ),
  {
    type: 'paragraph',
    parts: [
      'A physiotherapy plan can sit alongside other care at home. Book a ',
      { link: 'doctor at home', to: '/services/doctor-on-call' },
      ' if you need a medical review, ',
      { link: 'nursing care at home', to: '/services/nursing-care-at-home' },
      ' after surgery, or a ',
      { link: 'lab test at home', to: '/services/lab-test-at-home' },
      ' when your clinician wants results before the next session. Read more ',
      { link: 'about SIMS Home Healthcare', to: '/about' },
      '.',
    ],
  },
  paragraph(
    'To schedule a home physiotherapy assessment in Dubai, call or WhatsApp SIMS Home Healthcare at +971 52 523 1028. Share your location, contact details, and a short note on your condition.'
  ),
];

export const PHYSIOTHERAPY_AT_HOME_DUBAI_FAQS = [
  {
    question: 'Are your physiotherapists licensed by the Dubai Health Authority (DHA)?',
    answer:
      'Yes. All clinical visits are conducted by DHA-licensed physiotherapists. You can ask to see the DHA licence before you book.',
  },
  {
    question: 'How much space is required at home for a session?',
    answer:
      'A clear floor area roughly the size of a standard yoga mat in your living room or bedroom is enough for a portable treatment table and guided movement exercises.',
  },
  {
    question: "Do I need a doctor's referral before booking physiotherapy at home?",
    answer:
      'You can book an initial physiotherapy assessment directly. If you are recovering from recent surgery, or you plan to submit an insurance claim, keep your hospital discharge summary, physician referral, and imaging reports available.',
  },
  {
    question: 'How long does a home physiotherapy session last?',
    answer:
      `A standard session lasts 60 minutes. The price starts from ${aed(FACTS.prices.physioBasic)}. Your physiotherapist confirms the plan after the assessment.`,
  },
];
