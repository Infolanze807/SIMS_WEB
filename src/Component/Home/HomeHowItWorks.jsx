import React from 'react';
import { FaPhoneAlt, FaRegClock, FaUserMd } from 'react-icons/fa';
import { HOME_HOW_IT_WORKS } from '../../data/homePageContent';

const STEP_ICONS = [FaPhoneAlt, FaRegClock, FaUserMd];

const HomeHowItWorks = () => (
  <section className="relative w-full overflow-hidden bg-[#003d4d] px-6 py-20 font-sans text-white antialiased lg:px-10 lg:py-24">
    <div className="pointer-events-none absolute top-0 right-1/4 h-[360px] w-[360px] rounded-full bg-[#25b8a7]/10 blur-[100px]" />
    <div className="pointer-events-none absolute bottom-0 left-10 h-[260px] w-[260px] rounded-full bg-white/5 blur-[80px]" />

    <div className="relative z-10 mx-auto max-w-7xl">
      <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">How it works</h2>

      <ol className="relative mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="pointer-events-none absolute top-10 right-[16%] left-[16%] hidden h-px bg-gradient-to-r from-[#25b8a7]/0 via-[#25b8a7]/50 to-[#25b8a7]/0 md:block" />
        {HOME_HOW_IT_WORKS.map((step, index) => {
          const Icon = STEP_ICONS[index];
          return (
            <li
              key={step}
              className="relative rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-[0_18px_40px_rgba(0,0,0,0.18)] backdrop-blur-sm"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#25b8a7] text-lg font-black text-white">
                  {index + 1}
                </span>
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-[#01262e] text-[#4fc3c0]">
                  <Icon size={16} aria-hidden="true" />
                </span>
              </div>
              <p className="mt-6 text-xl font-black text-white">{step}</p>
            </li>
          );
        })}
      </ol>
    </div>
  </section>
);

export default HomeHowItWorks;
