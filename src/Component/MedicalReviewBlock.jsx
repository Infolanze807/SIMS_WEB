import { Link } from 'react-router-dom';
import { clinicianPath } from '../data/doctors';

// "Medically reviewed by [name, licence, date]" for a clinical page. Renders
// nothing until the page has a confirmed review in data/medicalReviews.js.
const MedicalReviewBlock = ({ review }) => {
  if (!review) return null;
  const { doctor, reviewedDate } = review;
  return (
    <aside aria-label="Medical review" className="bg-white px-6 py-6 lg:px-10">
      <p className="mx-auto max-w-4xl rounded-2xl border border-brand-accent/30 bg-[#F5F8FA] px-5 py-4 text-sm text-slate-600">
        <span className="font-bold text-brand-dark">Medically reviewed by </span>
        <Link to={clinicianPath(doctor)} className="font-bold text-brand-accent hover:underline">
          {doctor.name}
        </Link>
        , {doctor.specialty}, DHA Professional License {doctor.dhaLicense}
        {reviewedDate ? `, on ${reviewedDate}` : ''}.
      </p>
    </aside>
  );
};

export default MedicalReviewBlock;
