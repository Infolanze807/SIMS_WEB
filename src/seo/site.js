export const SITE_URL = 'https://www.simshomehealthcare.ae';
export const SITE_NAME = 'SIMS Home Healthcare';
export const DHA_LICENSE_NO = '6394609';
export const HOME_TITLE = 'SIMS Home Healthcare Dubai: 24/7 Doctor at Home and On Call';
export const HOME_DESCRIPTION =
  'DHA-licensed doctors, nurses and physiotherapists visit your home or hotel in Dubai 24/7. Doctor visits, IV therapy, lab tests, physio and nursing.';
export const SERVICES_HUB_TITLE = 'Home Healthcare Services in Dubai - Doctor, Lab, IV, Physio';
export const SERVICES_HUB_DESCRIPTION =
  'Home healthcare in Dubai from SIMS: doctor visits, IV therapy, lab tests, physiotherapy, nursing and vaccinations. DHA-licensed. Call or WhatsApp to book.';
export const BLOG_TITLE = 'Home Healthcare Blog Dubai | Doctor on Call Guides | SIMS';
export const BLOG_DESCRIPTION =
  'Read SIMS Home Healthcare guides on Doctor on Call visits, IV therapy, lab tests, and private screening at home in Dubai.';
export const BLOG_H1 = 'Home Healthcare Blog – Dubai';
export const ROBOTS_META = 'index, follow, max-snippet:-1, max-image-preview:large';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/hero-doctor.webp`;

export const ORG_ID = `${SITE_URL}/#organization`;
export const BUSINESS_ID = `${SITE_URL}/#localbusiness`;
export const LEGAL_NAME = 'Sims Home Health Care Center L.L.C';
export const GBP_NAME = 'Sims Home Healthcare | 24/7 Doctor on call Dubai';
export const BUSINESS_PHONE_DISPLAY = '+971 52 523 1028';
export const BUSINESS_PHONE_TEL = '+971525231028';
export const BUSINESS_ADDRESS_LINE =
  'AB Center - 207 Sheikh Zayed Rd - Al Barsha First - Al Barsha - Dubai';
export const GOOGLE_BUSINESS_PROFILE_URL =
  'https://www.google.com/maps?cid=17407437960497757157&hl=en';

const SAME_AS = [
  GOOGLE_BUSINESS_PROFILE_URL,
  'https://www.facebook.com/SIMSHomeHealthcare',
  'https://www.instagram.com/simshomehealthcare/',
  'https://www.linkedin.com/company/sims-home-healthcare/',
  'https://www.youtube.com/@SIMSHomeHealthcareCenterLLC',
  'https://x.com/SIMSHealthDubai',
];

const ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: 'AB Center - 207 Sheikh Zayed Rd - Al Barsha First',
  addressLocality: 'Al Barsha',
  addressRegion: 'Dubai',
  addressCountry: 'AE',
};

const AREA_SERVED = {
  '@type': 'City',
  name: 'Dubai',
};

const DHA_CREDENTIAL = {
  '@type': 'EducationalOccupationalCredential',
  credentialCategory: 'license',
  name: `DHA License No. ${DHA_LICENSE_NO}`,
  identifier: DHA_LICENSE_NO,
  recognizedBy: {
    '@type': 'GovernmentOrganization',
    name: 'Dubai Health Authority',
    url: 'https://www.dha.gov.ae/',
  },
};

const SERVICE_AREAS = [
  'Downtown Dubai', 'Business Bay', 'DIFC', 'Dubai Marina', 'JBR', 'JLT', 'Palm Jumeirah',
  'Al Barsha', 'Jumeirah', 'Jumeirah Village Circle', 'Dubai Hills Estate', 'Arabian Ranches',
  'Mirdif', 'Deira', 'Bur Dubai', 'Dubai Creek Harbour',
].map((name) => ({
  '@type': 'Place',
  name,
  containedInPlace: { '@type': 'City', name: 'Dubai' },
}));

const OPENING_HOURS = {
  '@type': 'OpeningHoursSpecification',
  dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
  opens: '00:00',
  closes: '23:59',
};

export const absoluteUrl = (path = '/') => {
  if (!path || path === '/') return `${SITE_URL}/`;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
};

export const clipText = (value, max = 160) => {
  const text = String(value || '').replace(/\s+/g, ' ').trim();
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > 80 ? cut.slice(0, lastSpace) : cut).trim()}…`;
};

export const organizationNode = () => ({
  '@type': 'Organization',
  '@id': ORG_ID,
  name: SITE_NAME,
  legalName: LEGAL_NAME,
  alternateName: GBP_NAME,
  url: `${SITE_URL}/`,
  email: 'connect@simshomehealthcare.ae',
  telephone: BUSINESS_PHONE_TEL,
  address: ADDRESS,
  hasCredential: DHA_CREDENTIAL,
  areaServed: AREA_SERVED,
  sameAs: SAME_AS,
});

export const localBusinessNode = () => ({
  '@type': ['LocalBusiness', 'MedicalBusiness'],
  '@id': BUSINESS_ID,
  name: SITE_NAME,
  legalName: LEGAL_NAME,
  alternateName: GBP_NAME,
  url: `${SITE_URL}/`,
  telephone: BUSINESS_PHONE_TEL,
  email: 'connect@simshomehealthcare.ae',
  address: ADDRESS,
  hasCredential: DHA_CREDENTIAL,
  areaServed: AREA_SERVED,
  openingHoursSpecification: OPENING_HOURS,
  parentOrganization: { '@id': ORG_ID },
  sameAs: SAME_AS,
  description: HOME_DESCRIPTION,
});

const FEATURED_SERVICES = [
  { name: 'Doctor at Home', path: '/services/doctor-at-home', serviceType: 'Home doctor visit' },
  { name: 'Doctor at Hotel', path: '/services/doctor-at-hotel', serviceType: 'Hotel doctor visit' },
  { name: 'IV Therapy at Home', path: '/services/iv-therapies', serviceType: 'IV therapy' },
  { name: 'Lab Test at Home', path: '/services/lab-test-at-home', serviceType: 'Home lab test' },
  { name: 'Physiotherapy at Home', path: '/services/physiotherapy-at-home', serviceType: 'Home physiotherapy' },
  { name: 'Nurse at Home', path: '/services/nursing-care-at-home', serviceType: 'Home nursing' },
];

const serviceProvider = () => ({
  '@type': ['LocalBusiness', 'MedicalBusiness'],
  '@id': BUSINESS_ID,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  telephone: '+971525231028',
  email: 'connect@simshomehealthcare.ae',
  address: ADDRESS,
  hasCredential: DHA_CREDENTIAL,
  sameAs: SAME_AS,
});

export const serviceNode = ({ name, description, path, serviceType, idSuffix = 'service', offer }) => ({
  '@type': 'Service',
  '@id': `${absoluteUrl(path)}#${idSuffix}`,
  name,
  serviceType: serviceType || name,
  description,
  url: absoluteUrl(path),
  provider: serviceProvider(),
  brand: { '@id': ORG_ID },
  areaServed: [AREA_SERVED, ...SERVICE_AREAS],
  hoursAvailable: OPENING_HOURS,
  availableChannel: {
    '@type': 'ServiceChannel',
    serviceUrl: absoluteUrl(path),
    servicePhone: {
      '@type': 'ContactPoint',
      telephone: '+971525231028',
      contactType: 'customer service',
      availableLanguage: ['English', 'Arabic', 'Hindi', 'Urdu', 'Tagalog'],
      hoursAvailable: OPENING_HOURS,
    },
    availableLanguage: ['English', 'Arabic', 'Hindi', 'Urdu', 'Tagalog'],
  },
  sameAs: SAME_AS,
  ...(offer
    ? {
        offers: {
          '@type': 'Offer',
          priceCurrency: 'AED',
          price: offer.price,
          availability: 'https://schema.org/InStock',
          url: absoluteUrl(path),
          ...(offer.description ? { description: offer.description } : {}),
        },
      }
    : {}),
});

const faqPageNode = (faqs = []) => {
  const questions = faqs.filter((item) => item?.question && item?.answer);
  if (!questions.length) return null;
  return {
    '@type': 'FAQPage',
    mainEntity: questions.map((item) => ({
      '@type': 'Question',
      name: String(item.question).replace(/^\d+\.\s*/, ''),
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
};

export const homepageJsonLd = (faqs = []) => ({
  '@context': 'https://schema.org',
  '@graph': [
    organizationNode(),
    localBusinessNode(),
    ...FEATURED_SERVICES.map((service) =>
      serviceNode({
        ...service,
        description: `${service.name} by ${SITE_NAME}, available 24/7 across Dubai.`,
      }),
    ),
    faqPageNode(faqs),
  ].filter(Boolean),
});

export const pageJsonLd = ({ path, name, description, type = 'WebPage', faqs = [] }) => ({
  '@context': 'https://schema.org',
  '@graph': [
    organizationNode(),
    localBusinessNode(),
    {
      '@type': type,
      name,
      description,
      url: absoluteUrl(path),
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': BUSINESS_ID },
      publisher: { '@id': ORG_ID },
      ...(type === 'ContactPage' ? { mainEntity: { '@id': ORG_ID } } : {}),
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      publisher: { '@id': ORG_ID },
    },
    faqPageNode(faqs),
  ].filter(Boolean),
});

export const servicePageJsonLd = ({ name, description, path, faqs = [] }) => {
  const graph = [
    organizationNode(),
    localBusinessNode(),
    serviceNode({ name, description, path, serviceType: name }),
  ];

  const questions = faqs.filter((item) => item?.question && item?.answer);
  if (questions.length) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: questions.map((item) => ({
        '@type': 'Question',
        name: item.question.replace(/^\d+\.\s*/, ''),
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
};

export const breadcrumbNode = (items = []) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});


export const stdTestPageJsonLd = ({ path, faqs = [], packages = [] }) => {
  const graph = [
    organizationNode(),
    localBusinessNode(),
    breadcrumbNode([
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'STD Test at Home in Dubai', path },
    ]),
    ...packages.map((pkg) =>
      serviceNode({
        name: pkg.name,
        description: pkg.description,
        path,
        serviceType: 'STD test at home',
        idSuffix: `service-${pkg.id}`,
        offer: pkg.price
          ? { price: pkg.price, description: pkg.priceLabel || `From AED ${pkg.price}` }
          : undefined,
      }),
    ),
  ];

  const faq = faqPageNode(faqs);
  if (faq) graph.push(faq);

  return { '@context': 'https://schema.org', '@graph': graph };
};

const partText = (part) => {
  if (typeof part === 'string') return part;
  if (!part || typeof part !== 'object') return '';
  return part.bold || part.italic || part.link || part.text || '';
};

export const sectionsToPlainText = (sections = []) =>
  sections
    .map((section) => {
      if (!section) return '';
      if (section.type === 'heading') return section.text || '';
      if (section.type === 'paragraph') return (section.parts || []).map(partText).join('');
      if (section.type === 'image') return section.caption || section.alt || '';
      if (section.type === 'table') {
        const header = (section.headers || []).join(' | ');
        const rows = (section.rows || []).map((row) => row.join(' | ')).join('\n');
        return [header, rows].filter(Boolean).join('\n');
      }
      if (section.type === 'list' || section.type === 'ordered-list' || section.type === 'bullets') {
        return (section.items || [])
          .map((item) => {
            if (typeof item === 'string') return item;
            return [item.label, item.text].filter(Boolean).join(' ');
          })
          .join('\n');
      }
      return '';
    })
    .map((block) => block.replace(/\s+/g, ' ').trim())
    .filter(Boolean)
    .join('\n\n');

export const blogIndexJsonLd = (posts = []) => {
  const page = pageJsonLd({
    path: '/blog',
    name: `${SITE_NAME} Blog`,
    description:
      'Guides on doctor visits, IV drips, lab tests, and post-surgery rehab at home in Dubai, written by SIMS Home Healthcare.',
    type: 'Blog',
  });

  page['@graph'].push({
    '@type': 'ItemList',
    itemListElement: posts.map((post, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: post.title,
      url: absoluteUrl(`/blog/${post.slug}`),
      description: post.excerpt,
    })),
  });

  return page;
};

export const blogPostingJsonLd = ({ post, path, articleBody, description, faqs = [] }) => {
  // Blog dates are written like 'November 2, 2026'; schema wants ISO dates.
  const isoDate = (value) => {
    const parsed = value ? new Date(value) : null;
    return parsed && !Number.isNaN(parsed.getTime()) ? parsed.toISOString() : undefined;
  };
  const datePublished = isoDate(post.date);
  const dateModified = isoDate(post.dateModified);
  const lastReviewed = isoDate(post.reviewedDate);
  const reviewer = post.reviewer
    ? {
        '@type': 'Person',
        name: post.reviewer,
        ...(post.reviewerCredential ? { jobTitle: post.reviewerCredential } : {}),
      }
    : null;

  const result = {
  '@context': 'https://schema.org',
  '@graph': [
    organizationNode(),
    localBusinessNode(),
    {
      '@type': 'BlogPosting',
      headline: post.title,
      description,
      articleBody,
      datePublished,
      ...(dateModified ? { dateModified } : {}),
      author: {
        '@type': 'Person',
        name: post.author || 'SIMS Home Healthcare',
        ...(post.authorCredential ? { jobTitle: post.authorCredential } : {}),
      },
      ...(reviewer ? { reviewedBy: reviewer } : {}),
      publisher: { '@id': ORG_ID },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': absoluteUrl(path),
        ...(reviewer ? { reviewedBy: reviewer } : {}),
        ...(lastReviewed ? { lastReviewed } : {}),
      },
      url: absoluteUrl(path),
      articleSection: post.category,
      about: {
        '@type': 'Thing',
        name: post.category || 'Home healthcare in Dubai',
      },
      isPartOf: { '@id': BUSINESS_ID },
    },
    breadcrumbNode([
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
      { name: post.title, path },
    ]),
  ],
  };

  const questions = faqs.filter((item) => item?.question && item?.answer);
  if (questions.length) {
    result['@graph'].push({
      '@type': 'FAQPage',
      mainEntity: questions.map((item) => ({
        '@type': 'Question',
        name: String(item.question).replace(/^\d+\.\s*/, ''),
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    });
  }

  return result;
};

// Profile page for one clinician. Only the GP is a physician; everyone else is a
// Person with their DHA licence as a credential.
export const clinicianProfileJsonLd = ({ doctor, path, image }) => {
  const url = absoluteUrl(path);
  const credential = {
    '@type': 'EducationalOccupationalCredential',
    credentialCategory: 'DHA Professional License',
    identifier: doctor.dhaLicense,
    recognizedBy: { '@type': 'GovernmentOrganization', name: 'Dubai Health Authority' },
  };
  const person = {
    '@type': 'Person',
    '@id': `${url}#person`,
    name: doctor.name,
    jobTitle: doctor.specialty,
    ...(image ? { image: absoluteUrl(image) } : {}),
    knowsLanguage: doctor.languages,
    hasCredential: credential,
    worksFor: { '@id': ORG_ID },
    url,
  };
  const graph = [organizationNode(), localBusinessNode(), { '@type': 'ProfilePage', url, mainEntity: { '@id': person['@id'] } }, person];
  if (doctor.isPhysician) {
    graph.push({
      '@type': 'IndividualPhysician',
      name: doctor.name,
      url,
      medicalSpecialty: 'PrimaryCare',
      identifier: doctor.dhaLicense,
      parentOrganization: { '@id': ORG_ID },
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
};

export const teamPageJsonLd = ({ doctors, path, description }) => ({
  '@context': 'https://schema.org',
  '@graph': [
    organizationNode(),
    localBusinessNode(),
    {
      '@type': 'CollectionPage',
      name: 'Our clinical team',
      description,
      url: absoluteUrl(path),
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: doctors.map((doctor, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          url: absoluteUrl(`/team/${doctor.slug}`),
          name: doctor.name,
        })),
      },
    },
  ],
});
