import { Link } from 'react-router-dom';
import Seo from '../Component/Seo';
import DoctorCard from '../Component/DoctorCard';
import { DOCTORS, clinicianPath } from '../data/doctors';
import { DHA_LICENSE_NO, teamPageJsonLd } from '../seo/site';

const TITLE = 'Our DHA-Licensed Clinical Team in Dubai | SIMS';
const DESCRIPTION =
  'Meet the SIMS Home Healthcare doctors, physiotherapist and nurses who visit homes and hotels in Dubai. Each profile lists the DHA licence number.';

const Team = () => (
  <div className="font-sans antialiased">
    <Seo title={TITLE} description={DESCRIPTION} path="/team" jsonLd={teamPageJsonLd({ doctors: DOCTORS, path: '/team', description: DESCRIPTION })} />
    <section className="bg-brand-dark px-6 py-16 text-white lg:px-10 lg:py-20">
      <div className="mx-auto max-w-7xl space-y-4">
        <h1 className="text-3xl font-black uppercase tracking-tight sm:text-4xl lg:text-5xl">Our Clinical Team in Dubai</h1>
        <p className="max-w-3xl text-base leading-relaxed text-white/80">
          Every SIMS clinician holds a Dubai Health Authority (DHA) professional licence and works under DHA facility licence{' '}
          {DHA_LICENSE_NO}. You can check any licence number on the DHA Sheryan portal.
        </p>
      </div>
    </section>
    <section className="bg-[#F5F8FA] px-6 py-16 lg:px-10">
      <h2 className="sr-only">Clinician profiles</h2>
      <ul className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {DOCTORS.map((doctor) => (
          <li key={doctor.slug}>
            <DoctorCard doctor={doctor} />
          </li>
        ))}
      </ul>
      <p className="mx-auto mt-10 max-w-7xl text-sm text-slate-500">
        See all <Link to="/services" className="font-bold text-brand-accent hover:underline">home healthcare services</Link>{' '}
        or <Link to="/contact" className="font-bold text-brand-accent hover:underline">contact us</Link> to book. Open a profile with{' '}
        {DOCTORS.map((doctor, index) => (
          <span key={doctor.slug}>
            {index ? ', ' : ''}
            <Link to={clinicianPath(doctor)} className="font-bold text-brand-accent hover:underline">{doctor.name}</Link>
          </span>
        ))}
        .
      </p>
    </section>
  </div>
);

export default Team;
