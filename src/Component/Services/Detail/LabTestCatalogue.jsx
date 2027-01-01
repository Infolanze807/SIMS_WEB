import { useState } from 'react';
import { Link } from 'react-router-dom';
import { formatAed, getLabTestsPriceFrom, getPricedLabTests, LAB_TEST_CATEGORIES } from '../../../data/labTestCatalogue';
import { BUSINESS_PHONE_DISPLAY } from '../../../seo/site';

// Per-test price catalogue for the lab test hub. Every row stays in the HTML;
// the category filter only hides rows, so crawlers always see the full list.
const LabTestCatalogue = () => {
  const tests = getPricedLabTests();
  const [category, setCategory] = useState('All');
  if (!tests.length) return null;

  const categories = LAB_TEST_CATEGORIES.filter((c) => tests.some((t) => t.category === c));
  const from = getLabTestsPriceFrom();

  return (
    <section id="lab-test-prices" aria-labelledby="lab-test-prices-title" className="scroll-mt-28 bg-[#F5F8FA] px-6 py-14 lg:px-10">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="max-w-3xl space-y-3">
          <h2 id="lab-test-prices-title" className="text-2xl font-black text-brand-dark sm:text-3xl">
            How much does a blood test at home cost in Dubai?
          </h2>
          <p className="leading-relaxed text-slate-600">
            SIMS lab tests at home start from {from}. Below are {tests.length} tests with their individual prices. A DHA-licensed nurse
            collects the sample at your home, hotel or office. Call or WhatsApp {BUSINESS_PHONE_DISPLAY} to book.
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter tests by category">
          {['All', ...categories].map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
              className={`rounded-full px-4 py-2 text-sm font-bold ${category === c ? 'bg-brand-dark text-white' : 'bg-white text-brand-dark ring-1 ring-slate-200'}`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F5F8FA] text-brand-dark">
              <tr>
                <th scope="col" className="px-4 py-3 font-black">Test</th>
                <th scope="col" className="px-4 py-3 font-black">What it checks</th>
                <th scope="col" className="px-4 py-3 font-black">Sample</th>
                <th scope="col" className="px-4 py-3 font-black">Fasting</th>
                <th scope="col" className="px-4 py-3 font-black">Results</th>
                <th scope="col" className="px-4 py-3 font-black">Price</th>
              </tr>
            </thead>
            <tbody>
              {tests.map((t) => (
                <tr key={t.slug || t.name} hidden={category !== 'All' && t.category !== category} className="border-t border-slate-100 align-top">
                  <th scope="row" className="px-4 py-3 font-bold text-brand-dark">
                    {t.servicePath ? (
                      <Link to={t.servicePath} className="hover:text-brand-accent hover:underline">{t.name}</Link>
                    ) : (
                      t.name
                    )}
                    <span className="mt-0.5 block text-xs font-semibold text-slate-400">{t.category}</span>
                  </th>
                  <td className="px-4 py-3 text-slate-600">{t.measures || '-'}</td>
                  <td className="px-4 py-3 text-slate-600">{t.sample || '-'}</td>
                  <td className="px-4 py-3 text-slate-600">{t.fasting || '-'}</td>
                  <td className="px-4 py-3 text-slate-600">{t.results || '-'}</td>
                  <td className="whitespace-nowrap px-4 py-3 font-bold text-brand-dark">
                    {formatAed(t.priceAed)}
                    {t.priceNote ? <span className="block text-xs font-normal text-slate-500">{t.priceNote}</span> : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-slate-500">
          Prices are per test. The team confirms the total before the visit. See{' '}
          <Link to="/pricing" className="font-bold text-brand-accent hover:underline">all service prices</Link>.
        </p>
      </div>
    </section>
  );
};

export default LabTestCatalogue;
