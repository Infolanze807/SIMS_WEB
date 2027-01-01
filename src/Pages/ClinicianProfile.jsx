import { Link, Navigate, useParams } from 'react-router-dom';
import Seo from '../Component/Seo';
import { getDoctorBySlug, clinicianPath } from '../data/doctors';
import { getServiceBySlug } from '../data/servicesCatalog';
import { serviceHref } from '../data/servicePaths';
import { clinicianProfileJsonLd, DHA_LICENSE_NO } from '../seo/site';
import { SHERYAN_URL } from '../data/aboutPageContent';

const ClinicianProfile = () => {
  const { slug } = useParams();
  const doctor = getDoctorBySlug(slug);
  if (!doctor) return <Navigate to="/team" replace />;

  const path = clinicianPath(doctor);
  const services = doctor.services.map(getServiceBySlug).filter(Boolean);
  const title = `${doctor.name}, ${doctor.specialty} in Dubai | DHA ${doctor.dhaLicense} | SIMS`;
  const description = `${doctor.name} is a DHA-licensed ${doctor.specialty} (licence ${doctor.dhaLicense}) at SIMS Home Healthcare, visiting homes and hotels in Dubai. Speaks ${doctor.languages.join(', ')}.`;
  const facts = [
    ['Specialty', doctor.specialty],
    ['DHA licence no.', doctor.dhaLicense],
    ['Languages', doctor.languages.join(', ')],
    ['Experience', doctor.experience],
    ['Works at', `SIMS Home Healthcare, DHA facility licence ${DHA_LICENSE_NO}`],
  ].filter(([, value]) => value);

  return (
    <div className="font-sans antialiased">
      <Seo title={title} description={description} path={path} jsonLd={clinicianProfileJsonLd({ doctor, path, image: doctor.image })} />
      <section className="bg-brand-dark px-6 py-14 text-white lg:px-10 lg:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[280px_1fr]">
          <img
            src={doctor.image}
            alt={`${doctor.name}, ${doctor.specialty} at SIMS Home Healthcare Dubai`}
            width="480"
            height="600"
            className="aspect-[4/5] w-full max-w-[280px] rounded-3xl object-cover object-top"
          />
          <div className="space-y-4">
            <Link to="/team" className="text-sm font-bold text-white/70 hover:text-brand-accent-light">← Our clinical team</Link>
            <h1 className="text-3xl font-black tracking-tight sm:text-4xl">{doctor.name}</h1>
            <p className="text-lg font-bold text-brand-accent-light">{doctor.specialty} in Dubai</p>
            <p className="text-sm font-semibold text-white/80">DHA Professional Licence No. {doctor.dhaLicense}</p>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-14 lg:px-10">
        <div className="mx-auto max-w-6xl space-y-12">
          <div>
            <h2 className="mb-5 text-2xl font-black text-brand-dark">Profile</h2>
            <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {facts.map(([label, value]) => (
                <div key={label} className="border-b border-slate-100 pb-3">
                  <dt className="text-xs font-black uppercase tracking-wider text-slate-400">{label}</dt>
                  <dd className="mt-1 text-slate-700">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-sm text-slate-500">
              Check this licence on the{' '}
              <a href={SHERYAN_URL} target="_blank" rel="noopener noreferrer" className="font-bold text-brand-accent hover:underline">
                DHA Sheryan portal
              </a>
              .
            </p>
          </div>

          {doctor.clinicalFocus ? (
            <div>
              <h2 className="mb-3 text-2xl font-black text-brand-dark">Clinical focus</h2>
              <p className="max-w-3xl leading-relaxed text-slate-600">{doctor.clinicalFocus}</p>
            </div>
          ) : null}

          <div>
            <h2 className="mb-4 text-2xl font-black text-brand-dark">Services</h2>
            {services.length ? (
              <ul className="flex flex-wrap gap-3">
                {services.map((service) => (
                  <li key={service.slug}>
                    <Link
                      to={serviceHref(service.slug)}
                      className="inline-block rounded-full border border-slate-200 px-4 py-2 text-sm font-bold text-brand-dark hover:border-brand-accent hover:text-brand-accent"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-slate-600">
                Oversees clinical governance for all <Link to="/services" className="font-bold text-brand-accent hover:underline">SIMS services</Link>.
              </p>
            )}
          </div>

          <p className="rounded-2xl bg-red-50 px-5 py-4 text-sm font-bold text-red-700">Not for emergencies. Call 998.</p>
        </div>
      </section>
    </div>
  );
};

export default ClinicianProfile;
