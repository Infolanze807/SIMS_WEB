import { FACTS } from './facts.js';

export const SITE_URL = FACTS.website;
export const SITE_NAME = FACTS.name;
export const DHA_LICENSE_NO = FACTS.dhaLicense;
export const HOME_TITLE = 'Doctor on Call in Dubai: Fast, 24/7 Care at Your Door';
export const HOME_DESCRIPTION =
  'Need a doctor at home in Dubai? Our DHA-licensed team provides fast, 24/7 on-call healthcare to your door. Book a visit in minutes.';
export const BLOG_TITLE = 'Home Healthcare Blog Dubai | Doctor on Call Guides | SIMS';
export const BLOG_DESCRIPTION =
  'Read SIMS Home Healthcare guides on Doctor on Call visits, IV therapy, lab tests, and private screening at home in Dubai.';
export const BLOG_H1 = 'Home Healthcare Blog – Dubai';
export const ROBOTS_META = 'index, follow, max-snippet:-1, max-image-preview:large';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/hero-doctor.webp`;

export const ORG_ID = `${SITE_URL}/#organization`;
export const BUSINESS_ID = `${SITE_URL}/#localbusiness`;
export const LEGAL_NAME = FACTS.legalName;
export const GBP_NAME = 'Sims Home Healthcare | 24/7 Doctor on call Dubai';
export const BUSINESS_PHONE_DISPLAY = FACTS.phoneDisplay;
export const BUSINESS_PHONE_TEL = FACTS.phoneTel;
export const BUSINESS_ADDRESS_LINE = FACTS.address.line;
export const GOOGLE_BUSINESS_PROFILE_URL = FACTS.googleProfileUrl;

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
  streetAddress: FACTS.address.street,
  addressLocality: FACTS.address.locality,
  addressRegion: FACTS.address.region,
  addressCountry: FACTS.address.country,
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

// Service page <title>: "[Service] in Dubai | 24/7 DHA-Licensed, from AED X | SIMS".
// Without a confirmed price the differentiator is "Home Care" instead of a price.
export const serviceSeoTitle = (name, priceFrom) => {
  const service = String(name).replace(/\s+in Dubai$/i, '').trim();
  const differentiator = priceFrom ? `24/7 DHA-Licensed, from AED ${priceFrom}` : '24/7 DHA-Licensed Home Care';
  return `${service} in Dubai | ${differentiator} | SIMS`;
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
  email: FACTS.email,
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
  email: FACTS.email,
  address: ADDRESS,
  hasCredential: DHA_CREDENTIAL,
  areaServed: AREA_SERVED,
  openingHoursSpecification: OPENING_HOURS,
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: FACTS.rating,
    reviewCount: FACTS.reviewCount,
    bestRating: 5,
    worstRating: 1,
  },
  parentOrganization: { '@id': ORG_ID },
  sameAs: SAME_AS,
  description: HOME_DESCRIPTION,
});

const FEATURED_SERVICES = [
  { name: 'Doctor on Call', path: '/services/doctor-on-call', serviceType: 'Home doctor visit' },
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
  telephone: BUSINESS_PHONE_TEL,
  email: FACTS.email,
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
      telephone: BUSINESS_PHONE_TEL,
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

export const homepageJsonLd = () => ({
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
  ],
});

export const pageJsonLd = ({ path, name, description, type = 'WebPage' }) => ({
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
  ],
});

// Service (or area) page: Service + Offer (only with a confirmed price) + BreadcrumbList + FAQPage.
// The Service's provider is the homepage LocalBusiness/MedicalBusiness, with the DHA licence.
export const servicePageJsonLd = ({ name, description, path, faqs = [], priceFrom = null, breadcrumbs }) => {
  const graph = [
    organizationNode(),
    localBusinessNode(),
    serviceNode({
      name,
      description,
      path,
      serviceType: name,
      offer: priceFrom ? { price: priceFrom, description: `From AED ${priceFrom}` } : undefined,
    }),
    breadcrumbNode(
      breadcrumbs || [
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
        { name, path },
      ],
    ),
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

// Pricing hub (Task 21): WebPage + one Service/Offer per confirmed price + BreadcrumbList + FAQPage.
export const pricingPageJsonLd = ({ path, name, description, offers = [], faqs = [] }) => {
  const page = pageJsonLd({ path, name, description });
  page['@graph'].push(
    ...offers.map((offer) =>
      serviceNode({ name: offer.name, description: `${offer.name} in Dubai`, path: offer.path, offer: { price: offer.price, description: `From AED ${offer.price}` } }),
    ),
    breadcrumbNode([{ name: 'Home', path: '/' }, { name: 'Pricing', path }]),
  );
  const faq = faqPageNode(faqs);
  if (faq) page['@graph'].push(faq);
  return page;
};

// Clinician profile (Task 13): a Person with their DHA professional licence, working for SIMS.
// Doctors (named "Dr.") are also typed Physician.
export const clinicianNode = (doctor, path) => ({
  '@type': /^Dr\.\s/.test(doctor.name) ? ['Person', 'Physician'] : 'Person',
  '@id': `${absoluteUrl(path)}#person`,
  name: doctor.name,
  jobTitle: doctor.specialty,
  url: absoluteUrl(path),
  ...(doctor.image ? { image: absoluteUrl(doctor.image) } : {}),
  knowsLanguage: doctor.languages,
  description: doctor.clinicalFocus,
  hasCredential: {
    '@type': 'EducationalOccupationalCredential',
    credentialCategory: 'license',
    name: `DHA Professional License No. ${doctor.dhaLicense}`,
    identifier: doctor.dhaLicense,
    recognizedBy: { '@type': 'GovernmentOrganization', name: 'Dubai Health Authority', url: 'https://www.dha.gov.ae/' },
  },
  worksFor: { '@id': BUSINESS_ID },
});

export const teamPageJsonLd = ({ path, name, description, doctors, teamPathFor }) => {
  const page = pageJsonLd({ path, name, description, type: 'AboutPage' });
  page['@graph'].push(...doctors.map((doctor) => clinicianNode(doctor, teamPathFor(doctor.id))));
  page['@graph'].push(breadcrumbNode([{ name: 'Home', path: '/' }, { name: 'Our Team', path: '/team' }]));
  return page;
};

export const clinicianPageJsonLd = ({ doctor, path, description }) => {
  const page = pageJsonLd({ path, name: doctor.name, description, type: 'ProfilePage' });
  const person = clinicianNode(doctor, path);
  page['@graph'][2].mainEntity = { '@id': person['@id'] };
  page['@graph'].push(person);
  page['@graph'].push(
    breadcrumbNode([
      { name: 'Home', path: '/' },
      { name: 'Our Team', path: '/team' },
      { name: doctor.name, path },
    ]),
  );
  return page;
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

// author / reviewer: { name, specialty, dhaLicense, path } of the clinician profiles, when known.
export const blogPostingJsonLd = ({ post, path, articleBody, description, faqs = [], author, reviewer }) => {
  const published = post.date ? new Date(post.date) : null;
  const datePublished =
    published && !Number.isNaN(published.getTime()) ? published.toISOString() : undefined;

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
      // No separate edit date is recorded, so the post is last modified when published.
      dateModified: datePublished,
      author: author
        ? { '@id': `${absoluteUrl(author.path)}#person`, '@type': 'Person', name: author.name, jobTitle: author.specialty, url: absoluteUrl(author.path) }
        : { '@type': 'Person', name: post.author || 'SIMS Home Healthcare' },
      ...(reviewer
        ? {
            reviewedBy: {
              '@id': `${absoluteUrl(reviewer.path)}#person`,
              '@type': 'Person',
              name: reviewer.name,
              jobTitle: reviewer.specialty,
              url: absoluteUrl(reviewer.path),
              identifier: reviewer.dhaLicense,
            },
          }
        : {}),
      publisher: { '@id': ORG_ID },
      mainEntityOfPage: absoluteUrl(path),
      url: absoluteUrl(path),
      articleSection: post.category,
      about: {
        '@type': 'Thing',
        name: post.category || 'Home healthcare in Dubai',
      },
      isPartOf: { '@id': BUSINESS_ID },
    },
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
