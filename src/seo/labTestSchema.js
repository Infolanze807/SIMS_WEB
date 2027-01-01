import { getPricedLabTests } from '../data/labTestCatalogue';
import { absoluteUrl } from './site';

// Adds an OfferCatalog of per-test prices to the lab test hub's schema.
export const labTestOfferCatalog = (slug, jsonLd) => {
  const tests = getPricedLabTests();
  if (slug !== 'lab-test-at-home' || !tests.length || !jsonLd?.['@graph']) return jsonLd;
  return {
    ...jsonLd,
    '@graph': [
      ...jsonLd['@graph'],
      {
        '@type': 'OfferCatalog',
        name: 'Lab tests at home in Dubai',
        url: `${absoluteUrl('/services/lab-test-at-home')}#lab-test-prices`,
        itemListElement: tests.map((t) => ({
          '@type': 'Offer',
          price: Number(t.priceAed),
          priceCurrency: 'AED',
          itemOffered: {
            '@type': 'MedicalTest',
            name: t.name,
            ...(t.measures ? { description: t.measures } : {}),
            ...(t.servicePath ? { url: absoluteUrl(t.servicePath) } : {}),
          },
        })),
      },
    ],
  };
};
