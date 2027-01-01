import React, { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import {
  FaPhoneAlt, FaWhatsapp, FaClock, FaShieldAlt, FaFilePrescription, FaBuilding, FaHotel,
  FaParking, FaCheck, FaExclamationTriangle, FaPlus, FaMinus, FaArrowRight, FaMapMarkerAlt, FaChevronRight, FaHome, FaMapMarkedAlt, FaTimes,
} from 'react-icons/fa';
import Seo from '../Component/Seo';
import AnimateInView from '../Component/Services/AnimateInView';
import {
  getAreaBySlug, doctorOnCallAreas, areaPath, TREATS,
  AREA_PHONE_DISPLAY, AREA_PHONE_TEL, AREA_WHATSAPP,
} from '../data/doctorOnCallAreas';
import { absoluteUrl, servicePageJsonLd, DHA_LICENSE_NO } from '../seo/site';
import MedicalReviewBlock from '../Component/MedicalReviewBlock';
import ServiceQuickFacts from '../Component/Services/Detail/ServiceQuickFacts';
import { getMedicalReview, withMedicalReview } from '../data/medicalReviews';

const GROUP_ICONS = { building: FaBuilding, hotel: FaHotel, villa: FaHome, map: FaMapMarkedAlt };

const CallButtons = ({ light = false }) => (
  <div className="flex flex-wrap gap-3">
    <a
      href={`tel:${AREA_PHONE_TEL}`}
      className={`inline-flex items-center gap-3 rounded-2xl px-6 py-4 text-sm font-black shadow-lg transition hover:-translate-y-0.5 ${
        light ? 'bg-white text-brand-dark' : 'bg-brand-accent text-white'
      }`}
    >
      <FaPhoneAlt /> Call {AREA_PHONE_DISPLAY}
    </a>
    <a
      href={AREA_WHATSAPP}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-3 rounded-2xl bg-brand-green px-6 py-4 text-sm font-black text-white shadow-lg transition hover:-translate-y-0.5"
    >
      <FaWhatsapp className="text-lg" /> WhatsApp
    </a>
  </div>
);

const Faq = ({ item, open, onToggle }) => (
  <div className={`rounded-3xl border transition-colors ${open ? 'border-brand-accent/40 bg-white shadow-[0_18px_40px_rgba(0,61,77,0.08)]' : 'border-slate-200 bg-white/60'}`}>
    <button type="button" onClick={onToggle} className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left" aria-expanded={open}>
      <span className="text-base font-bold text-brand-dark">{item.question}</span>
      <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${open ? 'bg-brand-accent text-white' : 'bg-slate-100 text-brand-dark'}`}>
        {open ? <FaMinus size={12} /> : <FaPlus size={12} />}
      </span>
    </button>
    <p hidden={!open} className="px-6 pb-6 text-sm leading-relaxed text-slate-600">{item.answer}</p>
  </div>
);

const DoctorOnCallArea = ({ slug }) => {
  const area = getAreaBySlug(slug);
  const [openFaq, setOpenFaq] = useState(0);
  if (!area) return <Navigate to="/services/doctor-on-call" replace />;

  const path = areaPath(area.slug);
  const review = getMedicalReview(path);
  const others = doctorOnCallAreas.filter((a) => a.slug !== area.slug);

  return (
    <div key={area.slug} className="font-sans antialiased">
      <Seo
        title={area.metaTitle}
        description={area.metaDescription}
        path={path}
        jsonLd={withMedicalReview(
          servicePageJsonLd({ name: area.heading, description: area.metaDescription, path, faqs: area.faqs }),
          review,
          absoluteUrl(path),
        )}
      />

      {/* HERO */}
      <section className="relative isolate min-h-[640px] overflow-hidden bg-brand-dark">
        <img src={area.image} alt={area.imageAlt || `${area.name}, Dubai skyline`} className="absolute inset-0 -z-10 h-full w-full object-cover" fetchPriority="high" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-dark via-brand-dark/85 to-brand-dark/20" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-brand-dark to-transparent" />

        <div className="mx-auto grid max-w-7xl gap-12 px-6 pb-24 pt-32 lg:grid-cols-12 lg:px-10">
          <div className="space-y-7 lg:col-span-7">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-semibold text-white/60">
              <Link to="/" className="hover:text-white">Home</Link><FaChevronRight size={8} />
              <Link to="/services" className="hover:text-white">Services</Link><FaChevronRight size={8} />
              <Link to="/services/doctor-on-call" className="hover:text-white">Doctor on Call</Link><FaChevronRight size={8} />
              <span className="text-brand-accent-light">{area.shortName || area.name}</span>
            </nav>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.2em] text-white backdrop-blur">
              <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-green opacity-75" /><span className="relative inline-flex h-2 w-2 rounded-full bg-brand-green" /></span>
              Doctors available now
            </span>
            <h1 className="text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-6xl">{area.heading}</h1>
            <p className="max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">{area.intro}</p>
            <CallButtons />
          </div>

          <div className="lg:col-span-5 lg:self-end">
            <div className="grid grid-cols-3 gap-3 rounded-[32px] border border-white/15 bg-white/10 p-3 backdrop-blur-xl">
              {[
                { icon: FaClock, v: '30–45', l: 'min arrival' },
                { icon: FaShieldAlt, v: 'DHA', l: 'licensed doctors' },
                { icon: FaFilePrescription, v: 'e-Rx', l: 'digital prescription' },
              ].map(({ icon: Icon, v, l }) => (
                <div key={l} className="rounded-3xl bg-white/10 p-4 text-center text-white">
                  <Icon className="mx-auto mb-2 text-brand-accent-light" />
                  <p className="text-xl font-black">{v}</p>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-white/60">{l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DIRECT ANSWER */}
      <section aria-labelledby="area-answer-title" className="bg-white px-6 pt-12 lg:px-10">
        <div className="mx-auto max-w-4xl rounded-3xl border border-brand-accent/30 bg-[#F5F8FA] p-6">
          <h2 id="area-answer-title" className="mb-2 text-xl font-black text-brand-dark sm:text-2xl">
            Can I get a doctor at home in {area.shortName || area.name}?
          </h2>
          <p className="leading-relaxed text-slate-600">
            Yes. SIMS Home Healthcare sends a DHA-licensed doctor to homes, hotels and offices in {area.shortName || area.name} 24 hours a day,
            usually within 30–45 minutes. Call or WhatsApp {AREA_PHONE_DISPLAY} to book. SIMS is not an emergency service: for emergencies call 998.
          </p>
        </div>
      </section>
      <ServiceQuickFacts
        slug="doctor-on-call"
        what={`Doctor on call in ${area.shortName || area.name}`}
        overrides={{ arrival: '30–45 minutes' }}
      />
      <MedicalReviewBlock review={review} />

      {/* COVERAGE */}
      <section className="bg-[#F5F8FA] px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl space-y-12">
          <AnimateInView className="max-w-3xl space-y-4">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-brand-accent">Hyper-local dispatch</p>
            <h2 className="text-3xl font-black tracking-tight text-brand-dark sm:text-4xl">
              Coverage &amp; dispatch logistics in {area.shortName || area.name}
            </h2>
            <p className="text-base leading-relaxed text-slate-600">{area.dispatch}</p>
          </AnimateInView>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {area.groups.map(({ icon, title, items }) => {
              const Icon = GROUP_ICONS[icon] || FaBuilding;
              return (
                <AnimateInView key={title} className="rounded-[32px] bg-white p-8 shadow-[0_14px_40px_rgba(0,61,77,0.06)]">
                  <div className="mb-6 flex items-center gap-3">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-accent/10 text-brand-accent"><Icon /></span>
                    <h3 className="text-lg font-black text-brand-dark">{title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {items.map((x) => (
                      <span key={x} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700">{x}</span>
                    ))}
                  </div>
                </AnimateInView>
              );
            })}
            <AnimateInView className={`relative overflow-hidden rounded-[32px] bg-gradient-to-br from-brand-dark to-brand-dark-mid p-8 text-white ${area.groups.length === 3 ? 'md:col-span-2 lg:col-span-3' : ''}`}>
              <FaParking className="absolute -right-6 -top-6 text-[140px] text-white/5" />
              <span className="mb-6 grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-brand-accent-light"><FaParking /></span>
              <h3 className="mb-3 text-lg font-black">Access &amp; parking tip</h3>
              <p className="relative text-sm leading-relaxed text-white/75">{area.accessTip}</p>
            </AnimateInView>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-white px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <AnimateInView className="mb-14 text-center">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-brand-accent">How it works</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-brand-dark sm:text-4xl">From call to care in three steps</h2>
          </AnimateInView>
          <ol className="relative grid gap-8 md:grid-cols-3">
            <div className="absolute left-[16%] right-[16%] top-8 hidden h-px border-t-2 border-dashed border-brand-accent/30 md:block" />
            {area.steps.map((s, i) => (
              <AnimateInView as="li" key={s.title} delay={i * 0.1} className="relative text-center">
                <span className="relative mx-auto mb-6 grid h-16 w-16 place-items-center rounded-full bg-brand-dark text-xl font-black text-white ring-8 ring-brand-accent/10">{i + 1}</span>
                <h3 className="mb-2 text-lg font-black text-brand-dark">{s.title}</h3>
                <p className="mx-auto max-w-xs text-sm leading-relaxed text-slate-600">{s.text}</p>
              </AnimateInView>
            ))}
          </ol>
        </div>
      </section>

      {/* WHAT WE TREAT */}
      <section className="bg-[#F5F8FA] px-6 py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12">
          <AnimateInView className="space-y-4 lg:col-span-5">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-brand-accent">What we treat</p>
            <h2 className="text-3xl font-black tracking-tight text-brand-dark sm:text-4xl">Acute, non-emergency care at your bedside</h2>
            <div className="mt-8 rounded-[28px] border border-red-200 bg-red-50 p-6">
              <p className="mb-2 flex items-center gap-2 text-sm font-black text-red-700"><FaExclamationTriangle /> Emergency medical disclaimer</p>
              <p className="text-sm leading-relaxed text-red-800/80">
                For a life-threatening emergency—severe chest pain, sudden numbness or weakness, difficulty breathing,
                major trauma or profuse bleeding—call <a href="tel:999" className="font-black underline">999</a> for
                Dubai Ambulance or go to the nearest emergency hospital.
              </p>
            </div>
          </AnimateInView>
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {TREATS.map((t, i) => (
              <AnimateInView as="li" key={t} delay={i * 0.05} className="flex gap-4 rounded-3xl bg-white p-5 shadow-[0_10px_30px_rgba(0,61,77,0.05)]">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-accent text-xs text-white"><FaCheck /></span>
                <span className="text-sm font-semibold leading-relaxed text-slate-700">{t}</span>
              </AnimateInView>
            ))}
          </ul>
        </div>
      </section>

      {/* COMPARISON */}
      {area.comparison && (
        <section className="bg-white px-6 py-24 lg:px-10">
          <div className="mx-auto max-w-6xl">
            <AnimateInView className="mb-12 text-center">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-brand-accent">Why home care</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-brand-dark sm:text-4xl">SIMS Home Healthcare vs. Hospital ER / Walk-In Clinic</h2>
            </AnimateInView>
            <div className="overflow-hidden rounded-[32px] border border-slate-200 shadow-[0_18px_50px_rgba(0,61,77,0.07)]">
              <div className="hidden grid-cols-[1fr_1.4fr_1.4fr] bg-slate-50 text-xs font-black uppercase tracking-widest md:grid">
                <div className="p-5 text-slate-500">Feature</div>
                <div className="bg-brand-dark p-5 text-white">SIMS Home Healthcare</div>
                <div className="p-5 text-slate-500">Hospital ER / Walk-In Clinic</div>
              </div>
              {area.comparison.map((r) => (
                <div key={r.feature} className="grid border-t border-slate-200 md:grid-cols-[1fr_1.4fr_1.4fr]">
                  <div className="p-5 text-sm font-black text-brand-dark">{r.feature}</div>
                  <div className="flex gap-3 bg-brand-accent/5 p-5 text-sm font-semibold text-slate-700">
                    <FaCheck className="mt-1 shrink-0 text-brand-accent" /> {r.sims}
                  </div>
                  <div className="flex gap-3 p-5 text-sm text-slate-500">
                    <FaTimes className="mt-1 shrink-0 text-red-400" /> {r.er}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="bg-white px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-4xl">
          <AnimateInView className="mb-10 text-center">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-brand-accent">FAQs</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-brand-dark sm:text-4xl">Frequently asked questions</h2>
          </AnimateInView>
          <div className="space-y-4">
            {area.faqs.map((f, i) => (
              <Faq key={f.question} item={f} open={openFaq === i} onToggle={() => setOpenFaq(openFaq === i ? -1 : i)} />
            ))}
          </div>
        </div>
      </section>

      {/* OTHER AREAS */}
      <section className="bg-brand-dark px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-brand-accent-light">Other areas we serve</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">24/7 doctor on call across Dubai</h2>
            </div>
            <Link to="/services/doctor-on-call" className="inline-flex items-center gap-2 rounded-2xl border border-white/20 px-5 py-3 text-sm font-bold text-white hover:bg-white/10">
              Main Doctor on Call Dubai page <FaArrowRight />
            </Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((a) => (
              <li key={a.slug}>
                <Link to={areaPath(a.slug)} className="group flex items-center gap-4 rounded-3xl bg-white/5 p-3 ring-1 ring-white/10 transition hover:bg-white/10">
                  <img src={a.image} alt={`Doctor on call in ${a.name}`} loading="lazy" className="h-16 w-16 rounded-2xl object-cover" />
                  <span className="flex-1 text-sm font-bold text-white">{a.shortName || a.name}</span>
                  <FaArrowRight className="mr-2 text-brand-accent-light transition group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA / NAP */}
      <section className="bg-white px-6 py-20 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-10 overflow-hidden rounded-[40px] bg-gradient-to-r from-brand-dark via-brand-dark-mid to-brand-accent p-10 text-white sm:p-14 lg:grid-cols-2">
          <div className="space-y-5">
            <h2 className="text-2xl font-black leading-tight sm:text-3xl">Feeling unwell in {area.shortName || area.name}? A doctor can be with you shortly.</h2>
            <CallButtons light />
          </div>
          <address className="space-y-2 text-sm not-italic text-white/80 lg:justify-self-end">
            <p className="text-base font-black text-white">SIMS Home Healthcare</p>
            <p className="flex gap-2"><FaMapMarkerAlt className="mt-1 shrink-0" /> AB Center, 207 Sheikh Zayed Rd, Al Barsha First, Dubai, UAE</p>
            <p>Phone &amp; WhatsApp: {AREA_PHONE_DISPLAY}</p>
            <p>Email: <a href="mailto:connect@simshomehealthcare.ae" className="underline">connect@simshomehealthcare.ae</a></p>
            <p>DHA Facility License: {DHA_LICENSE_NO}</p>
          </address>
        </div>
      </section>
    </div>
  );
};

export default DoctorOnCallArea;
