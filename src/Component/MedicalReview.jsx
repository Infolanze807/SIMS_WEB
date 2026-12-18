import { Link } from 'react-router-dom';
import { MEDICAL_REVIEWER, getDoctorsForService, teamPath } from '../data/doctors';

// "Medically reviewed by" block for clinical pages (Task 14). The reviewer is the Medical
// Director, per the published medical review policy on the About page. When a service slug is
// given, the clinicians who provide that service are listed with links to their profiles.
const MedicalReview = ({ date, serviceSlug, className = '' }) => {
  const clinicians = serviceSlug ? getDoctorsForService(serviceSlug) : [];

  return (
    <aside className={`mx-auto max-w-7xl px-6 lg:px-10 ${className}`} aria-label="Medical review">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
        <p>
          <span className="font-black text-brand-dark">Medically reviewed by </span>
          <Link to={teamPath(MEDICAL_REVIEWER.id)} className="font-bold text-brand-accent hover:underline">
            {MEDICAL_REVIEWER.name}
          </Link>
          {`, ${MEDICAL_REVIEWER.specialty}, DHA licence ${MEDICAL_REVIEWER.dhaLicense}`}
          {date ? ` · ${date}` : ''}
        </p>
        {clinicians.length > 0 && (
          <p className="mt-2">
            <span className="font-black text-brand-dark">Care provided by </span>
            {clinicians.map((doctor, index) => (
              <span key={doctor.id}>
                {index > 0 ? ', ' : ''}
                <Link to={teamPath(doctor.id)} className="font-bold text-brand-accent hover:underline">
                  {doctor.name}
                </Link>
                {` (${doctor.specialty}, DHA ${doctor.dhaLicense})`}
              </span>
            ))}
          </p>
        )}
        <p className="mt-2 font-semibold text-red-700">
          This page is general information, not a diagnosis. For a medical emergency, call 998.
        </p>
      </div>
    </aside>
  );
};

export default MedicalReview;
