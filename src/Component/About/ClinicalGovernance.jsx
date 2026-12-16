import { DHA_LICENSE_NO } from '../../seo/site';
import {
  ABOUT_GOVERNANCE_INTRO,
  ABOUT_GOVERNANCE_STANDARDS,
  ABOUT_GOVERNANCE_TITLE,
} from '../../data/aboutPageContent';

const StandardText = ({ text }) => {
  if (!text.includes('998')) return text;
  const [before, after] = text.split('998');
  return (
    <>
      {before}
      <a href="tel:998" className="font-black text-amber-950 underline decoration-amber-900/30 underline-offset-4">
        998
      </a>
      {after}
    </>
  );
};

const ClinicalGovernance = () => {
  const standards = ABOUT_GOVERNANCE_STANDARDS.slice(0, 4);
  const boundary = ABOUT_GOVERNANCE_STANDARDS[4];

  return (
    <section className="bg-gradient-to-tr from-[#003d4d] via-[#0a5568] to-[#0c4f5c] px-6 py-20 font-sans antialiased lg:px-10 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className="text-[11px] font-black uppercase tracking-[0.2em] text-[#4fc3c0]">
            DHA Facility License No. {DHA_LICENSE_NO}
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">{ABOUT_GOVERNANCE_TITLE}</h2>
          <p className="mt-4 text-base leading-relaxed text-white/80">{ABOUT_GOVERNANCE_INTRO}</p>
        </div>

        <ol className="mt-10 grid gap-4 sm:grid-cols-2">
          {standards.map((item, index) => (
            <li key={item.title} className="flex flex-col rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_14px_40px_rgba(0,61,77,0.04)]">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-accent/10 text-sm font-black text-brand-accent">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-4 text-lg font-black tracking-tight text-brand-dark">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">{item.text}</p>
            </li>
          ))}
        </ol>

        {boundary && (
          <article className="mt-4 rounded-[28px] border border-amber-200 bg-amber-50 p-6 sm:p-8">
            <p className="text-[11px] font-black uppercase tracking-[0.2em] text-amber-900">05 · Non-emergency boundary</p>
            <h3 className="mt-2 text-lg font-black tracking-tight text-amber-950">{boundary.title}</h3>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-amber-950 sm:text-base">
              <StandardText text={boundary.text} />
            </p>
          </article>
        )}
      </div>
    </section>
  );
};

export default ClinicalGovernance;
