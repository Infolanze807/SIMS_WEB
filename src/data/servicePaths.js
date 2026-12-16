const CUSTOM_SERVICE_PATHS = {
  'std-test-at-home': '/std-test-at-home-dubai/',
  'home-visit-doctor': '/services/doctor-at-home',
};

export const serviceHref = (slug) => CUSTOM_SERVICE_PATHS[slug] || `/services/${slug}`;
