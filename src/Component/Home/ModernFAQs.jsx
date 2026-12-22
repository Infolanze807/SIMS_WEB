import React, { useState } from 'react';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';
import AnimateInView from '../Services/AnimateInView';
import { HOME_PAGE_FAQS } from '../../data/homePageContent';

const ModernFAQs = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const faqs = HOME_PAGE_FAQS.map((item, index) => ({
    id: `home-${index + 1}`,
    question: `${index + 1}. ${item.question}`,
    answer: item.answer,
  }));

  return (
    <section className="relative overflow-hidden bg-[#003d4d] px-6 py-20 text-white lg:py-24">
      <div className="pointer-events-none absolute top-0 right-1/4 h-[320px] w-[320px] rounded-full bg-[#25b8a7]/10 blur-[100px]" />
      <div className="relative z-10 mx-auto max-w-4xl">
        <AnimateInView className="mb-12 text-center">
          <h2 className="mb-4 text-4xl font-extrabold text-white sm:text-5xl">Frequently asked questions</h2>
          <p className="font-medium tracking-wide text-slate-200">
            Have Questions? We&apos;ve Got You Covered — See Our FAQs Below
          </p>
        </AnimateInView>

        <div className="space-y-4">
          {faqs.map((item, index) => {
            const isOpen = activeIndex === index;
            return (
              <div
                key={item.id}
                className={`overflow-hidden rounded-3xl border transition-all duration-500 ease-in-out ${
                  isOpen
                    ? 'border-[#25b8a7]/40 bg-white shadow-[0_20px_40px_rgba(0,0,0,0.18)]'
                    : 'border-white/10 bg-white/5 hover:border-[#25b8a7]/40 hover:bg-white/10'
                }`}
              >
                <button
                  type="button"
                  id={`faq-button-${item.id}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => setActiveIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between p-6 text-left rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25b8a7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#003d4d]"
                >
                  <span className={`font-black ${isOpen ? 'text-[#0f766e]' : 'text-white'}`}>
                    {item.question}
                  </span>
                  <div
                    className={`rounded-full p-2 ${isOpen ? 'bg-[#25b8a7] text-white' : 'bg-white/10 text-white'}`}
                    aria-hidden="true"
                  >
                    {isOpen ? <FaChevronUp className="text-xs" /> : <FaChevronDown className="text-xs" />}
                  </div>
                </button>

                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    role="region"
                    aria-labelledby={`faq-button-${item.id}`}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-6 text-sm leading-relaxed text-slate-600">{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ModernFAQs;
