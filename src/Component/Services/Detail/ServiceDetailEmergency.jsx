import React from 'react';
import AnimateInView from '../AnimateInView';

const ServiceDetailEmergency = ({ title, intro, items = [] }) => {
  if (!title) return null;

  return (
    <section className="w-full bg-white px-6 py-20 font-sans antialiased lg:px-10">
      <AnimateInView animateOnMount className="mx-auto max-w-4xl space-y-6">
        <h2 className="text-3xl font-black leading-tight tracking-tight text-brand-dark sm:text-4xl">
          {title}
        </h2>
        {intro && <p className="text-base font-medium leading-relaxed text-slate-600">{intro}</p>}
        <ul className="grid gap-3 sm:grid-cols-2">
          {items.map((item) => (
            <li
              key={item}
              className="rounded-2xl border border-slate-100 bg-[#FAFBFD] px-4 py-3 text-sm font-bold text-brand-dark"
            >
              {item}
            </li>
          ))}
        </ul>
      </AnimateInView>
    </section>
  );
};

export default ServiceDetailEmergency;
