import { FACTS } from '../seo/facts.js';
import hotelDoctorImage from '../assets/blog/doctor-iv-lab-tests-dubai-hotels.webp';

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

export const HOTEL_DOCTOR_IV_LAB_TESTS_DUBAI_ARTICLE = [
  {
    type: 'paragraph',
    parts: [
      'A ',
      { link: 'doctor on call in Dubai', to: '/services/doctor-on-call' },
      ' delivers 24/7, DHA-licensed medical consultations, IV drip therapy, bedside lab tests, and prescriptions directly inside your hotel room across every area of Dubai within 30 to 45 minutes. Instead of navigating city traffic or waiting in crowded hospital lobbies, hotel guests, tourists, and business travelers receive private, unhurried medical care—without leaving their accommodation.',
    ],
  },
  {
    type: 'image',
    src: hotelDoctorImage,
    alt: 'DHA-licensed doctor treating a hotel guest in their room in Dubai',
    caption:
      'In-room doctor visits, IV drip therapy, and lab tests for hotel guests across Dubai.',
  },
  heading(2, 'Serving Every Neighborhood & Hotel District Across Dubai'),
  paragraph(
    'SIMS Home Healthcare provides full citywide coverage across all residential communities, commercial hubs, and major hotel zones in Dubai—24 hours a day, 7 days a week. Whether you are staying at a beachfront resort, a Downtown skyscraper hotel, an airport transit property, or a serviced apartment, a mobile medical team is dispatched to your location within 30 to 45 minutes.'
  ),
  heading(3, 'Key Hotel-Focused Areas & Tourist Hubs Covered'),
  list(
    [
      'Downtown Dubai & Business Bay:',
      'Rapid dispatch to luxury hotels, serviced residences, and corporate towers near Burj Khalifa, Dubai Mall, and Dubai Canal.',
    ],
    [
      'Dubai Marina, Jumeirah Beach Residence (JBR) & Bluewaters Island:',
      'On-demand medical visits for beachfront resorts, marina hotels, and holiday apartments.',
    ],
    [
      'Palm Jumeirah & Jumeirah Beach:',
      'Private, discreet bedside care for island resorts, boutique hotels, and coastal villas.',
    ],
    [
      'DIFC, Sheikh Zayed Road & Trade Centre (DWTC):',
      'Fast-response physician visits tailored for business travelers, conference attendees, and executive hotels.',
    ],
    [
      'Al Barsha, Mall of the Emirates & Dubai Hills:',
      'Prompt hotel and serviced-apartment care across central Dubai.',
    ],
    [
      'Deira, Bur Dubai, Dubai Creek Harbour & DXB Airport Corridor:',
      '24/7 medical support for transit travelers, airport hotels, and heritage-district stays.',
    ],
    [
      'Dubai South, Expo City, JLT & Motor City:',
      'Full coverage extending across southern and suburban hotel districts and residential communities.',
    ]
  ),
  heading(2, 'Why Hotel Guests in Dubai Need On-Demand Medical Care'),
  paragraph(
    'Falling ill while traveling is disruptive, particularly when you are unfamiliar with local healthcare facilities or working around a tight schedule. While Dubai offers world-class hospitals, traveling to a clinic introduces unnecessary delays during a short stay.'
  ),
  list(
    [
      'Extreme Climate & Dehydration:',
      'High temperatures and humidity—especially in summer—frequently cause dehydration, heat exhaustion, or sun-related fatigue among visitors unaccustomed to the region.',
    ],
    [
      'Jet Lag & Travel Fatigue:',
      'Long-haul flights into Dubai often trigger severe headaches, disrupted sleep cycles, and lowered immunity right when your trip begins.',
    ],
    [
      'Dietary & Environmental Adjustments:',
      'Sudden changes in cuisine, water, and heavy indoor air conditioning commonly lead to acute stomach upset, colds, sore throats, or sinus irritation.',
    ],
    [
      'Zero Disruption for Business & Leisure:',
      'Executives attending conferences and families on vacation avoid losing valuable hours in transit or clinic waiting rooms.',
    ],
    [
      'Expatriates & Extended-Stay Guests:',
      'Long-stay visitors and expats living far from home benefit from rapid, personalized care without hospital wait times.',
    ]
  ),
  heading(2, 'Core In-Room Medical Services for Dubai Hotel Guests'),
  paragraph(
    'SIMS Home Healthcare provides comprehensive bedside care designed to treat routine illnesses, minor injuries, and non-life-threatening urgent conditions directly inside your hotel room:'
  ),
  list(
    [
      '24/7 Hotel Doctor Consultations:',
      'Thorough bedside physical exams, vital signs monitoring, and accurate diagnoses for fevers, seasonal flu, colds, sore throats, migraines, ear infections, and food poisoning.',
    ],
    [
      'In-Room IV Drip Therapy & Hydration:',
      'Fast-acting intravenous fluids, electrolytes, and vitamins administered by licensed clinicians to rapidly relieve severe dehydration, jet lag, heat exhaustion, and travel fatigue.',
    ],
    [
      'Bedside Lab Tests & Diagnostics:',
      'Point-of-care sample collection in your hotel room—including blood panels and rapid respiratory or viral tests—with results reviewed directly by your physician.',
    ],
    [
      'Prescriptions & Hotel Medication Delivery:',
      'Valid UAE prescriptions issued on the spot, with direct coordination to have medications delivered from a nearby pharmacy straight to your hotel room or concierge.',
    ],
    [
      'Pediatric & Elderly Hotel Care:',
      'Gentle, stress-free medical care for children with sudden fevers and seniors with mobility limitations who recover best in familiar, private surroundings.',
    ],
    [
      'Minor Injury & Chronic Condition Care:',
      'Wound dressing for minor cuts, sprains, and strains, plus blood pressure, blood glucose, and asthma monitoring for travelers managing ongoing health conditions.',
    ]
  ),
  heading(2, 'Hotel Room Doctor vs. Visiting a Clinic in Dubai'),
  {
    type: 'table',
    headers: [
      'Care Factor',
      'SIMS Home Healthcare (Hotel Room Visit)',
      'Traditional Clinic or Hospital Visit',
    ],
    rows: [
      [
        'Arrival & Wait Time',
        '30–45 minutes across all Dubai hotel zones',
        'Appointment booking delays plus waiting room queues',
      ],
      [
        'Travel & Logistics',
        'Zero travel required; rest comfortably in bed',
        'Navigating Dubai traffic and heat via taxi or ride-hail',
      ],
      [
        'Consultation Quality',
        'Unhurried, focused 1-on-1 physician attention',
        'Often rushed due to high outpatient volume',
      ],
      [
        'Privacy & Hygiene',
        'Complete room privacy; zero exposure to waiting-room germs',
        'Shared public waiting areas with other sick patients',
      ],
      [
        'Labs & Prescriptions',
        'Bedside lab collection, IV drips, and medicine delivery',
        'Separate queues for laboratory tests and pharmacy pickup',
      ],
    ],
  },
  heading(2, 'How an In-Room Hotel Medical Visit Works'),
  orderedList(
    [
      'Book Your Visit:',
      'Contact SIMS Home Healthcare via WhatsApp or phone—or ask your hotel concierge to arrange a visit—sharing your hotel name, area, room number, and primary symptoms.',
    ],
    [
      'Rapid Physician Dispatch:',
      'A DHA-licensed doctor and clinical nurse are dispatched immediately from the nearest response team, arriving anywhere in Dubai within 30 to 45 minutes.',
    ],
    [
      'Comprehensive Bedside Assessment:',
      'Your physician reviews your medical history, checks vital signs, evaluates your symptoms, and performs a thorough physical examination.',
    ],
    [
      'Immediate Treatment, IV Therapy & Prescriptions:',
      'You receive on-the-spot care—such as injections, nebulization, or IV hydration therapy—alongside a digital prescription or pharmacy delivery to your hotel.',
    ],
    [
      'Diagnostics & Continuity of Care:',
      'If required, the team collects lab samples in your room, explains your results clearly, and schedules follow-up visits with the same physician to monitor recovery or coordinate specialist referrals.',
    ]
  ),
  heading(2, '5 Practical Tips to Stay Healthy While Visiting Dubai'),
  orderedList(
    [
      'Prioritize Electrolyte Hydration:',
      'Drink water consistently throughout the day—especially in warm weather—and moderate caffeine or alcohol intake. Consider an in-room IV hydration session if you experience severe dehydration or travel exhaustion.',
    ],
    [
      'Maintain Travel Hygiene:',
      'Wash your hands frequently, use hand sanitizer in public spaces, and avoid touching your face to reduce exposure to seasonal colds and flu.',
    ],
    [
      'Protect Against Peak Sun Exposure:',
      'Wear broad-spectrum sunscreen daily (even on overcast days), use a hat and sunglasses, and limit direct outdoor sun between 10:00 AM and 4:00 PM.',
    ],
    [
      'Pace Your Schedule & Prioritize Sleep:',
      'Give your body time to adjust to time-zone shifts and busy itineraries so your immune system stays strong.',
    ],
    [
      'Carry Medications Properly & Act Early:',
      'Keep personal prescriptions in a cool, dry place in their original packaging, and call an on-call doctor at the first sign of unusual symptoms rather than waiting for them to worsen.',
    ]
  ),
];

export const HOTEL_DOCTOR_IV_LAB_TESTS_DUBAI_FAQS = [
  {
    question: 'Does SIMS Home Healthcare cover all hotels and areas in Dubai?',
    answer:
      'Yes. SIMS Home Healthcare serves the entire Emirate of Dubai—including Downtown Dubai, Business Bay, Dubai Marina, JBR, Palm Jumeirah, DIFC, Sheikh Zayed Road, Al Barsha, Deira, Bur Dubai, DXB Airport hotels, Dubai Hills, and Dubai South—24/7.',
  },
  {
    question: 'How fast can a doctor reach my hotel in Dubai?',
    answer:
      `An on-call doctor typically arrives at your Dubai hotel within ${FACTS.doctorArrival} of booking, depending on your neighborhood and current traffic conditions.`,
  },
  {
    question: 'Can I get IV drip therapy and lab tests inside my hotel room?',
    answer:
      'Yes. SIMS Home Healthcare provides bedside IV hydration and vitamin drips as well as in-room blood and diagnostic sample collection, eliminating the need to visit an outpatient clinic or lab.',
  },
  {
    question: 'Can an on-call hotel doctor write prescriptions and arrange medicine delivery?',
    answer:
      'Yes. Physicians issue valid UAE prescriptions during your consultation and can help coordinate delivery from a nearby pharmacy directly to your hotel room or concierge desk.',
  },
  {
    question: 'Are the doctors visiting Dubai hotels licensed and qualified?',
    answer:
      'Yes. SIMS Home Healthcare dispatches qualified, Dubai Health Authority (DHA)-licensed physicians and nurses experienced in urgent and primary travel care.',
  },
];
