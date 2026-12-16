import { DOCTORS } from '../../data/doctors';
import {
  ABOUT_DIRECTOR_EYEBROW,
  ABOUT_DIRECTOR_HEADING,
  ABOUT_DIRECTOR_LICENSE,
  ABOUT_DIRECTOR_NAME,
  ABOUT_DIRECTOR_PARAGRAPHS,
  ABOUT_DIRECTOR_ROLE,
} from '../../data/aboutPageContent';

const director = DOCTORS.find((doctor) => doctor.id === 'shraddha-chandegara');

const MedicalDirectorMessage = () => {
  return (
    <section id="leadership" className="bg-white px-6 py-20 font-sans antialiased lg:px-10">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          {director?.image && (
            <img
              src={director.image}
              alt={ABOUT_DIRECTOR_NAME}
              className="aspect-[4/5] w-full max-w-sm rounded-[28px] object-cover object-top"
            />
          )}
          <p className="mt-5 text-lg font-black text-brand-dark">{ABOUT_DIRECTOR_NAME}</p>
          <p className="mt-1 text-sm font-semibold text-slate-600">{ABOUT_DIRECTOR_ROLE}</p>
          <p className="mt-1 text-sm font-semibold text-brand-accent">{ABOUT_DIRECTOR_LICENSE}</p>
        </div>
        <div className="lg:col-span-8">
          <p className="text-[11px] font-black uppercase tracking-[0.2em] text-brand-accent">{ABOUT_DIRECTOR_EYEBROW}</p>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-brand-dark sm:text-4xl">{ABOUT_DIRECTOR_HEADING}</h2>
          <blockquote className="mt-6 space-y-4 border-l-4 border-brand-accent pl-6">
            {ABOUT_DIRECTOR_PARAGRAPHS.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="text-base leading-relaxed text-slate-700">
                {paragraph}
              </p>
            ))}
          </blockquote>
        </div>
      </div>
    </section>
  );
};

export default MedicalDirectorMessage;
