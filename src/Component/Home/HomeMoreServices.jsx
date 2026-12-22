import React from 'react';
import { Link } from 'react-router-dom';
import { serviceHref } from '../../data/servicePaths';
import { FaArrowRight } from 'react-icons/fa';
import doctorAtHotelImage from '../../assets/DoctorAtHotel01.webp';
import homeVisitDoctorImage from '../../assets/HomeVisitDoctor01.webp';
import oxygenTherapyAtHomeImage from '../../assets/OxygenTherapyAtHome03.webp';
import covidPCRTestAtHomeImage from '../../assets/CovidPCRTestAtHome03.webp';
import fluVaccinationAtHomeInDubaiImage from '../../assets/FluVaccinationAtHomeInDubai03.webp';
import injectionServiceAtHomeImage from '../../assets/InjectionServiceAtHome03.webp';

const MORE_SERVICES = [
  { slug: 'doctor-at-hotel', title: 'Doctor at Hotel', image: doctorAtHotelImage, position: 'center 28%' },
  { slug: 'home-visit-doctor', title: 'Home Visit Doctor', image: homeVisitDoctorImage, position: 'center 24%' },
  { slug: 'oxygen-therapy-at-home', title: 'Oxygen Therapy at Home', image: oxygenTherapyAtHomeImage, position: 'center 30%' },
  { slug: 'covid-pcr-test-at-home', title: 'Covid PCR Test at Home', image: covidPCRTestAtHomeImage, position: 'center 28%' },
  { slug: 'flu-vaccination-at-home-in-dubai', title: 'Flu Vaccination at Home', image: fluVaccinationAtHomeInDubaiImage, position: 'center 22%' },
  { slug: 'injection-service-at-home', title: 'Injection Service at Home', image: injectionServiceAtHomeImage, position: 'center 26%' },
];

const HomeMoreServices = () => (
  <section className="w-full bg-[#F3FAF9] px-4 py-16 font-sans antialiased sm:px-6 lg:px-8">
    <div className="mx-auto max-w-7xl">
      <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.18em] text-[#0f766e]">More services</p>
          <p className="mt-2 text-3xl font-black tracking-tight text-[#003d4d] sm:text-4xl">
            More home healthcare services
          </p>
        </div>
        <Link to="/services" className="text-sm font-black text-[#003d4d] underline underline-offset-4">
          all home healthcare services
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6 lg:gap-4">
        {MORE_SERVICES.map((service) => (
          <Link
            key={service.slug}
            to={serviceHref(service.slug)}
            className="group overflow-hidden rounded-2xl border border-[#d7ece9] bg-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-[#25b8a7]/40 hover:shadow-[0_16px_30px_rgba(0,61,77,0.08)]"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-[#e7f4f2]">
              <img
                src={service.image}
                alt={service.title}
                width="320"
                height="400"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                style={{ objectPosition: service.position }}
              />
            </div>
            <div className="flex min-h-[64px] items-center justify-between gap-2 px-3 py-3">
              <p className="text-sm font-black leading-tight text-[#003d4d] group-hover:text-[#0f766e]">
                {service.title}
              </p>
              <FaArrowRight size={10} className="shrink-0 text-[#25b8a7]" aria-hidden="true" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

export default HomeMoreServices;
