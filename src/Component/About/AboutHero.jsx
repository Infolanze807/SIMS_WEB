import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaPhoneAlt } from 'react-icons/fa';
import aboutHeroImage from '../../assets/AboutHeroImage01.webp';
import { ABOUT_EMERGENCY_NOTE, ABOUT_EXECUTIVE_SUMMARY, ABOUT_H1 } from '../../data/aboutPageContent';

const linkClass = 'font-semibold text-white underline decoration-white/40 underline-offset-4';

const AboutHero = () => {
  const bullets = [
    {
      label: '24/7 Mobile Medical Services',
      text: 'SIMS Home Healthcare provides round-the-clock doctor visits to Home, hotel suites, and corporate offices across Dubai.',
    },
    {
      label: 'In-Home Doctor',
      text: 'Clinical medical assessments delivered by fully qualified, DHA-licensed healthcare professionals.',
    },
    {
      label: 'Mobile Physical Therapy Services',
      text: 'Personalized physiotherapy and rehabilitation programs conducted at home for post-op recovery, sports injuries, and chronic pain.',
    },
    {
      label: 'Mobile Laboratory & IV Therapy',
      text: 'Professional at-home lab test sample collection and customized IV drip hydration administered safely at your preferred location.',
    },
  ];

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-tr from-[#003d4d] via-[#0a5568] to-[#25b8a7] py-12 font-sans text-white lg:py-16">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_120%,rgba(79,195,192,0.15),transparent_50%)]" />
        <motion.div
          className="absolute -right-20 top-10 h-64 w-64 rounded-full bg-[#25b8a7]/10 blur-3xl"
          animate={{ scale: [1, 1.12, 1], opacity: [0.35, 0.6, 0.35] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="relative z-20 mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-12">
        <motion.div
          className="space-y-6 lg:col-span-6"
          initial={{ opacity: 0, x: -32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="space-y-4">
            <motion.span
              className="text-[10px] font-black uppercase tracking-[0.2em] text-[#25b8a7]"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              Premium Healthcare Excellence
            </motion.span>
            <motion.h1
              className="text-4xl font-black leading-[1.1] tracking-tight text-white lg:text-5xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.7 }}
            >
              {ABOUT_H1}
            </motion.h1>
            <div className="space-y-3 text-sm font-light leading-relaxed text-white/90 sm:text-base">
              <p>{ABOUT_EXECUTIVE_SUMMARY}</p>
              <p>
                Book a <Link to="/services/doctor-on-call" className={linkClass}>doctor at home or on call</Link> or a{' '}
                <Link to="/services/doctor-at-hotel" className={linkClass}>doctor at your hotel</Link>, or see{' '}
                <Link to="/services" className={linkClass}>all our services</Link>. To arrange a visit,{' '}
                <Link to="/contact" className={linkClass}>contact</Link> us. Read our{' '}
                <Link to="/legal/patient-rights" className={linkClass}>patient rights</Link>,{' '}
                <Link to="/legal/privacy-policy" className={linkClass}>privacy policy</Link>, and{' '}
                <Link to="/legal/terms-and-conditions" className={linkClass}>terms and conditions</Link>.
              </p>
              <p className="font-semibold text-white">
                {ABOUT_EMERGENCY_NOTE.split('998')[0]}
                <a href="tel:998" className={linkClass}>998</a>
                {ABOUT_EMERGENCY_NOTE.split('998')[1]}
              </p>
            </div>
          </div>

          <motion.div
            className="space-y-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 shadow-xl backdrop-blur-md"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            {bullets.map((item, i) => (
              <motion.div
                key={item.label}
                className="flex items-start gap-4"
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
              >
                <div className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded border border-[#25b8a7]/30 bg-[#25b8a7]/10 text-[8px] text-[#25b8a7]">
                  ■
                </div>
                <p className="text-sm font-light leading-relaxed text-white/85">
                  <span className="font-semibold text-white">{item.label}:</span> {item.text}
                </p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div className="pt-4" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85 }}>
            <motion.a
              href="tel:+971525231028"
              className="inline-flex items-center gap-3 rounded-2xl bg-white px-8 py-4 font-black tracking-wide text-[#003d4d] shadow-[0_10px_30px_rgba(0,0,0,0.3)]"
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <FaPhoneAlt /> +971 52 523 1028
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.div
          className="relative flex justify-center lg:col-span-6"
          initial={{ opacity: 0, x: 32, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative w-full max-w-lg overflow-hidden rounded-[28px] border border-white/10 bg-white/5 p-2 shadow-[0_30px_70px_rgba(0,0,0,0.4)] sm:rounded-[40px] sm:p-3 lg:h-[500px]">
            <img
              src={aboutHeroImage}
              alt="SIMS Home Healthcare"
              className="h-auto w-full rounded-[22px] object-contain sm:rounded-[32px] lg:h-full lg:rounded-[36px] lg:object-cover lg:object-center"
            />            {/* <motion.div
              className="absolute bottom-8 right-0 flex items-center gap-4 rounded-3xl bg-white/95 p-6 text-[#003d4d] shadow-[0_20px_40px_rgba(0,0,0,0.3)] backdrop-blur-md"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              whileHover={{ y: -4 }}
            >
              <div className="rounded-2xl bg-[#25b8a7]/10 p-4 text-center text-xs font-black leading-tight text-[#25b8a7]">
                24/7
                <br />
                SERVICE
              </div>
              <div>
                <p className="text-lg font-black leading-tight">30 MINUTES</p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                  Anywhere in Dubai
                </p>
              </div>
            </motion.div> */}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutHero;
