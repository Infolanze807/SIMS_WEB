import React from 'react';
import { Link } from 'react-router-dom';
import { FaPhoneAlt, FaWhatsapp, FaShieldAlt, FaUserMd, FaMapMarkerAlt, FaComments } from 'react-icons/fa';
import ServiceDetailFAQs from '../Services/Detail/ServiceDetailFAQs';
import { DHA_LICENSE_NO } from '../../seo/site';
import {
  STD_TEST_AREAS,
  STD_TEST_DETECT_INTRO,
  STD_TEST_FAQS,
  STD_TEST_INFECTIONS,
  STD_TEST_INTERNAL_LINKS,
  STD_TEST_LIMITS,
  STD_TEST_RESULTS,
  STD_TEST_SETTINGS,
  STD_TEST_STEPS,
  STD_TEST_VISIT,
  STD_TEST_WINDOW_NOTE,
  STD_TEST_WINDOWS,
  STD_TEST_WINDOWS_INTRO,
} from '../../data/stdTestAtHomePage';

const WHY = [
  {
    icon: FaShieldAlt,
    title: 'DHA-licensed team',
    text: `Samples are collected by a licensed professional. License No. ${DHA_LICENSE_NO}.`,
  },
  {
    icon: FaUserMd,
    title: 'Doctor review included',
    text: 'A licensed doctor reviews every report, and follow-up care can be arranged through our Doctor On Call service.',
  },
  {
    icon: FaMapMarkerAlt,
    title: 'Home, hotel or office',
    text: 'One visit covers blood, urine and swab collection.',
  },
  {
    icon: FaComments,
    title: 'Bilingual support',
    text: 'English and Arabic.',
  },
];

const GuideTable = ({ caption, headers, rows, tone = 'dark' }) => (
  <>
    <div className="hidden overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_14px_40px_rgba(0,61,77,0.06)] lg:block">
      <table className="w-full border-collapse text-left">
        <caption className="sr-only">{caption}</caption>
        <thead className={tone === 'dark' ? 'bg-brand-dark text-white' : 'bg-[#F5F8FA] text-brand-dark'}>
          <tr>
            {headers.map((header) => (
              <th key={header} scope="col" className="px-5 py-4 text-xs font-black uppercase tracking-[0.14em]">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="border-t border-slate-100 align-top">
              {row.map((cell, index) =>
                index === 0 ? (
                  <th key={`${row[0]}-${index}`} scope="row" className="px-5 py-4 text-sm font-black leading-relaxed text-brand-dark">
                    {cell}
                  </th>
                ) : (
                  <td key={`${row[0]}-${index}`} className="px-5 py-4 text-sm leading-relaxed text-slate-600">
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <div className="grid gap-4 lg:hidden">
      {rows.map((row) => (
        <article key={row[0]} className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_14px_40px_rgba(0,61,77,0.06)]">
          <h3 className="text-base font-black text-brand-dark">{row[0]}</h3>
          <dl className="mt-3 space-y-3">
            {headers.slice(1).map((header, index) => (
              <div key={header}>
                <dt className="text-[11px] font-black uppercase tracking-[0.14em] text-brand-accent">{header}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-slate-600">{row[index + 1]}</dd>
              </div>
            ))}
          </dl>
        </article>
      ))}
    </div>
  </>
);

const StdTestGuide = ({ whatsapp, phoneTel }) => (
  <>
    <section id="how-it-works" className="scroll-mt-28 bg-[#F5F8FA] px-6 py-20 lg:px-10">
      <div className="mx-auto max-w-7xl space-y-10">
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-brand-accent">The visit</p>
          <h2 className="text-3xl font-black tracking-tight text-brand-dark sm:text-4xl">How an at-home STD test works</h2>
        </div>
        <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {STD_TEST_STEPS.map((step, index) => (
            <li key={step.title} className="rounded-[28px] bg-white p-6 shadow-[0_14px_40px_rgba(0,61,77,0.06)]">
              <p className="text-sm font-black text-brand-accent">0{index + 1}</p>
              <h3 className="mt-3 text-lg font-black text-brand-dark">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="grid gap-4 lg:grid-cols-3">
          {STD_TEST_VISIT.map((group) => (
            <article key={group.title} className="rounded-[28px] border border-slate-200 bg-white p-6">
              <h3 className="text-lg font-black text-brand-dark">{group.title}</h3>
              <ul className="mt-4 space-y-3">
                {group.points.map((point) => (
                  <li key={point} className="flex gap-3 text-sm leading-relaxed text-slate-600">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-accent" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section id="what-tests-detect" className="scroll-mt-28 bg-white px-6 py-20 lg:px-10">
      <div className="mx-auto max-w-7xl space-y-8">
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-brand-accent">The tests</p>
          <h2 className="text-3xl font-black tracking-tight text-brand-dark sm:text-4xl">
            What each test detects, and when to test
          </h2>
          <p className="text-base leading-relaxed text-slate-600">{STD_TEST_DETECT_INTRO}</p>
        </div>
        <GuideTable
          caption="Infections, what they are, and the usual sample"
          headers={['Infection', 'What it is', 'Usual sample']}
          rows={STD_TEST_INFECTIONS}
        />
        <div className="max-w-3xl space-y-3 pt-4">
          <h3 className="text-2xl font-black tracking-tight text-brand-dark">Testing windows</h3>
          <p className="text-base leading-relaxed text-slate-600">{STD_TEST_WINDOWS_INTRO}</p>
        </div>
        <GuideTable
          caption="Approximate testing window after exposure"
          headers={['Infection', 'Approximate window after exposure']}
          rows={STD_TEST_WINDOWS}
          tone="mist"
        />
        <p className="max-w-3xl text-base leading-relaxed text-slate-600">{STD_TEST_WINDOW_NOTE}</p>
      </div>
    </section>

    <section id="results" className="scroll-mt-28 bg-[#F5F8FA] px-6 py-20 lg:px-10">
      <div className="mx-auto max-w-7xl space-y-10">
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-brand-accent">After the test</p>
          <h2 className="text-3xl font-black tracking-tight text-brand-dark sm:text-4xl">
            Your results, limitations and privacy
          </h2>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-black text-brand-dark">Understanding your results</h3>
          <div className="grid gap-4 lg:grid-cols-3">
            {STD_TEST_RESULTS.map(([label, text]) => (
              <article key={label} className="rounded-[28px] bg-white p-6 shadow-[0_14px_40px_rgba(0,61,77,0.06)]">
                <h4 className="text-lg font-black text-brand-accent">{label}</h4>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="rounded-[28px] bg-brand-dark p-6 text-white sm:p-8">
          <h3 className="text-xl font-black">Please note: benefits and limitations</h3>
          <ul className="mt-5 space-y-3">
            {STD_TEST_LIMITS.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-relaxed text-white/80">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-accent-light" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-black text-brand-dark">Home collection or a clinic visit: what suits you</h3>
          <GuideTable
            caption="Home collection compared with a clinic visit"
            headers={['Factor', 'Home collection', 'Clinic visit']}
            rows={STD_TEST_SETTINGS}
          />
          <p className="max-w-3xl text-base leading-relaxed text-slate-600">
            If you have symptoms that need an examination,{' '}
            <Link to="/services/doctor-on-call" className="font-black text-brand-accent">
              our doctor
            </Link>{' '}
            can advise whether a home visit or an in-person assessment is more suitable.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-black text-brand-dark">Privacy</h3>
          <ul className="grid gap-4 lg:grid-cols-3">
            <li className="rounded-[28px] bg-white p-6 text-sm leading-relaxed text-slate-600 shadow-[0_14px_40px_rgba(0,61,77,0.06)]">
              Results are shared only with you and the reviewing doctor.
            </li>
            <li className="rounded-[28px] bg-white p-6 text-sm leading-relaxed text-slate-600 shadow-[0_14px_40px_rgba(0,61,77,0.06)]">
              We ask only for the details needed to book and collect your sample.
            </li>
            <li className="rounded-[28px] bg-white p-6 text-sm leading-relaxed text-slate-600 shadow-[0_14px_40px_rgba(0,61,77,0.06)]">
              Your health information is protected as described in our{' '}
              <Link to="/legal/privacy-policy" className="font-black text-brand-accent">
                privacy policy
              </Link>
              . We do not sell, rent, or trade it.
            </li>
          </ul>
        </div>
      </div>
    </section>

    <section id="why-sims" className="scroll-mt-28 bg-white px-6 py-20 lg:px-10">
      <div className="mx-auto max-w-7xl space-y-10">
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-brand-accent">Why SIMS</p>
          <h2 className="text-3xl font-black tracking-tight text-brand-dark sm:text-4xl">
            Why book with SIMS Home Healthcare
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {WHY.map(({ icon: Icon, title, text }) => (
            <article key={title} className="rounded-[28px] bg-[#F5F8FA] p-6">
              <Icon className="text-brand-accent" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-black text-brand-dark">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {title === 'Doctor review included' ? (
                  <>
                    A licensed doctor reviews every report, and follow-up care can be arranged through our{' '}
                    <Link to="/services/doctor-on-call" className="font-black text-brand-accent">
                      Doctor On Call
                    </Link>{' '}
                    service.
                  </>
                ) : (
                  text
                )}
              </p>
            </article>
          ))}
        </div>
        <div className="space-y-4">
          <h3 className="text-2xl font-black text-brand-dark">Areas we cover in Dubai</h3>
          <ul className="flex flex-wrap gap-2">
            {STD_TEST_AREAS.map((area) => (
              <li key={area} className="rounded-full border border-brand-accent/25 bg-[#F5F8FA] px-4 py-2 text-sm font-bold text-brand-dark">
                {area}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>

    <ServiceDetailFAQs title="STD test at home FAQs" faqs={STD_TEST_FAQS} />

    <section className="bg-[#F5F8FA] px-6 py-16 lg:px-10">
      <div className="mx-auto max-w-7xl space-y-6">
        <h2 className="text-2xl font-black tracking-tight text-brand-dark">Related services</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {STD_TEST_INTERNAL_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-[28px] border border-slate-200 bg-white p-6 transition hover:border-brand-accent/40"
            >
              <p className="text-lg font-black text-brand-dark">{item.label}</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.text}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>

    <section className="px-6 py-20 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="overflow-hidden rounded-[40px] bg-gradient-to-r from-brand-dark via-brand-dark-mid to-brand-accent p-10 text-white sm:p-14">
          <div className="max-w-3xl space-y-6">
            <h2 className="text-3xl font-black leading-tight tracking-tight sm:text-4xl">
              Book your confidential STD test at home in Dubai.
            </h2>
            <p className="text-base leading-relaxed text-white/80">
              DHA-licensed nurse. Doctor-reviewed report. Home, hotel or office.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-2xl bg-brand-green px-6 py-4 text-sm font-black text-white"
              >
                <FaWhatsapp className="text-lg" /> WhatsApp +971 52 523 1028
              </a>
              <a
                href={`tel:${phoneTel}`}
                className="inline-flex items-center gap-3 rounded-2xl bg-white px-6 py-4 text-sm font-black text-brand-dark"
              >
                <FaPhoneAlt /> Call Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  </>
);

export default StdTestGuide;
