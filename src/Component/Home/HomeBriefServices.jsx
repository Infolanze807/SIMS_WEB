import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import { HOME_SERVICE_CARDS } from '../../data/homePageContent';
import doctorAtHomeImage from '../../assets/DoctorAtHome02.webp';
import ivTherapiesImage from '../../assets/IVTherapies001.webp';
import labTestAtHomeImage from '../../assets/LabTestAtHome02.webp';
import physiotherapyAtHomeImage from '../../assets/PhysiotherapyAtHome003.webp';
import nursingAtHomeImage from '../../assets/NursingAtHome01.webp';

const CARD_IMAGES = {
  '/services/doctor-at-home': { src: doctorAtHomeImage, position: 'center 28%' },
  '/services/iv-therapies': { src: ivTherapiesImage, position: 'center center' },
  '/services/lab-test-at-home': { src: labTestAtHomeImage, position: 'center 32%' },
  '/services/physiotherapy-at-home': { src: physiotherapyAtHomeImage, position: 'center 22%' },
  '/services/nursing-care-at-home': { src: nursingAtHomeImage, position: 'center 24%' },
};

const HomeBriefServices = () => (
  <section className="w-full bg-[#F4FBFA] px-6 py-20 font-sans antialiased lg:px-10 lg:py-24">
    <div className="mx-auto max-w-7xl">
      <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <h2 className="max-w-xl text-3xl font-black tracking-tight text-[#003d4d] sm:text-4xl lg:text-5xl">
          Our home healthcare services
        </h2>
        <p className="text-sm font-medium text-slate-600">
          See{' '}
          <Link to="/services" className="font-black text-[#003d4d] underline underline-offset-4">
            all home healthcare services
          </Link>
          .
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-5">
        {HOME_SERVICE_CARDS.map((card) => {
          const image = CARD_IMAGES[card.to];
          return (
            <article
              key={card.to}
              className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-[#d7ece9] bg-white shadow-[0_16px_40px_rgba(0,61,77,0.06)] transition duration-300 hover:-translate-y-1 hover:border-[#25b8a7]/40 hover:shadow-[0_22px_46px_rgba(0,61,77,0.12)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#e7f4f2]">
                <img
                  src={image.src}
                  alt={card.title}
                  width="480"
                  height="360"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  style={{ objectPosition: image.position }}
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-black text-[#003d4d]">{card.title}</h3>
                <p className="mt-3 flex-1 text-sm font-medium leading-relaxed text-slate-600">
                  {card.title}: {card.text}
                </p>
                <Link
                  to={card.to}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-black text-[#0f766e] underline-offset-4 hover:underline"
                >
                  {card.anchor}
                  <FaArrowRight size={11} aria-hidden="true" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);

export default HomeBriefServices;
