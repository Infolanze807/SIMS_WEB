import React from 'react';
import { motion } from 'framer-motion';
import {
  FaWhatsapp,
  FaArrowRight,
  FaUserMd,
  FaSyringe,
  FaVial,
  FaBaby,
  FaHeartbeat,
  FaBriefcaseMedical,
  FaCheckCircle,
} from 'react-icons/fa';
import AnimateInView, { fadeUp, slideFromLeft, slideFromRight, staggerContainer } from '../Services/AnimateInView';
import { RiPsychotherapyLine } from 'react-icons/ri';

const ContentSection = () => {
  const services = [
    {
      title: "Doctor at Home",
      desc: "Immediate medical attention for general illnesses, flu, fever, infections, or injuries.",
      icon: <FaUserMd className="text-xl text-teal-600" />,
      bgColor: "bg-teal-50 border-teal-100/50",
    },
    {
      title: "IV Therapy at Home",
      desc: "Hydration, vitamins, and recovery drips customized to your needs.",
      icon: <FaSyringe className="text-xl text-amber-600" />,
      bgColor: "bg-amber-50 border-amber-100/50",
    },
    {
      title: "Laboratory Tests at Home",
      desc: "Blood tests, PCR, and diagnostics with fast results.",
      icon: <FaVial className="text-xl text-indigo-600" />,
      bgColor: "bg-indigo-50 border-indigo-100/50",
    },
    {
      title: "Physiotherapy at Home",
      desc: "Professional physiotherapy at home helps restore mobility, relieve pain, and support recovery. Get personalized exercises and hands-on care in the comfort of your own space.",
      icon: <RiPsychotherapyLine className="text-xl text-rose-600" />,
      bgColor: "bg-rose-50 border-rose-100/50",
    },
    {
      title: "Urgent Care Services",
      desc: "Fast treatment for non-life-threatening conditions.",
      icon: <FaHeartbeat className="text-xl text-emerald-600" />,
      bgColor: "bg-emerald-50 border-emerald-100/50",
    },
    {
      title: "Post-Surgery & Chronic Care",
      desc: "Compassionate, long-term follow-ups from licensed nurses and doctors.",
      icon: <FaBriefcaseMedical className="text-xl text-sky-600" />,
      bgColor: "bg-sky-50 border-[#145a6e]/10",
    }
  ];

  return (
    <div className="w-full bg-white font-sans antialiased text-slate-800">

      {/* SECTION 1: ABOUT SIMS HOME HEALTHCARE */}
      <section className="relative w-full overflow-hidden px-6 py-20 lg:px-12 lg:py-28">
        <div className="pointer-events-none absolute left-1/4 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#25b8a7]/5 blur-3xl" />

        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <AnimateInView variants={slideFromLeft} className="relative flex items-center justify-center lg:col-span-5">
            {/* Elegant background shapes */}
            <div className="absolute -top-6 -left-6 w-48 h-48 rounded-full border-2 border-dashed border-[#25b8a7]/20 pointer-events-none"></div>

            {/* Decorative Offset Border */}
            <div className="absolute -bottom-4 -right-4 w-[90%] h-[90%] rounded-[40px] border-4 border-[#25b8a7]/30 pointer-events-none transform translate-x-2 translate-y-2"></div>

            {/* Main Premium Image Frame */}
            <div className="relative w-full aspect-[4/3] sm:aspect-[4/3] md:aspect-[1.4] lg:aspect-[1.1] rounded-[32px] overflow-hidden shadow-[0_25px_60px_rgba(0,61,77,0.12)] border border-slate-100 z-10 group">
              <img
                src="/home_medical_room.webp"
                alt="SIMS Premium Medical Care Room"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out brightness-[0.97]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent"></div>
            </div>

            {/* Floating Luxury Trust Badge */}
            <div className="absolute -bottom-2 left-6 bg-white/90 backdrop-blur-md border border-white/60 shadow-[0_15px_35px_rgba(0,61,77,0.1)] py-4 px-6 rounded-2xl z-20 flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#25b8a7]/10 text-[#25b8a7]">
                <FaCheckCircle className="text-xl animate-pulse" />
              </div>
              <div>
                <p className="text-xs font-black tracking-widest text-[#003d4d] uppercase leading-none">24/7 Available</p>
                <p className="text-[10px] text-slate-500 font-medium mt-1">In-Home Medical Services</p>
              </div>
            </div>
          </AnimateInView>

          <AnimateInView variants={slideFromRight} className="space-y-8 lg:col-span-7">
            <div className="space-y-4">
              <span className="text-xs font-extrabold tracking-widest text-[#25b8a7] uppercase bg-[#25b8a7]/10 px-4 py-2 rounded-full inline-block">
                About SIMS Home Healthcare
              </span>
              <h2 className="text-4xl sm:text-5xl font-black text-[#003d4d] leading-[1.1] tracking-tight">
                Redefining Medical Care <br />
                <span className="bg-gradient-to-r from-[#25b8a7] to-[#0a5568] bg-clip-text text-transparent">at Home in Dubai</span>
              </h2>
            </div>

            <p className="text-base sm:text-lg text-slate-600 font-light leading-relaxed">
              <strong className="font-bold text-[#003d4d]">SIMS Home Healthcare</strong> provides 24/7 DHA-licensed home medical services across Dubai, offering personalized care for residences, hotel suites, and corporate offices. Our team delivers comprehensive clinical solutions including on-demand doctor home visits, specialized physical therapy, diagnostic blood lab testing, and customized wellness IV drip therapy. Designed for Dubai families, seniors, and expatriates, SIMS Home Healthcare ensures convenient, reliable, and continuous medical support without requiring hospital visits.
            </p>

            <div className="rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm leading-relaxed text-amber-950">
              <p>
                <span className="font-bold">Emergency Disclaimer:</span> In a life-threatening medical emergency, call the Dubai Ambulance immediately at <a href="tel:998" className="font-black underline underline-offset-4">998</a> or go to the nearest hospital.
              </p>
            </div>

            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} className="pt-4">
              <a
                href="https://wa.me/971525231028"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 rounded-2xl bg-[#25d366] px-8 py-4 font-bold tracking-wide text-white shadow-[0_10px_25px_rgba(37,211,102,0.3)] transition-all duration-300 hover:bg-[#20ba56] hover:shadow-[0_15px_30px_rgba(37,211,102,0.4)]"
              >
                <FaWhatsapp className="text-xl" />
                <span>Book Now</span>
                <FaArrowRight className="text-sm transition-transform group-hover:translate-x-1" />
              </a>
            </motion.div>
          </AnimateInView>

        </div>
      </section>

      <section className="relative w-full py-20 lg:py-28 px-6 lg:px-12 bg-gradient-to-b from-[#f4fbfc] to-white border-y border-slate-100">

        <div className="absolute right-0 bottom-0 w-96 h-96 bg-[#4fc3c0]/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          <AnimateInView variants={slideFromLeft} className="space-y-8 lg:col-span-7">
            <div className="space-y-4">
              <span className="text-xs font-extrabold tracking-widest text-[#25b8a7] uppercase bg-[#25b8a7]/10 px-4 py-2 rounded-full inline-block">
                What We Do
              </span>
              <h2 className="text-4xl sm:text-5xl font-black text-[#003d4d] leading-[1.1] tracking-tight">
                Home Medical Services <br />
                <span className="bg-gradient-to-r from-[#25b8a7] to-[#0a5568] bg-clip-text text-transparent">in Dubai</span>
              </h2>
              <p className="text-sm font-semibold tracking-wide text-slate-500 uppercase">
                Our range of in-home healthcare services includes:
              </p>
            </div>

            <motion.div
              className="grid grid-cols-1 gap-4 sm:grid-cols-2"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {services.map((item, idx) => (
                <motion.div
                  key={idx}
                  variants={fadeUp}
                  whileHover={{ y: -4 }}
                  className="group flex gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-all duration-300 hover:border-slate-200/80 hover:shadow-md"
                >
                  <div className={`h-11 w-11 rounded-xl flex items-center justify-center shrink-0 border ${item.bgColor}`}>
                    {item.icon}
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-[#003d4d] group-hover:text-[#25b8a7] transition-colors duration-250">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-500 font-normal leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed italic border-l-4 border-[#25b8a7] pl-4 py-1">
              "With a focus on both preventive and acute care, we ensure that our patients get the attention they deserve – without waiting rooms or hospital delays."
            </p>

            <div className="pt-2">
              <a
                href="https://wa.me/971525231028"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[#25d366] hover:bg-[#20ba56] text-white px-8 py-4 rounded-2xl font-bold tracking-wide transition-all duration-300 shadow-[0_10px_25px_rgba(37,211,102,0.3)] hover:shadow-[0_15px_30px_rgba(37,211,102,0.4)] hover:-translate-y-1 group"
              >
                <FaWhatsapp className="text-xl" />
                <span>Book Now</span>
                <FaArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </AnimateInView>

          <AnimateInView variants={slideFromRight} className="relative flex items-center justify-center lg:sticky lg:top-32 lg:col-span-5">
            <div className="absolute -bottom-6 -left-6 w-48 h-48 rounded-full border-2 border-dashed border-[#25b8a7]/20 pointer-events-none"></div>

            <div className="absolute -top-4 -right-4 w-[90%] h-[90%] rounded-[40px] border-4 border-[#25b8a7]/30 pointer-events-none transform -translate-x-2 -translate-y-2"></div>

            <div className="relative w-full aspect-[4/3] sm:aspect-[4/3] md:aspect-[1.4] lg:aspect-[1.1] rounded-[32px] overflow-hidden shadow-[0_25px_60px_rgba(0,61,77,0.12)] border border-slate-100 z-10 group bg-white">
              <img
                src="/hero-doctor.webp"
                alt="Home doctor visit arranged by SIMS Home Healthcare"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out brightness-[0.98] contrast-[1.01]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 via-transparent to-transparent"></div>
            </div>
          </AnimateInView>

        </div>
      </section>

    </div>
  );
};

export default ContentSection;