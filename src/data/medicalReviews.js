import { getDoctorBySlug } from './doctors';

// Who medically reviewed each clinical page, keyed by page path.
// Fill in only reviews the client has confirmed:
//   '/services/doctor-at-home': { reviewer: 'shraddha-chandegara', reviewedDate: 'December 10, 2026' },
// reviewer is a slug from doctors.js. Pages without an entry show no review block.
export const MEDICAL_REVIEWS = {};

// Returns { doctor, reviewedDate } for a page, or null when no confirmed review exists.
export const getMedicalReview = (path) => {
  const entry = MEDICAL_REVIEWS[path];
  const doctor = entry && getDoctorBySlug(entry.reviewer);
  return doctor ? { doctor, reviewedDate: entry.reviewedDate } : null;
};

// Adds the reviewer and review date to a page's schema graph.
export const withMedicalReview = (jsonLd, review, url) => {
  if (!review || !jsonLd?.['@graph']) return jsonLd;
  const parsed = review.reviewedDate ? new Date(review.reviewedDate) : null;
  const lastReviewed = parsed && !Number.isNaN(parsed.getTime()) ? parsed.toISOString() : undefined;
  return {
    ...jsonLd,
    '@graph': [
      ...jsonLd['@graph'],
      {
        '@type': 'WebPage',
        '@id': url,
        url,
        reviewedBy: {
          '@type': 'Person',
          name: review.doctor.name,
          jobTitle: `${review.doctor.specialty}, DHA Professional License ${review.doctor.dhaLicense}`,
          url: `${new URL(url).origin}/team/${review.doctor.slug}`,
        },
        ...(lastReviewed ? { lastReviewed } : {}),
      },
    ],
  };
};
