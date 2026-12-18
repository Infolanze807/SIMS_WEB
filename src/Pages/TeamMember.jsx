import { Link, Navigate, useParams } from 'react-router-dom';
import Seo from '../Component/Seo';
import { getDoctorById, teamPath } from '../data/doctors';
import { getServiceBySlug } from '../data/servicesCatalog';
import { serviceHref } from '../data/servicePaths';
import { clinicianPageJsonLd, clipText, SITE_NAME } from '../seo/site';

const TeamMember = () => {
  const { id } = useParams();
  const doctor = getDoctorById(id);
  if (!doctor) return <Navigate to="/team" replace />;

  const path = teamPath(doctor.id);
  const description = clipText(
    `${doctor.name}, ${doctor.specialty} at ${SITE_NAME} in Dubai. DHA licence ${doctor.dhaLicense}. ${doctor.clinicalFocus}`,
  );
  const isReviewer = doctor.services.length === 0;

  return (
    <div className="font-sans antialiased">
      <Seo
        title={`${doctor.name}, ${doctor.specialty} in Dubai | ${SITE_NAME}`}
        description={description}
        path={path}
        jsonLd={clinicianPageJsonLd({ doctor, path, description })}
      />
      <section className="bg-brand-dark px-6 py-16 text-white lg:px-10">
        <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[240px_1fr]">
          <img src={doctor.image} alt={`${doctor.name}, ${doctor.specialty}`} className="h-72 w-full rounded-3xl object-cover object-top" />
          <div>
            <p className="text-sm text-white/70">
              <Link to="/team" className="hover:text-white">Our Team</Link> / {doctor.name}
            </p>
            <h1 className="mt-2 text-4xl font-black tracking-tight">{doctor.name}</h1>
            <p className="mt-2 text-lg font-semibold text-brand-accent-light">{doctor.specialty}, SIMS Home Healthcare, Dubai</p>
          </div>
        </div>
      </section>
      <section className="px-6 py-12 lg:px-10">
        <dl className="mx-auto grid max-w-5xl gap-6 text-sm sm:grid-cols-2">
          <div>
            <dt className="font-black text-brand-dark">DHA professional licence</dt>
            <dd className="text-slate-600">
              {doctor.dhaLicense} (verify on the{' '}
              <a href="https://sheryan.dha.gov.ae/" target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-accent hover:underline">
                DHA Sheryan portal
              </a>
              )
            </dd>
          </div>
          <div>
            <dt className="font-black text-brand-dark">Experience</dt>
            <dd className="text-slate-600">{doctor.experience}</dd>
          </div>
          <div>
            <dt className="font-black text-brand-dark">Languages</dt>
            <dd className="text-slate-600">{doctor.languages.join(', ')}</dd>
          </div>
          <div>
            <dt className="font-black text-brand-dark">{isReviewer ? 'Role' : 'Services'}</dt>
            <dd className="text-slate-600">
              {isReviewer
                ? 'Reviews the clinical information on this website before it is published.'
                : doctor.services.map((slug, index) => (
                    <span key={slug}>
                      {index > 0 ? ', ' : ''}
                      <Link to={serviceHref(slug)} className="font-semibold text-brand-accent hover:underline">
                        {getServiceBySlug(slug)?.title || slug}
                      </Link>
                    </span>
                  ))}
            </dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="font-black text-brand-dark">Clinical focus</dt>
            <dd className="text-slate-600">{doctor.clinicalFocus}</dd>
          </div>
        </dl>
        <p className="mx-auto mt-10 max-w-5xl text-sm font-semibold text-red-700">
          Home visits are for non-emergency care. For a medical emergency, call 998.
        </p>
      </section>
    </div>
  );
};

export default TeamMember;
