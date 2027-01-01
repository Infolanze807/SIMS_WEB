// Lab tests SIMS collects at home, with per-test prices.
// Fill in only tests and prices the client has confirmed (see docs/Lab-Test-Catalogue-Template.xlsx).
// Example entry:
//   {
//     slug: 'vitamin-d-test',
//     name: 'Vitamin D (25-OH) Test',
//     category: 'Vitamins & minerals',       // one of LAB_TEST_CATEGORIES
//     measures: 'Vitamin D level in the blood',
//     sample: 'Blood',
//     fasting: 'Not required',
//     results: '24 hours',
//     priceAed: 150,                          // number, in AED
//     priceNote: 'Includes home sample collection',
//     servicePath: '/services/vitamin-minerals-test-at-home', // optional related page
//   },
// While this list is empty the catalogue stays hidden on the site.
export const LAB_TEST_CATEGORIES = [
  'General health',
  'Diabetes',
  'Heart & cholesterol',
  'Thyroid & hormones',
  'Vitamins & minerals',
  'Liver & kidney',
  'Infections & sexual health',
  'Pregnancy & fertility',
  'Allergy',
  'Other',
];

export const LAB_TESTS = [];

const aed = (n) => `AED ${Number(n).toLocaleString('en-US')}`;

export const getPricedLabTests = () => LAB_TESTS.filter((t) => t.name && Number(t.priceAed) > 0);

// Cheapest confirmed test, e.g. 'AED 99', or null.
export const getLabTestsPriceFrom = () => {
  const prices = getPricedLabTests().map((t) => Number(t.priceAed));
  return prices.length ? aed(Math.min(...prices)) : null;
};

export const formatAed = aed;
