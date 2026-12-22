import React from 'react';
import { motion } from 'framer-motion';
import { FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';
import Service from '../../assets/Service01.webp';
import { SERVICES_HUB_H1, SERVICES_HUB_INTRO } from '../../data/servicesHubContent';

const ServiceHero = () => {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-tr from-[#003d4d] via-[#0a5568] to-[#25b8a7] py-12 font-sans text-white lg:py-16">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_120%,rgba(79,195,192,0.15),transparent_50%)]" />
        <motion.div
          className="absolute -left-20 top-20 h-64 w-64 rounded-full bg-[#25b8a7]/10 blur-3xl"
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
              DHA-licensed home healthcare
            </motion.span>
            <motion.h1
              className="text-4xl font-black leading-[1.1] tracking-tight text-white lg:text-5xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.7 }}
            >
              {SERVICES_HUB_H1}
            </motion.h1>
            <p className="max-w-xl text-sm font-medium leading-relaxed text-white/90 sm:text-base">
              {SERVICES_HUB_INTRO}
            </p>
          </div>

          <motion.div
            className="flex flex-col gap-3 pt-2 sm:flex-row"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
          >
            <motion.a
              href="tel:+971525231028"
              className="inline-flex items-center justify-center gap-3 rounded-2xl bg-white px-8 py-4 font-black tracking-wide text-[#003d4d] shadow-[0_10px_30px_rgba(0,0,0,0.3)]"
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <FaPhoneAlt /> Call +971 52 523 1028
            </motion.a>
            <motion.a
              href="https://wa.me/971525231028"
              className="inline-flex items-center justify-center gap-3 rounded-2xl border border-white/30 bg-white/10 px-8 py-4 font-black tracking-wide text-white"
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <FaWhatsapp /> WhatsApp us
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.div
          className="relative flex justify-center lg:col-span-6"
          initial={{ opacity: 0, x: 32, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative w-full max-w-lg overflow-hidden rounded-[40px] border border-white/10 bg-gradient-to-b from-white/5 to-transparent p-3 shadow-[0_30px_70px_rgba(0,0,0,0.4)]">
            <img
              src={Service}
              alt="SIMS Home Healthcare"
              className="h-auto w-full rounded-[32px] object-contain object-center"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServiceHero;
