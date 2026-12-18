import { Link } from 'react-router-dom';
import Seo from '../Component/Seo';
import { DOCTORS, teamPath } from '../data/doctors';
import { getServiceBySlug } from '../data/servicesCatalog';
import { serviceHref } from '../data/servicePaths';
import { teamPageJsonLd } from '../seo/site';

const TEAM_TITLE = 'Our DHA-Licensed Clinicians in Dubai | SIMS Home Healthcare';
const TEAM_DESCRIPTION =
  'Meet the SIMS Home Healthcare team: DHA-licensed doctors, nurses and physiotherapists in Dubai, with their licence numbers, languages and services.';

const Team = () => (
  <div className="font-sans antialiased">
    <Seo
      title={TEAM_TITLE}
      description={TEAM_DESCRIPTION}
      path="/team"
      jsonLd={teamPageJsonLd({
        path: '/team',
        name: 'Our DHA-Licensed Clinicians',
        description: TEAM_DESCRIPTION,
        doctors: DOCTORS,
        teamPathFor: teamPath,
      })}
    />
    <section className="bg-brand-dark px-6 py-20 text-white lg:px-10">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-4xl font-black tracking-tight sm:text-5xl">Our DHA-Licensed Clinicians in Dubai</h1>
        <p className="mt-4 max-w-3xl text-white/80">
          Every clinician who visits SIMS Home Healthcare patients holds a Dubai Health Authority professional licence.
          You can check each licence number on the DHA Sheryan portal.
        </p>
      </div>
    </section>
    <section className="px-6 py-16 lg:px-10">
      <ul className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {DOCTORS.map((doctor) => (
          <li key={doctor.id} className="rounded-3xl border border-slate-200 bg-white p-6">
            <img src={doctor.image} alt={`${doctor.name}, ${doctor.specialty}`} className="mb-4 h-56 w-full rounded-2xl object-cover object-top" loading="lazy" />
            <h2 className="text-xl font-black text-brand-dark">
              <Link to={teamPath(doctor.id)} className="hover:text-brand-accent">{doctor.name}</Link>
            </h2>
            <p className="text-sm font-semibold text-brand-accent">{doctor.specialty}</p>
            <p className="mt-2 text-sm text-slate-600">DHA licence {doctor.dhaLicense}</p>
            <p className="text-sm text-slate-600">Languages: {doctor.languages.join(', ')}</p>
            {doctor.services.length > 0 && (
              <p className="mt-2 text-sm text-slate-600">
                Services:{' '}
                {doctor.services.map((slug, index) => (
                  <span key={slug}>
                    {index > 0 ? ', ' : ''}
                    <Link to={serviceHref(slug)} className="font-semibold text-brand-accent hover:underline">
                      {getServiceBySlug(slug)?.title || slug}
                    </Link>
                  </span>
                ))}
              </p>
            )}
          </li>
        ))}
      </ul>
    </section>
  </div>
);

export default Team;
