import React from 'react';
import { Link } from 'react-router-dom';
import { serviceHref } from '../../data/servicePaths';
import { FaArrowRight } from 'react-icons/fa';
import doctorAtHomeImage from '../../assets/DoctorAtHome02.webp';
import doctorOnCallImage from '../../assets/DoctorOnCall04.webp';
import ivTherapiesImage from '../../assets/IVTherapies001.webp';
import physiotherapyAtHomeImage from '../../assets/PhysiotherapyAtHome003.webp';
import labTestAtHomeImage from '../../assets/LabTestAtHome02.webp';
import nursingCareAtHomeImage from '../../assets/NursingAtHome01.webp';
import healthCheckupAtHomeImage from '../../assets/HealthCheckupAtHome03.webp';

const HERO_SERVICES = [
  { slug: 'doctor-at-home', title: 'Doctor at home in Dubai', image: doctorAtHomeImage, position: 'center 28%' },
  { slug: 'doctor-on-call', title: 'Doctor On Call', image: doctorOnCallImage, position: 'center 18%' },
  { slug: 'iv-therapies', title: 'IV Therapy At Home', image: ivTherapiesImage, position: 'center center' },
  { slug: 'physiotherapy-at-home', title: 'Physiotherapy', image: physiotherapyAtHomeImage, position: 'center 22%' },
  { slug: 'lab-test-at-home', title: 'Lab Tests At Home', image: labTestAtHomeImage, position: 'center 32%' },
  { slug: 'nursing-care-at-home', title: 'Nurse At Home', image: nursingCareAtHomeImage, position: 'center 24%' },
  { slug: 'health-checkup-at-home', title: 'Health Checkups', image: healthCheckupAtHomeImage, position: 'center 38%' },
];

const HeroClinicalStrip = () => (
  <div className="rounded-2xl border border-white/10 bg-[#012830]/80 p-3 shadow-[0_18px_40px_rgba(0,0,0,0.22)] sm:p-4">
    <div className="flex gap-3 overflow-x-auto pb-1 lg:grid lg:grid-cols-7 lg:gap-3 lg:overflow-visible">
      {HERO_SERVICES.map((service) => (
        <div key={service.slug} className="w-[148px] shrink-0 lg:w-auto lg:min-w-0">
          <Link
            to={serviceHref(service.slug)}
            className="group flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-[#003542] duration-300 hover:-translate-y-0.5 hover:border-[#25b8a7]/50 hover:shadow-[0_12px_24px_rgba(0,0,0,0.28)]"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#001f27]">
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
            <div className="flex min-h-[48px] flex-1 items-center justify-between gap-1.5 bg-[#003542] px-2.5 py-2">
              <p className="text-[11px] font-bold leading-tight tracking-wide text-white transition-colors duration-300 group-hover:text-[#7ee0d6]">
                {service.title}
              </p>
              <FaArrowRight
                size={9}
                className="shrink-0 text-[#25b8a7]/70 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-[#7ee0d6]"
                aria-hidden="true"
              />
            </div>
          </Link>
        </div>
      ))}
    </div>
  </div>
);

export default HeroClinicalStrip;
