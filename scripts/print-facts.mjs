// Prints the facts from src/seo/facts.js as a copy-paste sheet for the
// Google Business Profile and directory listings, which can't be updated automatically.
// Run: npm run facts
import { FACTS, aed } from '../src/seo/facts.js';

const price = (value) => (value == null ? 'price on enquiry' : aed(value));
const p = FACTS.prices;

console.log(`
SIMS business facts (source: src/seo/facts.js)
==============================================
Name:            ${FACTS.name}
Legal name:      ${FACTS.legalName}
Phone:           ${FACTS.phoneDisplay}
Email:           ${FACTS.email}
Website:         ${FACTS.website}
Address:         ${FACTS.address.line}
Hours:           ${FACTS.hours}
DHA licence:     ${FACTS.dhaLicense}

Google rating:   ${FACTS.rating} / 5 from ${FACTS.reviewCount} reviews
Doctor arrival:  ${FACTS.doctorArrival}

Stats (pending verification)
  Medical staff:  ${FACTS.stats.medicalStaff}
  Experience:     ${FACTS.stats.staffExperience}
  Patients:       ${FACTS.stats.patientsServed}

Prices
  Doctor home visit:      from ${price(p.doctorVisitFrom)}
  Physiotherapy basic:    ${price(p.physioBasic)} per session
  Physiotherapy advanced: ${price(p.physioAdvanced)} per session
  STD test packages:      ${price(p.stdTestFrom)} to ${price(p.stdTestTo)}
  IV drips:               ${price(p.ivDripFrom)}

Use exactly these values on the Google Business Profile and every directory listing.
`);
