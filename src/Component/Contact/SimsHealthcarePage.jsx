import React from 'react';
import { FaClock, FaMapMarkerAlt, FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';
import {
  CONTACT_AREAS,
  CONTACT_EMERGENCY,
  CONTACT_H1,
  CONTACT_HOURS,
  CONTACT_IDENTITY,
  CONTACT_INTRO,
  CONTACT_SERVICES,
  CONTACT_VISIT_INTRO,
} from '../../data/contactPageContent';
import { GOOGLE_BUSINESS_PROFILE_URL } from '../../seo/site';
import sendEmail from '../../utils/email';

const MAP_SRC = 'https://www.google.com/maps?cid=17407437960497757157&z=16&hl=en&output=embed';
const PHONE_HREF = 'tel:+971525231028';
const WHATSAPP_HREF = 'https://wa.me/971525231028';

const fieldClass =
  'w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-900 outline-none transition focus:border-brand-accent focus:bg-white focus:ring-2 focus:ring-brand-accent/20';

const emptyForm = {
  name: '',
  phone: '',
  area: '',
  service: '',
  preferredTime: '',
};

const MapEmbed = () => {
  const [showMap, setShowMap] = React.useState(false);

  return (
    <div className="h-[360px] overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_14px_40px_rgba(0,61,77,0.06)]">
      {showMap ? (
        <iframe
          title="SIMS Home Healthcare on Google Maps"
          src={MAP_SRC}
          width="100%"
          height="100%"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          style={{ border: 0 }}
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setShowMap(true)}
          className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#e8f4f3] to-[#dceef0] px-6 text-center transition hover:from-[#dff0ee] hover:to-[#d2e8eb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-inset"
          aria-label="Load the Google Map for SIMS Home Healthcare"
        >
          <span className="rounded-full bg-brand-dark px-5 py-2.5 text-sm font-bold text-white shadow-md">
            View map
          </span>
          <span className="max-w-sm text-sm font-medium text-slate-600">{CONTACT_IDENTITY.address}</span>
        </button>
      )}
    </div>
  );
};

const SimsHealthcarePage = () => {
  const [formData, setFormData] = React.useState(emptyForm);
  const [status, setStatus] = React.useState('');
  const [loading, setLoading] = React.useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setStatus('');
    try {
      const result = await sendEmail('contact', {
        ...formData,
        message: `Area: ${formData.area}\nService: ${formData.service}\nPreferred time: ${formData.preferredTime}`,
      });
      if (result.success) {
        setStatus('success');
        setFormData(emptyForm);
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#FAFBFD] font-sans text-slate-900">
      <section className="bg-gradient-to-tr from-[#003d4d] via-[#0a5568] to-[#25b8a7] px-6 py-16 text-white lg:py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-[11px] font-black uppercase tracking-[0.2em] text-white/80">
            {CONTACT_IDENTITY.license}
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-black tracking-tight sm:text-5xl">{CONTACT_H1}</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/90">{CONTACT_INTRO}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={PHONE_HREF}
              className="inline-flex items-center justify-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-black text-brand-dark shadow-lg transition hover:bg-slate-100"
            >
              <FaPhoneAlt />
              Call {CONTACT_IDENTITY.phone}
            </a>
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-black text-white shadow-lg transition hover:bg-[#1ebe5d]"
            >
              <FaWhatsapp className="text-lg" />
              WhatsApp {CONTACT_IDENTITY.phone}
            </a>
          </div>
        </div>
      </section>

      <section className="px-6 py-16 lg:py-20">
        <div className="mx-auto grid max-w-6xl items-start gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleSubmit}
            className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_14px_40px_rgba(0,61,77,0.05)] sm:p-8 lg:col-span-7"
          >
            <h2 className="text-2xl font-black tracking-tight text-brand-dark">Book a visit</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Share your name, phone, area, service, and preferred time. A coordinator will confirm the visit.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-semibold text-slate-700">
                Name
                <input
                  className={`${fieldClass} mt-2`}
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  autoComplete="name"
                  required
                />
              </label>
              <label className="block text-sm font-semibold text-slate-700">
                Phone
                <input
                  className={`${fieldClass} mt-2`}
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  autoComplete="tel"
                  required
                />
              </label>
              <label className="block text-sm font-semibold text-slate-700">
                Area
                <select
                  className={`${fieldClass} mt-2`}
                  name="area"
                  value={formData.area}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select an area</option>
                  {CONTACT_AREAS.map((area) => (
                    <option key={area} value={area}>
                      {area}
                    </option>
                  ))}
                  <option value="Other area in Dubai">Other area in Dubai</option>
                </select>
              </label>
              <label className="block text-sm font-semibold text-slate-700">
                Service
                <select
                  className={`${fieldClass} mt-2`}
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a service</option>
                  {CONTACT_SERVICES.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block text-sm font-semibold text-slate-700 sm:col-span-2">
                Preferred time
                <input
                  className={`${fieldClass} mt-2`}
                  name="preferredTime"
                  value={formData.preferredTime}
                  onChange={handleChange}
                  placeholder="Today, 6:00 pm"
                  required
                />
              </label>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-brand-dark px-6 py-3.5 text-sm font-black text-white transition hover:bg-[#025066] disabled:cursor-wait disabled:opacity-70 sm:w-auto"
            >
              {loading ? 'Sending…' : 'Request a callback'}
            </button>
            {status === 'success' ? (
              <p className="mt-4 text-sm font-semibold text-emerald-700" role="status">
                Request sent. We will call you on the number you provided.
              </p>
            ) : null}
            {status === 'error' ? (
              <p className="mt-4 text-sm font-semibold text-red-600" role="alert">
                The request did not send. Call {CONTACT_IDENTITY.phone} or message us on WhatsApp.
              </p>
            ) : null}
          </form>

          <div className="space-y-4 lg:col-span-5">
            <article className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_14px_40px_rgba(0,61,77,0.05)]">
              <h2 className="text-2xl font-black tracking-tight text-brand-dark">Address and hours</h2>
              <dl className="mt-5 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] font-black uppercase tracking-[0.16em] text-brand-accent">Trading name</dt>
                  <dd className="mt-1 font-semibold text-slate-800">{CONTACT_IDENTITY.tradingName}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-black uppercase tracking-[0.16em] text-brand-accent">Legal name</dt>
                  <dd className="mt-1 font-semibold text-slate-800">{CONTACT_IDENTITY.legalName}</dd>
                </div>
                <div className="flex gap-3">
                  <FaMapMarkerAlt className="mt-0.5 shrink-0 text-brand-accent" />
                  <div>
                    <dt className="text-[11px] font-black uppercase tracking-[0.16em] text-brand-accent">Address</dt>
                    <dd className="mt-1 font-semibold leading-relaxed text-slate-800">{CONTACT_IDENTITY.address}</dd>
                  </div>
                </div>
                <div className="flex gap-3">
                  <FaPhoneAlt className="mt-0.5 shrink-0 text-brand-accent" />
                  <div>
                    <dt className="text-[11px] font-black uppercase tracking-[0.16em] text-brand-accent">Phone</dt>
                    <dd className="mt-1">
                      <a href={PHONE_HREF} className="font-semibold text-slate-800 underline decoration-brand-accent/40 underline-offset-4">
                        {CONTACT_IDENTITY.phone}
                      </a>
                    </dd>
                  </div>
                </div>
                <div className="flex gap-3">
                  <FaClock className="mt-0.5 shrink-0 text-brand-accent" />
                  <div>
                    <dt className="text-[11px] font-black uppercase tracking-[0.16em] text-brand-accent">Hours</dt>
                    <dd className="mt-1 font-semibold text-slate-800">{CONTACT_HOURS}</dd>
                  </div>
                </div>
              </dl>
              <a
                href={GOOGLE_BUSINESS_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex text-sm font-bold text-brand-dark underline decoration-brand-accent underline-offset-4"
              >
                View the Google Business Profile
              </a>
            </article>
          </div>
        </div>
        <div className="mx-auto mt-8 max-w-6xl">
          <MapEmbed />
        </div>
      </section>

      <section className="px-6 pb-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-black tracking-tight text-brand-dark">Where we visit</h2>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">{CONTACT_VISIT_INTRO}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {CONTACT_AREAS.map((area) => (
              <li key={area} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700">
                {area}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-6 py-12">
        <div className="mx-auto max-w-6xl rounded-[28px] border border-amber-200 bg-amber-50 px-6 py-6 sm:px-8">
          <h2 className="text-lg font-black text-amber-950">Emergency notice</h2>
          <p className="mt-2 text-sm leading-relaxed text-amber-950">
            {CONTACT_EMERGENCY.split('998')[0]}
            <a href="tel:998" className="font-black underline decoration-amber-900/30 underline-offset-4">
              998
            </a>
            {CONTACT_EMERGENCY.split('998')[1]}
          </p>
        </div>
      </section>
    </div>
  );
};

export default SimsHealthcarePage;
