import React from 'react';
import AnimateInView from '../AnimateInView';

const ServiceDetailFees = ({ title, paragraphs = [] }) => {
  if (!title) return null;

  return (
    <section className="w-full bg-white px-6 py-20 font-sans antialiased lg:px-10">
      <AnimateInView animateOnMount className="mx-auto max-w-4xl space-y-5">
        <h2 className="text-3xl font-black leading-tight tracking-tight text-brand-dark sm:text-4xl">
          {title}
        </h2>
        {paragraphs.map((paragraph) => (
          <p key={paragraph} className="text-base font-medium leading-relaxed text-slate-600">
            {paragraph}
          </p>
        ))}
      </AnimateInView>
    </section>
  );
};

export default ServiceDetailFees;
