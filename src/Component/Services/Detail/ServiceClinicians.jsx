import { Link } from 'react-router-dom';
import { clinicianPath, getCliniciansForService } from '../../../data/doctors';

// Names the clinicians who provide this service, each linked to their profile.
const ServiceClinicians = ({ slug }) => {
  const clinicians = getCliniciansForService(slug);
  if (!clinicians.length) return null;
  return (
    <section aria-labelledby="service-clinicians-title" className="bg-white px-6 pb-12 lg:px-10">
      <div className="mx-auto max-w-4xl">
        <h2 id="service-clinicians-title" className="mb-4 text-xl font-black text-brand-dark sm:text-2xl">
          Clinicians who provide this service
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {clinicians.map((doctor) => (
            <li key={doctor.slug}>
              <Link
                to={clinicianPath(doctor)}
                className="flex items-center gap-4 rounded-2xl border border-slate-200 p-3 transition hover:border-brand-accent"
              >
                <img
                  src={doctor.image}
                  alt={`${doctor.name}, ${doctor.specialty}`}
                  loading="lazy"
                  width="56"
                  height="56"
                  className="h-14 w-14 rounded-xl object-cover object-top"
                />
                <span>
                  <span className="block font-bold text-brand-dark">{doctor.name}</span>
                  <span className="block text-xs text-slate-500">
                    {doctor.specialty} · DHA {doctor.dhaLicense}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ServiceClinicians;
