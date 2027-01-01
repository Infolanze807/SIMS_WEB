import { Link } from 'react-router-dom';
import Seo from '../Component/Seo';
import MedicalReviewBlock from '../Component/MedicalReviewBlock';
import { SERVICES_CATALOG } from '../data/servicesCatalog';
import { serviceHref } from '../data/servicePaths';
import { getConfirmedPrice, getServiceShortName } from '../data/serviceQuickFacts';
import { getMedicalReview, withMedicalReview } from '../data/medicalReviews';
import { absoluteUrl, BUSINESS_PHONE_DISPLAY, BUSINESS_PHONE_TEL, DHA_LICENSE_NO, pageJsonLd } from '../seo/site';

const PATH = '/pricing';
const TITLE = 'Home Healthcare Prices in Dubai | 24/7 DHA-Licensed | SIMS';
const DESCRIPTION =
  'Starting prices for SIMS home healthcare in Dubai: doctor at home from AED 199, physiotherapy from AED 249, STD test from AED 379. Fee confirmed before every visit.';

// Services that are redirects, not pages of their own.
const HIDDEN = new Set();

const rows = SERVICES_CATALOG.filter((s) => !HIDDEN.has(s.slug))
  .map((s) => ({ slug: s.slug, name: getServiceShortName(s.slug, s.title), href: serviceHref(s.slug), price: getConfirmedPrice(s.slug) }))
  .sort((a, b) => Number(Boolean(b.price)) - Number(Boolean(a.price)) || a.name.localeCompare(b.name));
const priced = rows.filter((r) => r.price);

const FAQS = [
  {
    question: 'How much does a doctor home visit cost in Dubai?',
    answer:
      'A SIMS doctor at home consultation starts from AED 199. The final cost can change if the visit needs extra tests, treatment or procedures. The team confirms the fee when you book.',
  },
  {
    question: 'Is the price confirmed before the visit?',
    answer: `Yes. Call or WhatsApp ${BUSINESS_PHONE_DISPLAY} and the team confirms the fee before anyone is sent to your home, hotel or office.`,
  },
  {
    question: 'Why do some services say "Call for price"?',
    answer:
      'The price depends on the test, treatment or number of sessions you need. Call or WhatsApp us and we will quote the exact fee for your case before you book.',
  },
  {
    question: 'Is SIMS for emergencies?',
    answer: 'No. SIMS provides non-emergency care. For chest pain, severe breathing difficulty, loss of consciousness or any other emergency, call 998.',
  },
];

const jsonLd = () => {
  const data = pageJsonLd({ path: PATH, name: 'Home healthcare prices in Dubai', description: DESCRIPTION, faqs: FAQS });
  data['@graph'].push({
    '@type': 'OfferCatalog',
    name: 'SIMS Home Healthcare starting prices',
    url: absoluteUrl(PATH),
    itemListElement: priced.map((r) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: `${r.name} in Dubai`, url: absoluteUrl(r.href) },
      priceSpecification: {
        '@type': 'PriceSpecification',
        minPrice: Number(r.price.match(/[\d,]+/)[0].replace(/,/g, '')),
        priceCurrency: 'AED',
      },
    })),
  });
  return data;
};

const review = getMedicalReview(PATH);

const Pricing = () => (
  <div className="font-sans antialiased">
    <Seo title={TITLE} description={DESCRIPTION} path={PATH} jsonLd={withMedicalReview(jsonLd(), review, absoluteUrl(PATH))} />

    <section className="bg-brand-dark px-6 py-16 text-white lg:px-10 lg:py-20">
      <div className="mx-auto max-w-5xl space-y-5">
        <h1 className="text-3xl font-black uppercase tracking-tight sm:text-4xl lg:text-5xl">Home Healthcare Prices in Dubai</h1>
        <p className="max-w-3xl text-lg leading-relaxed text-white/85">
          {priced.map((r, i) => (
            <span key={r.slug}>
              {i ? (i === priced.length - 1 ? ' and ' : ', ') : ''}
              {r.name} starts from {r.price}
            </span>
          ))}
          . Every other service is quoted by phone or WhatsApp, and the fee is confirmed before the visit. All care is given by DHA-licensed
          clinicians (facility licence {DHA_LICENSE_NO}), 24/7 at home, hotel or office.
        </p>
        <a href={`tel:${BUSINESS_PHONE_TEL}`} className="inline-block rounded-full bg-white px-6 py-3 text-sm font-black text-brand-dark">
          Call {BUSINESS_PHONE_DISPLAY}
        </a>
      </div>
    </section>

    <MedicalReviewBlock review={review} />

    <section className="bg-white px-6 py-14 lg:px-10">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-5 text-2xl font-black text-brand-dark sm:text-3xl">What do SIMS home healthcare services cost?</h2>
        <div className="overflow-x-auto rounded-3xl border border-slate-200">
          <table className="w-full text-left text-sm sm:text-base">
            <thead className="bg-[#F5F8FA] text-brand-dark">
              <tr>
                <th scope="col" className="px-5 py-3 font-black">Service</th>
                <th scope="col" className="px-5 py-3 font-black">Starting price</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.slug} className="border-t border-slate-100">
                  <th scope="row" className="px-5 py-3 font-bold">
                    <Link to={r.href} className="text-brand-dark hover:text-brand-accent hover:underline">{r.name}</Link>
                  </th>
                  <td className={`px-5 py-3 ${r.price ? 'font-bold text-brand-dark' : 'text-slate-500'}`}>{r.price ? `From ${r.price}` : 'Call for price'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-slate-500">
          Starting prices. Extra tests, treatment or procedures can change the final fee, which the team confirms when you book.
        </p>
      </div>
    </section>

    <section className="bg-[#F5F8FA] px-6 py-14 lg:px-10">
      <div className="mx-auto max-w-5xl space-y-8">
        {FAQS.map((f) => (
          <div key={f.question}>
            <h2 className="mb-2 text-xl font-black text-brand-dark">{f.question}</h2>
            <p className="leading-relaxed text-slate-600">{f.answer}</p>
          </div>
        ))}
        <p className="text-sm text-slate-500">
          See <Link to="/services" className="font-bold text-brand-accent hover:underline">all services</Link> or meet{' '}
          <Link to="/team" className="font-bold text-brand-accent hover:underline">our clinical team</Link>.
        </p>
      </div>
    </section>
  </div>
);

export default Pricing;
