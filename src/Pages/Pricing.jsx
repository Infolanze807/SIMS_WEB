import { Link } from 'react-router-dom';
import Seo from '../Component/Seo';
import MedicalReview from '../Component/MedicalReview';
import { FACTS, aed, servicePriceFrom } from '../seo/facts';
import { getServiceBySlug } from '../data/servicesCatalog';
import { serviceHref } from '../data/servicePaths';
import { pricingPageJsonLd } from '../seo/site';

// Pricing hub (Task 21). Every price comes from src/seo/facts.js; a service without a confirmed
// public price says "Price on enquiry" and gets no Offer in the schema.
const P = FACTS.prices;
const WHATSAPP_URL = `https://wa.me/${FACTS.phoneTel.replace(/\D/g, '')}`;
const onEnquiry = 'Price on enquiry';

const ROWS = [
  { slug: 'doctor-on-call', price: P.doctorVisitFrom != null ? `From ${aed(P.doctorVisitFrom)} per visit` : onEnquiry, amount: P.doctorVisitFrom },
  { slug: 'doctor-at-hotel', price: onEnquiry },
  { slug: 'nursing-care-at-home', price: onEnquiry },
  {
    slug: 'physiotherapy-at-home',
    price: `${aed(P.physioBasic)} (basic) or ${aed(P.physioAdvanced)} (advanced) per session`,
    amount: servicePriceFrom('physiotherapy-at-home'),
  },
  { slug: 'iv-therapies', price: P.ivDripFrom != null ? `From ${aed(P.ivDripFrom)}` : onEnquiry, amount: P.ivDripFrom },
  { slug: 'lab-test-at-home', price: onEnquiry },
  {
    slug: 'std-test-at-home',
    name: 'STD Test at Home',
    href: '/std-test-at-home-dubai',
    price: `${aed(P.stdTestFrom)} to ${aed(P.stdTestTo)} per package`,
    amount: P.stdTestFrom,
  },
].map((row) => ({
  ...row,
  name: row.name || getServiceBySlug(row.slug)?.title || row.slug,
  href: row.href || serviceHref(row.slug),
}));

const DIRECT_ANSWER = `SIMS Home Healthcare publishes its confirmed starting prices in Dubai: a doctor home visit starts from ${aed(
  P.doctorVisitFrom,
)}, physiotherapy at home costs ${aed(P.physioBasic)} or ${aed(P.physioAdvanced)} per session, and STD test packages run from ${aed(
  P.stdTestFrom,
)} to ${aed(P.stdTestTo)}. Other services are priced on enquiry. Book 24/7 by phone or WhatsApp on ${FACTS.phoneDisplay}.`;

const QUESTIONS = [
  {
    question: 'How much does a doctor home visit cost in Dubai?',
    answer: `A SIMS doctor home visit in Dubai starts from ${aed(P.doctorVisitFrom)}. A DHA-licensed doctor comes to your home, hotel or office, usually within ${FACTS.doctorArrival} of booking. Call or WhatsApp ${FACTS.phoneDisplay} to confirm the price for your visit.`,
  },
  {
    question: 'How much is physiotherapy at home in Dubai?',
    answer: `Physiotherapy at home costs ${aed(P.physioBasic)} per session for a basic session and ${aed(P.physioAdvanced)} per session for an advanced session. A DHA-licensed physiotherapist treats you at home.`,
  },
  {
    question: 'How much does an STD test at home cost in Dubai?',
    answer: `STD test packages at home run from ${aed(P.stdTestFrom)} to ${aed(P.stdTestTo)}, depending on the infections screened. Each package price includes home sample collection and a doctor's review of the report.`,
  },
  {
    question: 'How do I get a price for IV therapy, nursing or lab tests?',
    answer: `These services do not have a fixed public price because the cost depends on the drip, the hours of nursing or the tests you need. Call or WhatsApp ${FACTS.phoneDisplay}, 24/7, for a quote before you book.`,
  },
  {
    question: 'Is a SIMS home visit for emergencies?',
    answer: 'No. SIMS home visits are for non-emergency care. For a medical emergency in Dubai, call 998 for an ambulance.',
  },
];

const TITLE = `Home Healthcare Prices in Dubai | Doctor Visit from ${aed(P.doctorVisitFrom)} | SIMS`;
const DESCRIPTION = `Confirmed SIMS Home Healthcare prices in Dubai: doctor home visit from ${aed(P.doctorVisitFrom)}, physiotherapy ${aed(
  P.physioBasic,
)} per session, STD tests from ${aed(P.stdTestFrom)}. Book 24/7.`;

const Pricing = () => (
  <div className="font-sans antialiased">
    <Seo
      title={TITLE}
      description={DESCRIPTION}
      path="/pricing"
      jsonLd={pricingPageJsonLd({
        path: '/pricing',
        name: 'Home Healthcare Prices in Dubai',
        description: DESCRIPTION,
        offers: ROWS.filter((row) => row.amount != null).map((row) => ({ name: row.name, path: row.href, price: row.amount })),
        faqs: QUESTIONS,
      })}
    />
    <section className="bg-brand-dark px-6 py-20 text-white lg:px-10">
      <div className="mx-auto max-w-5xl">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs font-semibold text-white/60">
          <Link to="/" className="hover:text-white">Home</Link> / <span className="text-white">Pricing</span>
        </nav>
        <h1 className="text-4xl font-black tracking-tight sm:text-5xl">Home Healthcare Prices in Dubai</h1>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-white/85 sm:text-lg">{DIRECT_ANSWER}</p>
      </div>
    </section>

    <section className="px-6 py-16 lg:px-10">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-6 text-2xl font-black text-brand-dark sm:text-3xl">SIMS prices at a glance</h2>
        <div className="overflow-x-auto rounded-3xl border border-slate-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs font-black uppercase tracking-wider text-slate-500">
              <tr>
                <th scope="col" className="p-4">Service</th>
                <th scope="col" className="p-4">Price</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => (
                <tr key={row.slug} className="border-t border-slate-200">
                  <th scope="row" className="p-4 font-bold text-brand-dark">
                    <Link to={row.href} className="hover:text-brand-accent hover:underline">{row.name}</Link>
                  </th>
                  <td className="p-4 text-slate-700">{row.price}</td>
                </tr>
              ))}
              <tr className="border-t border-slate-200">
                <th scope="row" className="p-4 font-bold text-brand-dark">
                  <Link to="/services" className="hover:text-brand-accent hover:underline">All other services</Link>
                </th>
                <td className="p-4 text-slate-700">{onEnquiry}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-slate-600">
          Hours: {FACTS.hours}. DHA facility licence {FACTS.dhaLicense}. Book by phone on{' '}
          <a href={`tel:${FACTS.phoneTel}`} className="font-bold text-brand-accent underline">{FACTS.phoneDisplay}</a> or on{' '}
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="font-bold text-brand-accent underline">WhatsApp</a>.
          Not for emergencies: call 998.
        </p>
      </div>
    </section>

    <section className="bg-[#F5F8FA] px-6 py-16 lg:px-10">
      <div className="mx-auto max-w-5xl space-y-10">
        {QUESTIONS.map((item) => (
          <div key={item.question}>
            <h2 className="text-2xl font-black text-brand-dark">{item.question}</h2>
            <p className="mt-3 text-base leading-relaxed text-slate-700">{item.answer}</p>
          </div>
        ))}
      </div>
    </section>
    <MedicalReview className="py-10" />
  </div>
);

export default Pricing;
