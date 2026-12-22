import React from 'react';
import { Link } from 'react-router-dom';
import { FaShieldAlt, FaStar } from 'react-icons/fa';
import { HOME_WHY_FACTS } from '../../data/homePageContent';
import { GOOGLE_PROFILE_URL, GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from '../../data/googleReviews';
import { DHA_LICENSE_NO } from '../../seo/site';

const FACT_ICONS = [FaShieldAlt, FaStar];

const HomeWhyPatientsChoose = () => (
  <section className="w-full bg-[#F4FBFA] px-6 py-20 font-sans antialiased lg:px-10 lg:py-24">
    <div className="mx-auto max-w-7xl">
      <h2 className="text-3xl font-black tracking-tight text-[#003d4d] sm:text-4xl lg:text-5xl">
        Why patients choose SIMS
      </h2>

      <ul className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
        {HOME_WHY_FACTS.map((fact, index) => {
          const Icon = FACT_ICONS[index];
          return (
            <li
              key={fact}
              className="flex gap-4 rounded-[28px] border border-[#d7ece9] bg-white p-6 shadow-[0_16px_40px_rgba(0,61,77,0.06)]"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#003d4d] text-[#4fc3c0]">
                <Icon size={18} aria-hidden="true" />
              </span>
              <div>
                <p className="text-2xl font-black text-[#003d4d]">
                  {index === 0 ? `DHA ${DHA_LICENSE_NO}` : `${GOOGLE_RATING.toFixed(1)} / 5`}
                </p>
                <p className="mt-2 text-sm font-medium leading-relaxed text-slate-600">{fact}</p>
                {index === 1 ? (
                  <a
                    href={GOOGLE_PROFILE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex text-sm font-black text-[#0f766e] underline underline-offset-4"
                  >
                    {GOOGLE_REVIEW_COUNT} Google reviews
                  </a>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>

      <p className="mt-6 text-base font-medium leading-relaxed text-slate-600">
        Read{' '}
        <Link to="/about" className="font-black text-[#003d4d] underline underline-offset-4">
          about SIMS and our DHA licence
        </Link>
        .
      </p>
    </div>
  </section>
);

export default HomeWhyPatientsChoose;
