import { Link } from 'react-router-dom';
import {
  ABOUT_CLINICIANS,
  ABOUT_REVIEW_TEXT,
  ABOUT_REVIEW_TITLE,
  SHERYAN_URL,
} from '../../data/aboutPageContent';
import { clinicianPath, getDoctorByName } from '../../data/doctors';
import {
  BUSINESS_ADDRESS_LINE,
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_PHONE_TEL,
  DHA_LICENSE_NO,
  GOOGLE_BUSINESS_PROFILE_URL,
  LEGAL_NAME,
  SITE_NAME,
} from '../../seo/site';

const ReviewText = ({ text }) => {
  const [before, after] = text.split('998');
  return (
    <>
      {before}
      <a href="tel:998" className="font-bold text-brand-dark underline decoration-brand-accent/40 underline-offset-4">
        998
      </a>
      {after}
    </>
  );
};

const AboutTrust = () => (
  <section className="bg-[#FAFBFD] px-6 py-16 font-sans antialiased lg:px-10 lg:py-20">
    <div className="mx-auto grid max-w-6xl gap-4 lg:grid-cols-2">
      <article className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_14px_40px_rgba(0,61,77,0.04)]">
        <p className="text-[11px] font-black uppercase tracking-[0.18em] text-brand-accent">DHA facility licence</p>
        <h2 className="mt-2 text-2xl font-black tracking-tight text-brand-dark">Licence no. {DHA_LICENSE_NO}</h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          {SITE_NAME} is licensed by the Dubai Health Authority. The legal name is {LEGAL_NAME}. Confirm the facility and each clinician on the{' '}
          <a href={SHERYAN_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-dark underline decoration-brand-accent/40 underline-offset-4">
            Sheryan portal
          </a>
          .
        </p>
      </article>

      <article className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_14px_40px_rgba(0,61,77,0.04)]">
        <p className="text-[11px] font-black uppercase tracking-[0.18em] text-brand-accent">Clinical content</p>
        <h2 className="mt-2 text-2xl font-black tracking-tight text-brand-dark">{ABOUT_REVIEW_TITLE}</h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          <ReviewText text={ABOUT_REVIEW_TEXT} />
        </p>
      </article>

      <article className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_14px_40px_rgba(0,61,77,0.04)]" id="named-clinicians">
        <p className="text-[11px] font-black uppercase tracking-[0.18em] text-brand-accent">Named clinicians</p>
        <h2 className="mt-2 text-2xl font-black tracking-tight text-brand-dark">Who provides care</h2>
        <ul className="mt-4 space-y-3">
          {ABOUT_CLINICIANS.map((person) => (
            <li key={person.license} className="flex flex-col gap-0.5 border-b border-slate-100 pb-3 last:border-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between">
              <span>
                {getDoctorByName(person.name) ? (
                  <Link to={clinicianPath(getDoctorByName(person.name))} className="font-bold text-brand-dark underline decoration-brand-accent/40 underline-offset-4 hover:text-brand-accent">
                    {person.name}
                  </Link>
                ) : (
                  <span className="font-bold text-brand-dark">{person.name}</span>
                )}
                <span className="text-slate-500"> — {person.role}</span>
              </span>
              <span className="text-xs font-semibold tracking-wide text-slate-500">DHA {person.license}</span>
            </li>
          ))}
        </ul>
        <Link to="/team" className="mt-4 inline-flex text-sm font-bold text-brand-dark underline decoration-brand-accent underline-offset-4">
          Clinician profiles
        </Link>
      </article>

      <article className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_14px_40px_rgba(0,61,77,0.04)]">
        <p className="text-[11px] font-black uppercase tracking-[0.18em] text-brand-accent">Verified contact</p>
        <h2 className="mt-2 text-2xl font-black tracking-tight text-brand-dark">{SITE_NAME}</h2>
        <dl className="mt-4 space-y-3 text-sm text-slate-600">
          <div>
            <dt className="text-[11px] font-black uppercase tracking-[0.16em] text-slate-400">Legal name</dt>
            <dd className="mt-1 font-semibold text-slate-800">{LEGAL_NAME}</dd>
          </div>
          <div>
            <dt className="text-[11px] font-black uppercase tracking-[0.16em] text-slate-400">Address</dt>
            <dd className="mt-1 font-semibold text-slate-800">{BUSINESS_ADDRESS_LINE}</dd>
          </div>
          <div>
            <dt className="text-[11px] font-black uppercase tracking-[0.16em] text-slate-400">Phone</dt>
            <dd className="mt-1">
              <a href={`tel:${BUSINESS_PHONE_TEL}`} className="font-semibold text-slate-800 underline decoration-brand-accent/40 underline-offset-4">
                {BUSINESS_PHONE_DISPLAY}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-black uppercase tracking-[0.16em] text-slate-400">Email</dt>
            <dd className="mt-1">
              <a href="mailto:connect@simshomehealthcare.ae" className="font-semibold text-slate-800 underline decoration-brand-accent/40 underline-offset-4">
                connect@simshomehealthcare.ae
              </a>
            </dd>
          </div>
        </dl>
        <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm font-bold">
          <Link to="/contact" className="text-brand-dark underline decoration-brand-accent underline-offset-4">
            Contact page
          </Link>
          <a
            href={GOOGLE_BUSINESS_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-dark underline decoration-brand-accent underline-offset-4"
          >
            Google Business Profile
          </a>
        </div>
      </article>
    </div>
  </section>
);

export default AboutTrust;
