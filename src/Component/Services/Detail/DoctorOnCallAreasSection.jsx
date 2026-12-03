import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import AnimateInView from '../AnimateInView';
import { doctorOnCallAreas, areaPath } from '../../../data/doctorOnCallAreas';

// Bento layout: first tile is a large feature, the rest fill around it.
const tileSpan = (i) => {
  if (i === 0) return 'sm:col-span-2 lg:col-span-2 lg:row-span-2 min-h-[340px] lg:min-h-0';
  if (i === 3) return 'lg:col-span-2 min-h-[220px]';
  return 'min-h-[220px]';
};

const DoctorOnCallAreasSection = () => (
  <section className="relative w-full overflow-hidden bg-brand-dark px-6 py-24 font-sans antialiased lg:px-10">
    <div className="pointer-events-none absolute -left-40 top-0 h-[480px] w-[480px] rounded-full bg-brand-accent/20 blur-[120px]" />
    <div className="pointer-events-none absolute -right-32 bottom-0 h-[420px] w-[420px] rounded-full bg-brand-accent-light/10 blur-[120px]" />

    <div className="relative mx-auto max-w-7xl space-y-14">
      <AnimateInView className="grid items-end gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.2em] text-brand-accent-light">
            <FaMapMarkerAlt /> Areas We Cover
          </span>
          <h2 className="text-3xl font-black leading-[1.1] tracking-tight text-white sm:text-5xl">
            A doctor at your door,
            <span className="block bg-gradient-to-r from-brand-accent-light to-brand-accent bg-clip-text text-transparent">
              anywhere in Dubai.
            </span>
          </h2>
        </div>
        <div className="space-y-5 lg:col-span-5">
          <p className="text-base leading-relaxed text-white/70">
            Our DHA-licensed doctors reach homes, villas, hotels and offices city-wide. Pick your
            neighbourhood for local arrival times, landmarks we serve and answers to common questions.
          </p>
          <div className="flex flex-wrap gap-3 text-xs font-bold text-white/80">
            <span className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2">
              <FaClock className="text-brand-accent-light" /> 30–45 min arrival
            </span>
            <span className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2">
              24/7 · 365 days
            </span>
          </div>
        </div>
      </AnimateInView>

      <ul className="grid auto-rows-[220px] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {doctorOnCallAreas.map((area, i) => (
          <li key={area.slug} className={tileSpan(i)}>
            <Link
              to={areaPath(area.slug)}
              className="group relative flex h-full w-full overflow-hidden rounded-[28px] ring-1 ring-white/10 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-accent"
            >
              <img
                src={area.image}
                alt={`Doctor on call in ${area.name}`}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/50 to-transparent transition-opacity duration-500 group-hover:opacity-90" />
              <span className="absolute left-5 top-5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-black tracking-widest text-white backdrop-blur-md">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="relative mt-auto flex w-full items-end justify-between gap-4 p-6">
                <div className="space-y-1">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-brand-accent-light">
                    {area.tagline}
                  </p>
                  <h3 className={`font-black leading-tight text-white ${i === 0 ? 'text-3xl sm:text-4xl' : 'text-xl'}`}>
                    {area.name}
                  </h3>
                </div>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-brand-dark transition-all duration-300 group-hover:-rotate-45 group-hover:bg-brand-accent group-hover:text-white">
                  <FaArrowRight />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default DoctorOnCallAreasSection;
