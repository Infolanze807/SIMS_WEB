import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';
import AnimateInView, { fadeUp } from '../AnimateInView';

// Questions are shown without their "1." numbering so the visible text matches the FAQPage schema.
const faqQuestionText = (question) => String(question).replace(/^\d+\.\s*/, '');

const ServiceDetailFAQs = ({ title, faqs = [], id }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id={id} className="bg-[#FAFBFD] px-6 py-24 font-sans antialiased lg:px-10">
      <div className="mx-auto max-w-4xl">
        <AnimateInView animateOnMount className="mb-12 space-y-3 text-center">
          <h2 className="text-3xl font-black text-brand-dark sm:text-4xl">{title}</h2>
          <p className="font-medium italic text-slate-500">
            Have Questions? We&apos;ve Got You Covered
          </p>
        </AnimateInView>

        <motion.div
          className="space-y-4"
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.06 } } }}
        >
          {faqs.map((item, index) => {
            const isOpen = activeIndex === index;
            return (
              <motion.div
                key={item.question}
                variants={fadeUp}
                layout
                className={`overflow-hidden rounded-3xl border transition-all duration-300 ${
                  isOpen
                    ? 'border-brand-accent/20 bg-white shadow-lg'
                    : 'border-slate-200 bg-white/70 hover:border-brand-accent/20'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 p-6 text-left"
                >
                  <span
                    className={`text-sm font-black text-brand-dark sm:text-base ${isOpen ? 'text-brand-accent' : ''}`}
                  >
                    {faqQuestionText(item.question)}
                  </span>
                  <div
                    className={`shrink-0 rounded-full p-2 ${isOpen ? 'bg-brand-accent text-white' : 'bg-slate-100 text-slate-400'}`}
                  >
                    {isOpen ? <FaChevronUp className="text-xs" /> : <FaChevronDown className="text-xs" />}
                  </div>
                </button>

                {/* Every answer stays in the HTML (the FAQPage schema mirrors them); closed ones are collapsed with CSS. */}
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                    <div className="overflow-hidden">
                      <p className="whitespace-pre-line px-6 pb-6 text-sm leading-relaxed text-slate-500">
                        {item.answerParts
                          ? item.answerParts.map((part, partIndex) =>
                              part.to ? (
                                <Link
                                  key={partIndex}
                                  to={part.to}
                                  className="font-bold text-brand-accent hover:underline"
                                >
                                  {part.text}
                                </Link>
                              ) : part.href ? (
                                <a
                                  key={partIndex}
                                  href={part.href}
                                  className="font-bold text-brand-accent hover:underline"
                                  {...(part.href.startsWith('http')
                                    ? { target: '_blank', rel: 'noopener noreferrer' }
                                    : {})}
                                >
                                  {part.text}
                                </a>
                              ) : (
                                <span key={partIndex}>{part.text}</span>
                              ),
                            )
                          : item.answer}
                      </p>
                    </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default ServiceDetailFAQs;
