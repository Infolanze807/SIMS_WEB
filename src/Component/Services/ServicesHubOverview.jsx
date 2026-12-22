import React from 'react';
import { Link } from 'react-router-dom';
import {
  FaArrowRight,
  FaClipboardCheck,
  FaHeartbeat,
  FaHome,
  FaHotel,
  FaLungs,
  FaMapMarkerAlt,
  FaNotesMedical,
  FaPhoneAlt,
  FaSyringe,
  FaUserMd,
  FaVial,
  FaWhatsapp,
  FaWheelchair,
} from 'react-icons/fa';
import {
  SERVICES_HUB_AREAS,
  SERVICES_HUB_BOOKING,
  SERVICES_HUB_GUIDE,
} from '../../data/servicesHubContent';

const GUIDE_ICONS = {
  'doctor-at-home': FaUserMd,
  'doctor-on-call': FaPhoneAlt,
  'doctor-at-hotel': FaHotel,
  'lab-test-at-home': FaVial,
  'iv-therapies': FaHeartbeat,
  'physiotherapy-at-home': FaWheelchair,
  'nursing-care-at-home': FaUserMd,
  'injection-service-at-home': FaSyringe,
  'oxygen-therapy-at-home': FaLungs,
  'flu-vaccination-at-home-in-dubai': FaSyringe,
  'health-checkup-at-home': FaClipboardCheck,
  'post-surgical-care': FaNotesMedical,
  'wound-care': FaNotesMedical,
  'medication-management': FaClipboardCheck,
  'ecg-at-home': FaHeartbeat,
};

const BOOKING_ICONS = [FaPhoneAlt, FaNotesMedical, FaUserMd];

const VISIT_TYPES = [
  { label: 'Homes', icon: FaHome },
  { label: 'Hotels', icon: FaHotel },
  { label: 'Offices', icon: FaMapMarkerAlt },
];

const ServicesHubOverview = () => (
  <>
    <section className="relative w-full overflow-hidden bg-[#003d4d] px-4 py-16 font-sans text-white antialiased sm:px-6 lg:px-8 lg:py-24">
      <div className="pointer-events-none absolute -top-20 right-0 h-80 w-80 rounded-full bg-[#25b8a7]/20 blur-[100px]" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-64 w-64 rounded-full bg-white/5 blur-[80px]" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[#4fc3c0]">Quick guide</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">Which service do I need?</h2>
            <p className="mt-4 text-sm font-medium leading-relaxed text-slate-200 sm:text-base">
              Match what you need with the SIMS service that visits your home, hotel or office.
            </p>
          </div>
          <p className="text-sm font-bold text-[#4fc3c0]">{SERVICES_HUB_GUIDE.length} common needs</p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {SERVICES_HUB_GUIDE.map((item, index) => {
            const Icon = GUIDE_ICONS[item.slug] || FaNotesMedical;
            return (
              <Link
                key={item.slug}
                to={item.href}
                className="group flex h-full items-start gap-4 rounded-[28px] border border-white/10 bg-white/[0.06] p-5 shadow-[0_16px_36px_rgba(0,0,0,0.14)] transition duration-300 hover:-translate-y-1 hover:border-[#25b8a7]/55 hover:bg-white/10"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#25b8a7] text-white shadow-[0_10px_20px_rgba(37,184,167,0.28)]">
                  <Icon size={16} aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[11px] font-black uppercase tracking-[0.16em] text-[#4fc3c0]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="mt-2 block text-sm font-medium leading-relaxed text-slate-100 sm:text-base">
                    {item.need}
                  </span>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-black text-white">
                    {item.service}
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#25b8a7] text-white transition group-hover:translate-x-0.5">
                      <FaArrowRight size={10} aria-hidden="true" />
                    </span>
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>

    <section className="relative w-full overflow-hidden bg-[#F4FBFA] px-4 py-16 font-sans antialiased sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)] lg:items-start">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.18em] text-[#0f766e]">Dubai coverage</p>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-[#003d4d] sm:text-4xl lg:text-5xl">Where we visit</h2>
          <p className="mt-4 text-sm font-medium leading-relaxed text-slate-600 sm:text-base">
            SIMS visits homes, hotels and offices across Dubai.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {VISIT_TYPES.map(({ label, icon: Icon }) => (
              <span
                key={label}
                className="inline-flex items-center gap-2 rounded-full border border-[#d7ece9] bg-white px-4 py-2 text-sm font-black text-[#003d4d] shadow-[0_8px_20px_rgba(0,61,77,0.05)]"
              >
                <Icon className="text-[#25b8a7]" size={13} aria-hidden="true" />
                {label}
              </span>
            ))}
          </div>
        </div>

        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {SERVICES_HUB_AREAS.map((item) => (
            <li
              key={item.area}
              className="rounded-[22px] border border-[#d7ece9] bg-white px-4 py-4 shadow-[0_10px_24px_rgba(0,61,77,0.05)]"
            >
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#003d4d] text-[#4fc3c0]">
                  <FaMapMarkerAlt size={13} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-black text-[#003d4d] sm:text-base">{item.area}</p>
                  <p className="mt-1 text-xs font-medium leading-relaxed text-slate-600 sm:text-sm">{item.line}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section className="relative w-full overflow-hidden bg-[#01262e] px-4 py-16 pb-28 font-sans text-white antialiased sm:px-6 lg:px-8 lg:py-24">
      <div className="pointer-events-none absolute top-8 left-1/4 h-72 w-72 rounded-full bg-[#25b8a7]/10 blur-[100px]" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-12 max-w-2xl">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-[#4fc3c0]">Simple steps</p>
          <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">How booking works</h2>
        </div>

        <ol className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {SERVICES_HUB_BOOKING.map((step, index) => {
            const Icon = BOOKING_ICONS[index];
            return (
              <li
                key={step}
                className="relative rounded-[28px] border border-white/10 bg-[#08343d] p-6 shadow-[0_18px_40px_rgba(0,0,0,0.18)]"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#25b8a7] text-xl font-black text-white shadow-[0_10px_24px_rgba(37,184,167,0.28)]">
                    {index + 1}
                  </span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-[#003d4d] text-[#4fc3c0]">
                    <Icon size={16} aria-hidden="true" />
                  </span>
                </div>
                <p className="mt-6 text-lg font-black leading-snug text-white sm:text-xl">{step}</p>
              </li>
            );
          })}
        </ol>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href="tel:+971525231028"
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-sm font-black text-[#003d4d] shadow-[0_10px_24px_rgba(0,0,0,0.18)]"
          >
            <FaPhoneAlt aria-hidden="true" /> Call +971 52 523 1028
          </a>
          <a
            href="https://wa.me/971525231028"
            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-black text-white"
          >
            <FaWhatsapp aria-hidden="true" /> WhatsApp us
          </a>
        </div>
      </div>
    </section>
  </>
);

export default ServicesHubOverview;
