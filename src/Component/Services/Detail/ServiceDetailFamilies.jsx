import React from 'react';
import { Link } from 'react-router-dom';
import AnimateInView from '../AnimateInView';

const ServiceDetailFamilies = ({ title, description, paragraphs = [], eyebrow = 'Where We Visit' }) => {
  if (!title && !description && !paragraphs.length) return null;

  return (
    <section className="w-full bg-white px-6 py-24 font-sans antialiased lg:px-10">
      <AnimateInView animateOnMount className="mx-auto max-w-4xl space-y-5 text-center">
        {eyebrow ? (
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-accent/10 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-brand-accent">
            {eyebrow}
          </span>
        ) : null}
        <h2 className="text-3xl font-black leading-tight tracking-tight text-brand-dark sm:text-4xl">
          {title}
        </h2>
        {description && (
          <p className="text-base font-medium leading-relaxed text-slate-600 sm:text-lg">{description}</p>
        )}
        {paragraphs.map((paragraph, index) => (
          <p key={index} className="text-base font-medium leading-relaxed text-slate-600 sm:text-lg">
            {typeof paragraph === 'string'
              ? paragraph
              : paragraph.parts?.map((part, partIndex) =>
                  part.to ? (
                    <Link
                      key={`${part.to}-${partIndex}`}
                      to={part.to}
                      className="font-black text-brand-dark underline underline-offset-4"
                    >
                      {part.text}
                    </Link>
                  ) : (
                    <span key={`${part.text}-${partIndex}`}>{part.text}</span>
                  ),
                )}
          </p>
        ))}
      </AnimateInView>
    </section>
  );
};

export default ServiceDetailFamilies;
