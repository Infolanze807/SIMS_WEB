import React from 'react';
import { Link } from 'react-router-dom';
import { FaMapMarkerAlt } from 'react-icons/fa';
import { HOME_AREAS } from '../../data/homePageContent';

const HomeWhereWeVisit = () => (
  <section className="relative w-full overflow-hidden bg-[#01262e] px-6 py-20 font-sans text-white antialiased lg:px-10 lg:py-24">
    <div className="pointer-events-none absolute top-10 left-1/3 h-[320px] w-[320px] rounded-full bg-[#25b8a7]/10 blur-[110px]" />
    <div className="relative z-10 mx-auto max-w-7xl">
      <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">Where we visit</h2>
      <p className="mt-4 max-w-3xl text-base font-medium leading-relaxed text-slate-200">
        SIMS visits homes, hotels, and offices across Dubai, including:
      </p>
      <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {HOME_AREAS.map((area) => (
          <li key={area}>
            <Link
              to="/services"
              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 text-sm font-bold text-white transition hover:border-[#25b8a7]/50 hover:bg-white/10"
            >
              <FaMapMarkerAlt className="shrink-0 text-[#4fc3c0]" size={13} aria-hidden="true" />
              {area}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default HomeWhereWeVisit;
