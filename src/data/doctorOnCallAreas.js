import businessBayImage from '../assets/Businessbay.jpg';
import { FACTS, aed } from '../seo/facts.js';

const u = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=75`;

export const AREA_PHONE_DISPLAY = '+971 52 523 1028';
export const AREA_PHONE_TEL = '+971525231028';
export const AREA_WHATSAPP = 'https://wa.me/971525231028';

export const areaPath = (slug) => `/doctor-on-call-${slug}`;

const STEPS = (area) => [
  {
    title: 'Request a Visit',
    text: `Contact us via phone call or WhatsApp at ${AREA_PHONE_DISPLAY}. Our triage team confirms your location in ${area} and assigns the nearest mobile physician.`,
  },
  {
    title: 'On-Site Consultation & Treatment',
    text: 'The DHA-licensed doctor arrives at your location within 30–45 minutes fully equipped to conduct physical examinations, point-of-care testing, and administer medications or IV drips.',
  },
  {
    title: 'Prescription & Follow-Up',
    text: 'Receive your official DHA electronic prescription directly on your mobile device. We provide clear care instructions and offer follow-up support as needed.',
  },
];

export const TREATS = [
  'Acute respiratory infections, cold, flu, fever, and sore throat',
  'Gastroenteritis, food poisoning, nausea, vomiting, and dehydration',
  'Migraines, tension headaches, and acute pain management',
  'Minor allergic reactions, skin rashes, and hives',
  'Minor injuries, sprains, superficial cuts, and localized burn care',
  'Chronic disease symptom management and urgent medication refills',
];

// group.icon: 'building' | 'hotel' | 'villa' | 'map'
const AREAS = [
  {
    slug: 'business-bay',
    name: 'Business Bay',
    tagline: 'Towers, canals & hotel suites',
    image: businessBayImage,
    metaTitle: 'Doctor on Call Business Bay | 24/7 Home & Hotel Visit Doctors',
    metaDescription:
      'Request a DHA-licensed doctor to your Business Bay apartment or hotel in 30–45 minutes. Professional, 24/7 medical care at home with full prescription service.',
    heading: '24/7 Doctor on Call Service in Business Bay, Dubai',
    intro:
      'Need a doctor in Business Bay? SIMS Home Healthcare dispatches DHA-licensed physicians directly to your home, apartment, or hotel room within 30 to 45 minutes. We deliver professional diagnostic evaluations, immediate symptom relief, intravenous therapies, and official DHA digital prescriptions right to your bedside—24 hours a day, 7 days a week.',
    dispatch:
      'Our mobile medical teams are strategically positioned near Al Asayel Street and Executive Towers to ensure rapid arrival times across all high-density residential and hospitality developments in Business Bay.',
    groups: [
      {
        title: 'Residential & Commercial Towers',
        icon: 'building',
        items: ['Executive Towers (A–M)', 'Executive Bay', 'Vision Tower', 'The Opus by Omniyat', 'Damac Towers by Paramount Hotels & Resorts', 'Bay Square', 'Merano Tower', 'Bellevue Towers', 'Capital Bay', 'Marquise Square'],
      },
      {
        title: 'Hotels & Serviced Residences',
        icon: 'hotel',
        items: ['JW Marriott Marquis Dubai', 'SLS Dubai Hotel & Residences', 'Radisson Blu Hotel Dubai Waterfront', 'The St. Regis Downtown Dubai', 'Taj Dubai', 'Anantara Downtown Dubai', 'Pullman Dubai Downtown'],
      },
    ],
    accessTip:
      'For high-rise residential towers along Marasi Drive and Happiness Street, our drivers utilize dedicated visitor parking bays or service basements. Please notify your building security or concierge desk that a licensed medical practitioner is visiting your apartment to ensure swift elevator access.',
    faqs: [
      { question: 'How fast can a doctor arrive at my apartment in Executive Towers or Bay Square?', answer: 'Our mobile doctors typically arrive within 30 to 45 minutes anywhere in Business Bay. We utilize key transit corridors like Al Khail Road and Financial Centre Road to bypass central traffic bottlenecks.' },
      { question: 'Can a doctor visit my room at hotel properties like JW Marriott Marquis or Taj Dubai?', answer: 'Yes. We frequently treat guests staying at hotels and serviced apartments throughout Business Bay. Inform your hotel reception or concierge, and our doctor will come directly to your suite.' },
      { question: 'Will I receive an official prescription that works at local Dubai pharmacies?', answer: 'Yes. All our visiting doctors are fully DHA-licensed and issue official electronic prescriptions (e-Rx) compatible with all registered pharmacies across Dubai for immediate fulfillment.' },
    ],
  },
  {
    slug: 'downtown-dubai',
    name: 'Downtown Dubai',
    tagline: 'Burj Khalifa district',
    image: u('photo-1512453979798-5ea266f8880c'),
    metaTitle: 'Doctor on Call Downtown Dubai | 24/7 Home & Hotel Visits',
    metaDescription:
      'Get a DHA-licensed doctor to your Downtown Dubai home, residence, or hotel in 30–45 minutes. Rapid bedside medical consultation, IV therapy, and prescriptions.',
    heading: '24/7 Doctor on Call Service in Downtown Dubai',
    intro:
      'Requiring prompt medical care in Downtown Dubai? SIMS Home Healthcare delivers 24/7 doctor-on-call services directly to your luxury apartment, residence, or hotel room. Our DHA-certified medical practitioners arrive within 30 to 45 minutes, fully equipped to diagnose, treat, prescribe, and administer bedside therapies without you having to navigate city traffic.',
    dispatch:
      'Our medical units maintain continuous operational readiness around Sheikh Mohammed bin Rashid Boulevard and Financial Centre Road for instant response across Downtown Dubai.',
    groups: [
      {
        title: 'Residential & High-Rise Buildings',
        icon: 'building',
        items: ['Burj Crown', 'The Address Residence Dubai Mall', 'Standpoint Towers', 'South Ridge Towers', '29 Boulevard', 'Claren Towers', 'BLVD Heights', 'Opera Grand', 'Forte Towers', 'Fountain Views'],
      },
      {
        title: 'Hotels & Luxury Resorts',
        icon: 'hotel',
        items: ['Armani Hotel Dubai', 'Address Downtown', 'Address Sky View', 'Palace Downtown', 'Vida Downtown', 'The Dubai Edition', 'Rove Downtown'],
      },
    ],
    accessTip:
      'For residences along Sheikh Mohammed bin Rashid Boulevard or properties surrounding the Dubai Mall perimeter, please notify reception or valet services of an incoming medical practitioner. Our teams utilize dedicated drop-off bays to gain immediate access to residential elevators.',
    faqs: [
      { question: 'How fast can a doctor reach my apartment on Sheikh Mohammed bin Rashid Boulevard?', answer: 'Our mobile teams are dispatched immediately and reach any residence along Boulevard or near Dubai Mall within 30 to 45 minutes, navigating Boulevard security protocols smoothly.' },
      { question: 'Can tourists staying at hotels like Armani Hotel or Address Sky View call a doctor?', answer: 'Absolutely. We regularly provide hotel room visits for international tourists and business travelers. We coordinate directly with hotel management to reach your room without delay.' },
      { question: 'Can the visiting doctor administer IV drips for dehydration or severe migraines?', answer: 'Yes. Our doctors carry full clinical kits including intravenous hydration fluids, vitamins, anti-emetics, and pain relief medications for immediate bedside administration when indicated.' },
    ],
  },
  {
    slug: 'dubai-marina',
    name: 'Dubai Marina',
    tagline: 'Waterfront high-rises',
    image: u('photo-1722502831583-b4e93ecc6027'),
    metaTitle: 'Doctor on Call Dubai Marina | 24/7 Home & Hotel Visit Doctors',
    metaDescription:
      'Urgent 24/7 doctor on call in Dubai Marina. DHA-certified doctors arrive at your apartment or hotel within 30–45 minutes for expert care & prescriptions.',
    heading: '24/7 Doctor on Call Service in Dubai Marina',
    intro:
      'In need of urgent medical attention in Dubai Marina? SIMS Home Healthcare provides round-the-clock doctor home visits throughout the Marina waterfront area. Our DHA-licensed physicians arrive at your high-rise residence, villa, or hotel within 30 to 45 minutes to deliver comprehensive medical evaluations, treatment, and official digital prescriptions in total comfort.',
    dispatch:
      'Our dispatch network covers the entire Marina loop, utilizing direct access routes from Sheikh Zayed Road (Exit 32) and Al Marsa Street to beat local traffic congestion.',
    groups: [
      {
        title: 'High-Rise Residential Towers',
        icon: 'building',
        items: ['Marina Gate', 'Park Island', 'Princess Tower', 'Cayan Tower', 'Elite Residence', 'Torch Tower', 'Marina Pinnacle', 'Silverene Towers', 'Damac Heights', 'Marina Promenades'],
      },
      {
        title: 'Hotels & Beach Resorts',
        icon: 'hotel',
        items: ['Grosvenor House', 'Address Dubai Marina', 'InterContinental Dubai Marina', 'Crowne Plaza Dubai Marina', 'Millennium Place Marina', 'Radisson Blu Residence'],
      },
    ],
    accessTip:
      'Heavy traffic can occur along Al Marsa Street and Marina Promenade. Our drivers are trained on optimized access routes and visitor parking access for major towers. Pre-registering our physician with your front desk building security ensures rapid elevator clearance.',
    faqs: [
      { question: 'How long does it take for a doctor to reach Marina Gate or Cayan Tower?', answer: 'Our mobile doctor will reach your apartment in Marina Gate, Cayan Tower, or adjacent buildings within 30 to 45 minutes of booking confirmation.' },
      { question: 'Are your doctors licensed to treat children and elderly family members?', answer: 'Yes. Our DHA-licensed physicians are highly experienced in family medicine, treating pediatric, adult, and geriatric patients safely at home.' },
      { question: 'How do I receive my prescription after the home doctor consultation?', answer: 'Our doctor generates an official DHA e-prescription (e-Rx) on-site, sent straight to your phone, allowing immediate pickup or delivery from any pharmacy in Dubai.' },
    ],
  },
  {
    slug: 'damac-hills',
    name: 'DAMAC Hills',
    tagline: 'Golf-side villas & townhouses',
    image: u('photo-1600596542815-ffad4c1539a9'),
    metaTitle: 'Doctor on Call DAMAC Hills | 24/7 Home Visit Doctors',
    metaDescription:
      'Prompt 24/7 doctor home visits in DAMAC Hills. Licensed DHA doctors arrive at your villa or apartment in 30–45 mins. On-site diagnosis, IVs, & prescriptions.',
    heading: '24/7 Doctor on Call Service in DAMAC Hills, Dubai',
    intro:
      'Seeking a licensed home visit doctor in DAMAC Hills? SIMS Home Healthcare delivers 24/7 primary healthcare services directly to your villa, townhouse, or apartment. Our DHA-licensed doctors arrive within 30 to 45 minutes equipped to handle acute illnesses, administer diagnostic tests, provide IV therapy, and issue official DHA digital prescriptions without you leaving home.',
    dispatch:
      'Our mobile medical vehicles reach DAMAC Hills quickly via Hessa Street (D61) and Sheikh Zayed bin Hamdan Al Nahyan Street (D54), serving DAMAC Hills 1 and surrounding enclaves.',
    groups: [
      {
        title: 'Villa Clusters & Communities',
        icon: 'villa',
        items: ['Rockwood', 'Richmond', 'Topanga', 'Pelham', 'Rochester', 'Trinity', 'Silver Springs', 'Queens Meadows', 'Whitefield', 'Jasmine', 'Golf Veduta'],
      },
      {
        title: 'Apartment Developments',
        icon: 'building',
        items: ['Golf Panorama', 'Golf Horizon', 'Golf Promenade', 'Carson Towers', 'Bellavista'],
      },
    ],
    accessTip:
      'For gated villa clusters in DAMAC Hills, please share your precise villa number and inform community security at the main gate of an incoming medical doctor to ensure seamless, immediate entry.',
    faqs: [
      { question: 'How fast can a doctor arrive at villas in Rockwood or Silver Springs?', answer: 'Our doctors arrive at any villa within DAMAC Hills in 30 to 45 minutes. Quick access via D54 and Hessa Street allows us to avoid major traffic delays.' },
      { question: 'Do your doctors carry diagnostic equipment for home consultations?', answer: 'Yes. Our physicians travel with complete diagnostic kits including blood pressure monitors, pulse oximeters, blood glucose meters, otoscopes, and point-of-care swab tests.' },
      { question: 'Can I book a doctor visit late at night or during public holidays?', answer: 'Yes. SIMS Home Healthcare operates 365 days a year, 24 hours a day, including all national and public holidays.' },
    ],
  },
  {
    slug: 'arabian-ranches',
    name: 'Arabian Ranches',
    tagline: 'Family villa communities',
    image: u('photo-1613490493576-7fde63acd811'),
    metaTitle: 'Doctor on Call Arabian Ranches | 24/7 Home Visit Doctor',
    metaDescription:
      '24/7 DHA doctor home visits in Arabian Ranches 1, 2, & 3. Rapid 30–45 min arrival for villa medical care, fever treatment, IV drips, & prescriptions.',
    heading: '24/7 Doctor on Call Service in Arabian Ranches, Dubai',
    intro:
      'Looking for reliable, professional medical care at home in Arabian Ranches? SIMS Home Healthcare provides round-the-clock doctor home visits across Arabian Ranches 1, 2, and 3. Our DHA-licensed physicians arrive at your villa within 30 to 45 minutes, delivering expert medical care, diagnostic testing, IV fluids, and official e-prescriptions in complete privacy.',
    dispatch:
      'We maintain quick access via Sheikh Mohammed Bin Zayed Road (E311) and Al Qudra Road (D63) to serve all villa communities seamlessly.',
    groups: [
      {
        title: 'Arabian Ranches 1',
        icon: 'villa',
        items: ['Saheel', 'Mirador', 'Al Reem', 'Palmera', 'Gazella', 'Al Mahra', 'Terra Nova', 'Hattan', 'Savannah', 'Alvorada'],
      },
      {
        title: 'Arabian Ranches 2',
        icon: 'villa',
        items: ['Rosa', 'Rasha', 'Yasmin', 'Samara', 'Lila', 'Palma', 'Azalea', 'Camelia'],
      },
      {
        title: 'Arabian Ranches 3',
        icon: 'villa',
        items: ['Sun', 'Joy', 'Spring', 'Ruba', 'Bliss'],
      },
    ],
    accessTip:
      'Arabian Ranches features secure gated entrances. Providing your exact villa street address and notifying community security staff prior to arrival helps our medical team reach your residence without delay.',
    faqs: [
      { question: 'Do you serve all phases of Arabian Ranches (1, 2, and 3)?', answer: 'Yes. Our mobile medical units cover all sub-communities across Arabian Ranches 1, Arabian Ranches 2, and Arabian Ranches 3.' },
      { question: 'How quickly can a doctor treat a child with a sudden fever in Saheel or Palmera?', answer: 'Our doctor will arrive within 30 to 45 minutes. Pediatric fever evaluations and management are standard parts of our home visit services.' },
      { question: 'Can the visiting physician issue medical sick notes for work or school?', answer: 'Yes. Our DHA-licensed doctors can provide official DHA medical certificates and sick leaves when medically indicated.' },
    ],
  },
  {
    slug: 'nad-al-sheba',
    name: 'Nad Al Sheba',
    tagline: 'Private villas near Meydan',
    image: u('photo-1512917774080-9991f1c4c750'),
    metaTitle: 'Doctor on Call Nad Al Sheba | 24/7 Home & Villa Visits',
    metaDescription:
      'Need a doctor in Nad Al Sheba? SIMS Home Healthcare provides 24/7 DHA-licensed doctor home visits within 30–45 mins across Nad Al Sheba 1, 2, 3, & 4.',
    heading: '24/7 Doctor on Call Service in Nad Al Sheba, Dubai',
    intro:
      'Require urgent medical care in Nad Al Sheba? SIMS Home Healthcare delivers 24/7 licensed doctor visits directly to your private villa or residence. Our experienced DHA doctors reach your doorstep within 30 to 45 minutes, providing comprehensive physical exams, treatment of acute symptoms, IV therapy, and digital prescriptions in the comfort of your home.',
    dispatch:
      'Our response units access Nad Al Sheba efficiently via Meydan Road (D69), Al Ain Road (E66), and Ras Al Khor Road (E44).',
    groups: [
      {
        title: 'Coverage Areas',
        icon: 'map',
        items: ['Nad Al Sheba 1', 'Nad Al Sheba 2', 'Nad Al Sheba 3', 'Nad Al Sheba 4', 'Meydan Heights', 'Sobha Hartland (adjacent)'],
      },
      {
        title: 'Key Landmarks & Developments',
        icon: 'villa',
        items: ['Nad Al Sheba Villas', 'Meydan Racecourse Villas', 'Millennium Estates', 'Grand Views'],
      },
    ],
    accessTip:
      'Private villa compounds in Nad Al Sheba often feature expansive street layouts and private driveways. Please share your exact villa number or dropped pin on WhatsApp to ensure our medical vehicle parks directly at your entrance.',
    comparison: [
      { feature: 'Response Time', sims: 'Doctor arrives at your door in 30–45 mins', er: 'Long travel times and lobby waiting rooms' },
      { feature: 'Comfort & Convenience', sims: 'Complete consultation inside your home or hotel room', er: 'Exposure to public waiting areas and airborne illness' },
      { feature: 'Prescriptions & Meds', sims: 'DHA e-prescriptions issued instantly on-site', er: 'Require queues at hospital outpatient pharmacies' },
      { feature: 'Availability', sims: '24/7 operational coverage including holidays', er: 'Varying clinic hours; severe ER overcrowding' },
      { feature: 'Personalized Care', sims: 'Unhurried, dedicated 1-on-1 bedside consultation', er: 'Rapid consultations due to high patient turnover' },
    ],
    faqs: [
      { question: 'How fast can a physician arrive at my villa in Nad Al Sheba 3 or Meydan Heights?', answer: 'We reach all sections of Nad Al Sheba 1 through 4 within 30 to 45 minutes using key arterial routes such as Al Ain Road and Meydan Road.' },
      { question: 'Can your doctor administer treatments for acute stomach flu or food poisoning?', answer: 'Yes. Our mobile kit includes medications to control nausea, anti-spasmodic treatment, rehydration solutions, and IV drips for rapid relief.' },
      { question: 'Is the home visit doctor service available late at night in Nad Al Sheba?', answer: 'Yes. We operate around the clock, 24/7, providing nighttime doctor visits to all residential areas in Nad Al Sheba.' },
    ],
  },
  {
    slug: 'jvc',
    name: 'Jumeirah Village Circle (JVC)',
    shortName: 'JVC',
    tagline: 'Apartments & townhouses',
    image: u('photo-1460317442991-0ec209397118'),
    metaTitle: 'Doctor on Call JVC | 24/7 Home Visit Doctors in Jumeirah Village Circle',
    metaDescription:
      'Get a DHA-licensed doctor to your JVC apartment or townhouse in 30–45 minutes. Professional, 24/7 home medical consultations, IV drips, & prescriptions.',
    heading: '24/7 Doctor on Call Service in Jumeirah Village Circle (JVC)',
    intro:
      'In need of a doctor in Jumeirah Village Circle (JVC)? SIMS Home Healthcare provides fast, professional 24/7 home doctor visit services throughout all districts of JVC. Our DHA-licensed doctors arrive directly at your apartment or townhouse within 30 to 45 minutes, delivering high-quality healthcare, treatment, and official digital prescriptions without the stress of traveling to a clinic.',
    dispatch:
      "Our medical units maintain constant presence around Al Khail Road (E44) and Sheikh Mohammed Bin Zayed Road (E311) entrances to navigate JVC's circular layout rapidly.",
    groups: [
      {
        title: 'Districts & Sub-Communities Covered',
        icon: 'map',
        items: ['District 10', 'District 11', 'District 12', 'District 13', 'District 14', 'District 15', 'District 16', 'District 17', 'District 18', 'District 19'],
      },
      {
        title: 'Key Residential Developments',
        icon: 'building',
        items: ['Bloom Towers', 'Bloom Heights', 'Diamond Views', 'Signature Livings', 'Belgravia Heights', 'Hanover Square', 'Hameni Tower', 'Binghatti Heights', 'Seasons Community'],
      },
    ],
    accessTip:
      "JVC's internal street layout can sometimes confuse navigation systems. Please share your specific street or building name along with a WhatsApp live location pin. For apartment buildings, notifying lobby security expedites elevator access.",
    faqs: [
      { question: 'How fast can a doctor arrive at my apartment in JVC District 12 or 14?', answer: 'Our medical team arrives at any building or townhouse within JVC in 30 to 45 minutes from the time your booking is confirmed.' },
      { question: 'Can the doctor perform lab blood tests during the home visit?', answer: 'Yes. Our doctor can collect blood or urine samples during the home visit. Samples are dispatched directly to accredited labs with electronic results sent to you.' },
      { question: "What happens if I require medication immediately after the doctor's visit?", answer: 'The doctor issues a DHA e-prescription instantly, which can be filled at any local JVC pharmacy or fulfilled via 24/7 pharmacy delivery services directly to your home.' },
    ],
  },
  {
    slug: 'jvt',
    name: 'Jumeirah Village Triangle (JVT)',
    shortName: 'JVT',
    tagline: 'Quiet villa districts',
    image: u('photo-1600585154526-990dced4db0d'),
    metaTitle: 'Doctor on Call JVT | 24/7 Villa & Apartment Home Doctors',
    metaDescription:
      'Fast 24/7 doctor on call in Jumeirah Village Triangle (JVT). DHA-certified physicians arrive at your villa or apartment in 30–45 mins with prescriptions.',
    heading: '24/7 Doctor on Call Service in Jumeirah Village Triangle (JVT)',
    intro:
      'Need urgent medical assistance in Jumeirah Village Triangle (JVT)? SIMS Home Healthcare dispatches DHA-licensed physicians straight to your villa, townhouse, or apartment within 30 to 45 minutes. Experience private, high-quality healthcare at your bedside, complete with physical diagnostics, symptom treatment, IV therapy, and digital DHA prescriptions 24 hours a day.',
    dispatch:
      'Our mobile doctors arrive promptly via Sheikh Mohammed Bin Zayed Road (E311) and Al Khail Road (E44), giving us quick access to all 9 districts of JVT.',
    groups: [
      {
        title: 'Districts & Villa Neighborhoods',
        icon: 'map',
        items: ['District 1', 'District 2', 'District 3', 'District 4', 'District 5', 'District 6', 'District 7', 'District 8', 'District 9'],
      },
      {
        title: 'Apartment Developments',
        icon: 'building',
        items: ['Al Manara Tower', 'Imperial Residence', 'Prime Residence', 'Plazzo Residence', 'Mediterranean Villas & Townhouses'],
      },
    ],
    accessTip:
      'JVT is a quiet residential community with controlled entry points. Informing gate security of your home doctor appointment ensures swift access through security barriers directly to your villa or apartment street.',
    faqs: [
      { question: 'How long will it take for a doctor to reach my villa in District 2 or 5 of JVT?', answer: 'Our doctor will arrive at your home within 30 to 45 minutes of booking confirmation.' },
      { question: 'Can the visiting doctor treat pediatric conditions like ear infections or seasonal allergies?', answer: 'Yes. Our physicians are skilled in pediatric primary care and carry specialized equipment to diagnose and treat common pediatric conditions safely at home.' },
      { question: 'Do I need to supply any medical tools or equipment for the home visit?', answer: 'No. Our doctor brings a comprehensive medical bag with diagnostic devices, testing kits, protective equipment, and emergency medications.' },
    ],
  },
  // Area pages batch 1 (Task 23). Arrival time, price and licence come from src/seo/facts.js; the
  // place names are public landmarks. No photo of these areas is on file yet, so they use a
  // general Dubai skyline image with an alt text that says so.
  {
    slug: 'al-barsha',
    name: 'Al Barsha',
    tagline: 'Home of our Dubai office',
    image: u('photo-1512453979798-5ea266f8880c'),
    imageAlt: 'Dubai skyline',
    metaTitle: 'Doctor on Call Al Barsha | 24/7 Home & Hotel Visit Doctors',
    metaDescription:
      `24/7 doctor on call in Al Barsha, Dubai. A DHA-licensed doctor visits your home or hotel in ${FACTS.doctorArrival}. Home visits from ${aed(FACTS.prices.doctorVisitFrom)}.`,
    heading: '24/7 Doctor on Call Service in Al Barsha, Dubai',
    intro:
      `Need a doctor in Al Barsha? SIMS Home Healthcare is based in Al Barsha First, on Sheikh Zayed Road, and sends DHA-licensed doctors to homes, villas, hotels and offices across Al Barsha 1, 2 and 3, Al Barsha South and Barsha Heights. A doctor usually arrives within ${FACTS.doctorArrival} of booking, 24 hours a day, and home visits start from ${aed(FACTS.prices.doctorVisitFrom)}.`,
    dispatch:
      'Our office is at AB Center, 207 Sheikh Zayed Road, Al Barsha First. Doctors reach the area from Sheikh Zayed Road, Umm Suqeim Street, Hessa Street and Al Khail Road, which together frame the Al Barsha neighbourhoods.',
    groups: [
      {
        title: 'Neighbourhoods',
        icon: 'map',
        items: ['Al Barsha 1', 'Al Barsha 2', 'Al Barsha 3', 'Al Barsha South', 'Barsha Heights (Tecom)'],
      },
      {
        title: 'Hotels near Mall of the Emirates',
        icon: 'hotel',
        items: ['Kempinski Hotel Mall of the Emirates', 'Sheraton Mall of the Emirates Hotel', 'Novotel Dubai Al Barsha', 'Media Rotana (Barsha Heights)'],
      },
      {
        title: 'Villas & homes',
        icon: 'villa',
        items: ['Al Barsha villa communities', 'Apartment buildings around Mall of the Emirates', 'Barsha Heights towers'],
      },
    ],
    accessTip:
      'Many Al Barsha villas share similar street numbers, so please send your location pin on WhatsApp with your villa or building number. For hotels near Mall of the Emirates, tell the front desk a doctor is coming to your room.',
    faqs: [
      { question: 'How long does a doctor take to reach me in Al Barsha?', answer: `A SIMS doctor usually reaches homes and hotels in Al Barsha within ${FACTS.doctorArrival} of booking.` },
      { question: 'How much does a doctor home visit cost in Al Barsha?', answer: `A doctor home visit in Al Barsha starts from ${aed(FACTS.prices.doctorVisitFrom)}. Call or WhatsApp ${FACTS.phoneDisplay} to confirm the price for your visit.` },
      { question: 'Can I visit the SIMS office in Al Barsha instead of booking a home visit?', answer: `SIMS Home Healthcare provides care at your home, hotel or office. Our office is at ${FACTS.address.line}; please call ${FACTS.phoneDisplay} before coming in.` },
    ],
  },
  {
    slug: 'jbr',
    name: 'Jumeirah Beach Residence (JBR)',
    shortName: 'JBR',
    tagline: 'Beachfront towers & resorts',
    image: u('photo-1512453979798-5ea266f8880c'),
    imageAlt: 'Dubai skyline',
    metaTitle: 'Doctor on Call JBR | 24/7 Beach Hotel & Apartment Doctors',
    metaDescription:
      `24/7 doctor on call in JBR, Dubai. A DHA-licensed doctor visits your apartment or beach hotel in ${FACTS.doctorArrival}. Home visits from ${aed(FACTS.prices.doctorVisitFrom)}.`,
    heading: '24/7 Doctor on Call Service in Jumeirah Beach Residence (JBR)',
    intro:
      `Unwell in JBR? SIMS Home Healthcare sends DHA-licensed doctors to apartments in the six JBR clusters and to the beachfront hotels along The Walk, 24 hours a day. A doctor usually arrives within ${FACTS.doctorArrival} of booking, and home visits start from ${aed(FACTS.prices.doctorVisitFrom)}. It suits residents and holidaymakers with fever, stomach upsets, heat exhaustion or minor injuries.`,
    dispatch:
      'JBR sits between the beach and Dubai Marina. The Walk is pedestrian, so doctors arrive by car along King Salman bin Abdulaziz Al Saud Street and enter towers and hotels from their drop-off and parking levels.',
    groups: [
      {
        title: 'JBR residential clusters',
        icon: 'building',
        items: ['Murjan', 'Sadaf', 'Bahar', 'Rimal', 'Amwaj', 'Shams'],
      },
      {
        title: 'Beachfront hotels',
        icon: 'hotel',
        items: ['JA Ocean View Hotel', 'Hilton Dubai Jumeirah', 'Sofitel Dubai Jumeirah Beach', 'Amwaj Rotana', 'Rixos Premium Dubai JBR', 'The Ritz-Carlton, Dubai'],
      },
    ],
    accessTip:
      'Tell us your cluster and tower name (for example Bahar 4) and your apartment number. In hotels, let reception know a doctor is visiting so they can direct the doctor to your room.',
    faqs: [
      { question: 'How fast can a doctor reach my apartment or hotel in JBR?', answer: `A SIMS doctor usually reaches apartments and hotels in JBR within ${FACTS.doctorArrival} of booking.` },
      { question: 'Can a doctor treat sunburn or heat exhaustion after a day on the beach?', answer: 'Yes, a visiting doctor can assess and treat mild heat exhaustion, dehydration and sunburn. Signs of heatstroke, such as confusion, fainting or a very high temperature, are an emergency: call 998.' },
      { question: 'How much does a doctor visit in JBR cost?', answer: `A doctor home or hotel visit in JBR starts from ${aed(FACTS.prices.doctorVisitFrom)}. Call or WhatsApp ${FACTS.phoneDisplay} to confirm the price for your visit.` },
    ],
  },
  {
    slug: 'palm-jumeirah',
    name: 'Palm Jumeirah',
    tagline: 'Villas, apartments & resorts',
    image: u('photo-1512453979798-5ea266f8880c'),
    imageAlt: 'Dubai skyline',
    metaTitle: 'Doctor on Call Palm Jumeirah | 24/7 Villa & Resort Doctors',
    metaDescription:
      `24/7 doctor on call on Palm Jumeirah. A DHA-licensed doctor visits your villa, apartment or resort in ${FACTS.doctorArrival}. Home visits from ${aed(FACTS.prices.doctorVisitFrom)}.`,
    heading: '24/7 Doctor on Call Service on Palm Jumeirah, Dubai',
    intro:
      `Need a doctor on Palm Jumeirah? SIMS Home Healthcare sends DHA-licensed doctors to Frond villas, Trunk apartments and Crescent resorts, 24 hours a day. A doctor usually arrives within ${FACTS.doctorArrival} of booking, and home visits start from ${aed(FACTS.prices.doctorVisitFrom)}. The doctor examines you in private, treats common illnesses and minor injuries, and issues a prescription when needed.`,
    dispatch:
      'The Palm has one road onto the Trunk from Sheikh Zayed Road, and the Crescent is reached through the undersea tunnel. Frond villas sit behind security gates, so travel time depends on where on the island you are.',
    groups: [
      {
        title: 'The Trunk',
        icon: 'building',
        items: ['Shoreline Apartments', 'Golden Mile', 'Tiara Residences', 'Oceana Residences'],
      },
      {
        title: 'The Fronds',
        icon: 'villa',
        items: ['Frond villas A to P', 'Garden Homes', 'Signature Villas'],
      },
      {
        title: 'Crescent resorts',
        icon: 'hotel',
        items: ['Atlantis The Palm', 'One&Only The Palm', 'Jumeirah Zabeel Saray', 'Anantara The Palm Dubai Resort', 'Rixos The Palm Dubai', 'Sofitel Dubai The Palm'],
      },
    ],
    accessTip:
      'For Frond villas, register the doctor with the Frond gate security, or give us the villa number so security can call you. For Crescent resorts, tell the concierge a doctor is coming to your room.',
    faqs: [
      { question: 'How long does a doctor take to reach a villa on Palm Jumeirah?', answer: `A SIMS doctor usually reaches Palm Jumeirah within ${FACTS.doctorArrival} of booking. Registering the doctor with your Frond gate security avoids delays at the gate.` },
      { question: 'Can a doctor visit my room at a resort on the Crescent?', answer: 'Yes. SIMS doctors visit hotel and resort guests on Palm Jumeirah. Let the resort concierge know a doctor is coming so they can bring the doctor to your room.' },
      { question: 'How much does a doctor visit on Palm Jumeirah cost?', answer: `A doctor visit on Palm Jumeirah starts from ${aed(FACTS.prices.doctorVisitFrom)}. Call or WhatsApp ${FACTS.phoneDisplay} to confirm the price for your visit.` },
    ],
  },
  {
    slug: 'jlt',
    name: 'Jumeirah Lakes Towers (JLT)',
    shortName: 'JLT',
    tagline: 'Lakeside towers & offices',
    image: u('photo-1512453979798-5ea266f8880c'),
    imageAlt: 'Dubai skyline',
    metaTitle: 'Doctor on Call JLT | 24/7 Apartment, Hotel & Office Doctors',
    metaDescription:
      `24/7 doctor on call in Jumeirah Lakes Towers (JLT). A DHA-licensed doctor visits your apartment, hotel or office in ${FACTS.doctorArrival}. From ${aed(FACTS.prices.doctorVisitFrom)}.`,
    heading: '24/7 Doctor on Call Service in Jumeirah Lakes Towers (JLT)',
    intro:
      `Need a doctor in JLT? SIMS Home Healthcare sends DHA-licensed doctors to apartments, hotels and offices in every JLT cluster, from Cluster A to Cluster Z, 24 hours a day. A doctor usually arrives within ${FACTS.doctorArrival} of booking, and home visits start from ${aed(FACTS.prices.doctorVisitFrom)}. Office workers can see a doctor at their desk or meeting room instead of leaving work.`,
    dispatch:
      'JLT lies beside Sheikh Zayed Road, opposite Dubai Marina, with its towers grouped in lettered clusters around artificial lakes. Doctors arrive from Sheikh Zayed Road and use each tower’s visitor parking.',
    groups: [
      {
        title: 'Clusters',
        icon: 'map',
        items: ['Clusters A to Z', 'Almas Tower (Cluster I)', 'Lake Shore Tower', 'Mazaya Business Avenue', 'Jumeirah Bay Towers'],
      },
      {
        title: 'Hotels',
        icon: 'hotel',
        items: ['Mövenpick Hotel Jumeirah Lakes Towers', 'Bonnington Jumeirah Lakes Towers', 'Pullman Dubai Jumeirah Lakes Towers'],
      },
    ],
    accessTip:
      'JLT towers look alike, so please send your cluster letter, tower name and apartment or office number, plus a location pin on WhatsApp. Let building security know a doctor is visiting.',
    faqs: [
      { question: 'How fast can a doctor reach my apartment or office in JLT?', answer: `A SIMS doctor usually reaches apartments, hotels and offices in JLT within ${FACTS.doctorArrival} of booking.` },
      { question: 'Can a doctor see me at my office in JLT?', answer: 'Yes. SIMS doctors visit offices as well as homes and hotels. Tell us your cluster, tower and office number, and let reception know a doctor is coming.' },
      { question: 'How much does a doctor visit in JLT cost?', answer: `A doctor visit in JLT starts from ${aed(FACTS.prices.doctorVisitFrom)}. Call or WhatsApp ${FACTS.phoneDisplay} to confirm the price for your visit.` },
    ],
  },
];

export const doctorOnCallAreas = AREAS.map((a) => ({ ...a, steps: STEPS(a.shortName || a.name) }));

export const getAreaBySlug = (slug) => doctorOnCallAreas.find((a) => a.slug === slug);
