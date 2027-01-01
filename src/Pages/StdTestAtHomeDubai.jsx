import React, { use, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaChevronRight, FaPhoneAlt, FaWhatsapp, FaShieldAlt, FaUserMd, FaMapMarkerAlt, FaClock, FaStar } from 'react-icons/fa';
import { GOOGLE_PROFILE_URL, GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from '../data/googleReviews';
import Seo from '../Component/Seo';
import ServiceQuickFacts from '../Component/Services/Detail/ServiceQuickFacts';
import MedicalReviewBlock from '../Component/MedicalReviewBlock';
import { getMedicalReview, withMedicalReview } from '../data/medicalReviews';

const review = getMedicalReview('/std-test-at-home-dubai/');
import { getServicePageTitle } from '../data/serviceQuickFacts';
import StdTestGuide from '../Component/StdTest/StdTestGuide';
import { getServiceDetail } from '../data/serviceDetailContent';
import { cachedLoader } from '../utils/promiseCache';

const loadDetail = cachedLoader(getServiceDetail);
import { absoluteUrl, DHA_LICENSE_NO, stdTestPageJsonLd } from '../seo/site';
import {
  STD_TEST_FAQS,
  STD_TEST_FILTERS,
  STD_TEST_FIT,
  STD_TEST_FIT_INTRO,
  STD_TEST_PACKAGES,
  STD_TEST_PAGE,
  STD_TEST_PRICE_NOTE,
} from '../data/stdTestAtHomePage';

const PHONE_TEL = '+971525231028';
const packageWhatsApp = (name) =>
  `https://wa.me/971525231028?text=${encodeURIComponent(`Hi SIMS, I would like to book the ${name} STD test at home in Dubai.`)}`;
const WHATSAPP = `https://wa.me/971525231028?text=${encodeURIComponent('Hi SIMS, I would like to book a confidential STD test at home in Dubai.')}`;

const TRUST_POINTS = [
  { icon: FaShieldAlt, label: `DHA License ${DHA_LICENSE_NO}` },
  { icon: FaUserMd, label: 'Doctor-reviewed reports' },
  { icon: FaMapMarkerAlt, label: 'Home, hotel, or office' },
  { icon: FaClock, label: 'Results from 4–6 hours' },
  { icon: FaStar, label: `Google ${GOOGLE_RATING} · ${GOOGLE_REVIEW_COUNT} reviews`, href: GOOGLE_PROFILE_URL },
];

const StdTestAtHomeDubai = () => {
  const detail = use(loadDetail('std-test-at-home'));
  const [packageFilter, setPackageFilter] = useState('all');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const jsonLd = useMemo(
    () =>
      stdTestPageJsonLd({
        path: STD_TEST_PAGE.path,
        faqs: STD_TEST_FAQS,
        packages: STD_TEST_PACKAGES,
      }),
    [],
  );

  const visiblePackages = STD_TEST_PACKAGES.filter((pkg) => {
    if (packageFilter === 'all') return true;
    if (packageFilter === 'advanced') return pkg.advanced;
    return pkg.samples.includes(packageFilter);
  });

  return (
    <div className="font-sans antialiased">
      <Seo
        title={getServicePageTitle('std-test-at-home', 'STD Test at Home')}
        description={STD_TEST_PAGE.description}
        path={STD_TEST_PAGE.path}
        jsonLd={withMedicalReview(jsonLd, review, absoluteUrl(STD_TEST_PAGE.path))}
      />

      <section className="relative isolate overflow-hidden bg-brand-dark text-white">
        {detail?.image && (
          <img
            src={detail.image}
            alt="SIMS nurse collecting a sample for an STD test at home in Dubai"
            className="absolute inset-0 -z-10 h-full w-full object-cover opacity-25"
            fetchPriority="high"
          />
        )}
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-brand-dark via-brand-dark/95 to-brand-dark-mid/80" />

        <div className="mx-auto max-w-7xl px-6 pb-20 pt-28 lg:px-10 lg:pb-24 lg:pt-32">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs font-semibold text-white/60">
            <Link to="/" className="hover:text-white">Home</Link>
            <FaChevronRight size={8} />
            <Link to="/services" className="hover:text-white">Services</Link>
            <FaChevronRight size={8} />
            <Link to="/services/lab-test-at-home" className="hover:text-white">Lab Tests at Home</Link>
            <FaChevronRight size={8} />
            <span className="text-brand-accent-light">STD Test at Home in Dubai</span>
          </nav>

          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <h1 className="max-w-4xl text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl">
                {STD_TEST_PAGE.h1}
              </h1>
              <p className="max-w-3xl text-base leading-relaxed text-white/80 sm:text-lg">
                {STD_TEST_PAGE.intro}
              </p>
              <p className="max-w-3xl text-sm font-medium leading-relaxed text-white/80">
                See all home tests on our{' '}
                <Link to="/services/lab-test-at-home" className="font-black text-brand-accent-light underline underline-offset-4">
                  lab tests at home
                </Link>{' '}
                page.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-2xl bg-brand-green px-6 py-4 text-sm font-black text-white shadow-lg transition hover:-translate-y-0.5"
                >
                  <FaWhatsapp className="text-lg" /> Book on WhatsApp
                </a>
                <a
                  href={`tel:${PHONE_TEL}`}
                  className="inline-flex items-center gap-3 rounded-2xl bg-brand-accent px-6 py-4 text-sm font-black text-white shadow-lg transition hover:-translate-y-0.5"
                >
                  <FaPhoneAlt /> Call Now
                </a>
                <a
                  href="#packages"
                  className="inline-flex items-center gap-3 rounded-2xl border border-white/25 bg-white/10 px-6 py-4 text-sm font-black text-white transition hover:-translate-y-0.5 hover:bg-white/15"
                >
                  View Packages
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <aside className="rounded-[28px] border border-white/15 bg-white p-6 text-brand-dark shadow-[0_18px_50px_rgba(0,0,0,0.18)] sm:p-8">
                <p className="text-[11px] font-black uppercase tracking-[0.18em] text-brand-accent">Quick answer</p>
                <p className="mt-3 text-base leading-relaxed text-slate-700">{STD_TEST_PAGE.quickAnswer}</p>
              </aside>
            </div>
          </div>

          <ul className="mt-12 grid grid-cols-2 gap-3 border-t border-white/15 pt-6 sm:grid-cols-3 lg:grid-cols-5">
            {TRUST_POINTS.map(({ icon: Icon, label, href }) => (
              <li key={label} className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 text-sm font-bold text-white">
                <Icon className="shrink-0 text-brand-accent-light" aria-hidden="true" />
                {href ? (
                  <a href={href} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    {label}
                  </a>
                ) : (
                  <span>{label}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ServiceQuickFacts slug="std-test-at-home" what="STD Test at Home" />
      <MedicalReviewBlock review={review} />

      <section id="packages" className="scroll-mt-28 bg-[#F5F8FA] px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-7xl space-y-8">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-brand-accent">Packages and prices</p>
            <h2 className="text-3xl font-black tracking-tight text-brand-dark sm:text-4xl">
              STD test packages and prices
            </h2>
            <p className="text-base leading-relaxed text-slate-600">
              Every package includes home sample collection and a doctor&apos;s report review.
            </p>
          </div>

          <div role="tablist" aria-label="Filter STD test packages" className="flex flex-wrap gap-2">
            {STD_TEST_FILTERS.map((item) => {
              const selected = packageFilter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setPackageFilter(item.id)}
                  className={`rounded-full px-5 py-2.5 text-sm font-black transition ${
                    selected
                      ? 'bg-brand-dark text-white'
                      : 'border border-slate-200 bg-white text-brand-dark hover:border-brand-accent'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="hidden overflow-hidden rounded-[28px] bg-white shadow-[0_14px_40px_rgba(0,61,77,0.06)] lg:block">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">STD test packages, samples, and estimated result times</caption>
              <thead className="bg-brand-dark text-white">
                <tr>
                  {['Package', 'Best for', 'Tests included', 'Sample', 'Est. results'].map((heading) => (
                    <th key={heading} scope="col" className="px-5 py-4 text-xs font-black uppercase tracking-[0.14em]">
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visiblePackages.map((pkg) => (
                  <tr key={pkg.id} className="border-t border-slate-100 align-top">
                    <th scope="row" className="px-5 py-5">
                      <p className="text-base font-black text-brand-dark">{pkg.name}</p>
                      <p className="mt-2 text-sm font-medium leading-relaxed text-slate-600">{pkg.card}</p>
                      <a
                        href={packageWhatsApp(pkg.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-2 text-sm font-black text-brand-green"
                      >
                        <FaWhatsapp /> Book on WhatsApp
                      </a>
                    </th>
                    <td className="px-5 py-5 text-sm leading-relaxed text-slate-700">{pkg.bestFor}</td>
                    <td className="px-5 py-5 text-sm leading-relaxed text-slate-700">{pkg.tests}</td>
                    <td className="px-5 py-5 text-sm font-semibold leading-relaxed text-brand-dark">{pkg.sample}</td>
                    <td className="px-5 py-5 text-sm font-black text-brand-accent">{pkg.results}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid gap-5 lg:hidden">
            {visiblePackages.map((pkg) => (
              <article key={pkg.id} className="rounded-[28px] bg-white p-6 shadow-[0_14px_40px_rgba(0,61,77,0.06)]">
                <h3 className="text-xl font-black text-brand-dark">{pkg.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{pkg.card}</p>
                <dl className="mt-5 space-y-3 text-sm">
                  {[
                    ['Best for', pkg.bestFor],
                    ['Tests included', pkg.tests],
                    ['Sample', pkg.sample],
                    ['Est. results', pkg.results],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <dt className="text-[11px] font-black uppercase tracking-[0.14em] text-brand-accent">{label}</dt>
                      <dd className="mt-1 leading-relaxed text-slate-700">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a
                  href={packageWhatsApp(pkg.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-brand-green px-5 py-3 text-sm font-black text-white"
                >
                  <FaWhatsapp className="text-lg" /> Book on WhatsApp
                </a>
              </article>
            ))}
          </div>

          <p className="max-w-3xl text-sm leading-relaxed text-slate-500">{STD_TEST_PRICE_NOTE}</p>
        </div>
      </section>

      <section className="bg-white px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-7xl space-y-8">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-brand-accent">Choose a panel</p>
            <h2 className="text-3xl font-black tracking-tight text-brand-dark sm:text-4xl">
              Which package fits you?
            </h2>
            <p className="text-base leading-relaxed text-slate-600">{STD_TEST_FIT_INTRO}</p>
          </div>

          <div className="hidden overflow-hidden rounded-[28px] border border-slate-200 lg:block">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">Which STD test package to consider</caption>
              <thead className="bg-[#F5F8FA] text-brand-dark">
                <tr>
                  {['Your situation', 'Package to consider', 'Why'].map((heading) => (
                    <th key={heading} scope="col" className="px-6 py-4 text-xs font-black uppercase tracking-[0.14em]">
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {STD_TEST_FIT.map((row) => (
                  <tr key={row.situation} className="border-t border-slate-100 align-top">
                    <th scope="row" className="px-6 py-5 text-sm font-bold leading-relaxed text-brand-dark">
                      {row.situation}
                    </th>
                    <td className="px-6 py-5 text-sm font-black leading-relaxed text-brand-accent">
                      {row.to ? (
                        <Link to={row.to} className="underline decoration-brand-accent/30 underline-offset-4 hover:decoration-brand-accent">
                          {row.choice}
                        </Link>
                      ) : (
                        <a href="#packages" className="underline decoration-brand-accent/30 underline-offset-4 hover:decoration-brand-accent">
                          {row.choice}
                        </a>
                      )}
                    </td>
                    <td className="px-6 py-5 text-sm leading-relaxed text-slate-600">{row.why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid gap-4 lg:hidden">
            {STD_TEST_FIT.map((row) => (
              <article key={row.situation} className="rounded-[28px] border border-slate-200 p-6">
                <p className="text-[11px] font-black uppercase tracking-[0.14em] text-brand-accent">Your situation</p>
                <h3 className="mt-2 text-lg font-black text-brand-dark">{row.situation}</h3>
                <p className="mt-4 text-[11px] font-black uppercase tracking-[0.14em] text-slate-400">Package to consider</p>
                {row.to ? (
                  <Link to={row.to} className="mt-1 block text-base font-black text-brand-accent">
                    {row.choice}
                  </Link>
                ) : (
                  <a href="#packages" className="mt-1 block text-base font-black text-brand-accent">
                    {row.choice}
                  </a>
                )}
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{row.why}</p>
              </article>
            ))}
          </div>

          <p className="max-w-3xl text-base leading-relaxed text-slate-600">
            Not sure?{' '}
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="font-black text-brand-green">
              Message us on WhatsApp
            </a>{' '}
            to book or ask about packages. You do not need to share medical details in chat; you can discuss them with the doctor.
          </p>
        </div>
      </section>

      <StdTestGuide whatsapp={WHATSAPP} phoneTel={PHONE_TEL} />
    </div>
  );
};

export default StdTestAtHomeDubai;
