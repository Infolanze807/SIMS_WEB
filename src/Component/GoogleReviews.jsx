import React from 'react';
import { FaStar, FaExternalLinkAlt } from 'react-icons/fa';
import AnimateInView from './Services/AnimateInView';
import {
  GOOGLE_PROFILE_URL,
  GOOGLE_RATING,
  GOOGLE_REVIEW_COUNT,
  GOOGLE_REVIEWS,
} from '../data/googleReviews';

const GoogleMark = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" className={`${className} shrink-0`} aria-hidden="true">
    <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.44a5.51 5.51 0 0 1-2.39 3.61v3h3.86c2.26-2.08 3.58-5.15 3.58-8.64z" />
    <path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.95-2.91l-3.86-3a7.18 7.18 0 0 1-10.69-3.77H1.42v3.09A12 12 0 0 0 12 24z" />
    <path fill="#FBBC05" d="M5.4 14.32a7.2 7.2 0 0 1 0-4.64V6.59H1.42a12 12 0 0 0 0 10.82l3.98-3.09z" />
    <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.44-3.44C17.95 1.14 15.24 0 12 0 7.31 0 3.19 2.69 1.42 6.59l3.98 3.09A7.2 7.2 0 0 1 12 4.75z" />
  </svg>
);

const Stars = ({ rating, size = 'text-sm' }) => (
  <span className="inline-flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
    {Array.from({ length: 5 }, (_, i) => (
      <FaStar key={i} className={`${size} ${i < Math.round(rating) ? 'text-[#fbbc04]' : 'text-slate-200'}`} />
    ))}
  </span>
);

const initialsOf = (name = '') =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');

const GoogleReviews = () => {
  const reviews = GOOGLE_REVIEWS.slice(0, 6);

  return (
    <section className="w-full bg-white px-6 py-24 font-sans antialiased lg:px-10">
      <div className="mx-auto max-w-7xl space-y-12">
        <AnimateInView className="mx-auto max-w-2xl space-y-5 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#25b8a7]/10 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-[#25b8a7]">
            <GoogleMark className="h-3.5 w-3.5" /> Google Reviews
          </div>
          <h2 className="text-4xl font-black leading-none tracking-tight text-[#003d4d] sm:text-5xl">
            What Patients Say{' '}
            <span className="bg-gradient-to-r from-[#25b8a7] to-[#0a5568] bg-clip-text text-transparent">on Google</span>
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-3 text-[#202124]">
            <span className="text-3xl font-black">{GOOGLE_RATING.toFixed(1)}</span>
            <Stars rating={GOOGLE_RATING} size="text-lg" />
            <span className="text-sm font-medium text-slate-500">based on {GOOGLE_REVIEW_COUNT} Google reviews</span>
          </div>
        </AnimateInView>

        {reviews.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review, index) => (
              <article
                key={`${review.name}-${index}`}
                className="flex flex-col gap-4 rounded-3xl border border-slate-100 bg-[#FAFBFD] p-6 shadow-[0_10px_30px_rgba(0,61,77,0.04)] transition hover:bg-white hover:shadow-[0_20px_40px_rgba(0,61,77,0.08)]"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-tr from-[#003d4d] to-[#0a5568] text-sm font-black text-white">
                      {initialsOf(review.name)}
                    </div>
                    <div className="text-left">
                      <h3 className="text-sm font-black text-[#003d4d]">{review.name}</h3>
                      {review.date && <p className="text-[11px] font-medium text-slate-400">{review.date}</p>}
                    </div>
                  </div>
                  <GoogleMark />
                </div>
                <Stars rating={review.rating ?? 5} />
                <p className="flex-1 whitespace-pre-line text-sm leading-relaxed text-slate-600">{review.text}</p>
                <p className="text-[11px] font-semibold text-slate-400">Posted on Google</p>
              </article>
            ))}
          </div>
        )}

        <div className="flex flex-wrap justify-center gap-3">
          <a
            href={GOOGLE_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#003d4d] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#0a5568]"
          >
            Read all {GOOGLE_REVIEW_COUNT} reviews on Google <FaExternalLinkAlt className="text-[10px]" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default GoogleReviews;
