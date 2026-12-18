// Real reviews from the SIMS Home Healthcare Google Business Profile.
// Copy them exactly as posted on Google (do not edit the wording) and keep the
// reviewer's name as Google shows it. Update the rating and count when they change.
//
// Shape of each review:
//   { name: 'Reviewer Name', rating: 5, date: 'October 2026', text: 'Review text as posted…' }
// Use \n inside text for a line break.

// Rating, count and profile URL come from src/seo/facts.js: change them there.
import { FACTS } from '../seo/facts.js';

export const GOOGLE_RATING = FACTS.rating;
export const GOOGLE_REVIEW_COUNT = FACTS.reviewCount;
export const GOOGLE_PROFILE_URL = FACTS.googleProfileUrl;

export const GOOGLE_REVIEWS = [
  {
    name: 'Michelle and Carmen Bieri',
    rating: 5,
    text:
      'Absolutely amazing experience with Sims Healthcare! I booked an at-home blood test, and the whole process was incredibly smooth, professional, and convenient. The team came directly to my home in Business Bay, Dubai, and everyone was so friendly, kind, and professional. They made the entire experience super comfortable and stress-free!\n\n' +
      'Honestly, having a blood test done in the comfort of your own home is such a game changer, especially in Dubai! I would 100% use their services again and can highly recommend them to anyone looking for a convenient and reliable healthcare service. Thank you for the wonderful experience!',
  },
  {
    name: 'Karina',
    rating: 5,
    text: 'I had a great experience with the IV drip service. The team was professional, friendly, and made the whole process very comfortable. I felt refreshed afterwards. Highly recommend😊',
  },
  {
    name: 'Radhikka B',
    rating: 5,
    text:
      'It was a great experience. Very well qualified staff with gentle touch. Doctor consultation was also very good. She explained everything in detail. I was relaxing at my home and nothing to worry about going to the clinic, getting stuck in the traffic or whatever.\n' +
      'All at the comfort of my home.',
  },
];
