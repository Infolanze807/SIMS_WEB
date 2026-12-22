import React from 'react';
import { Link } from 'react-router-dom';
import { FaBriefcase, FaHome, FaHotel, FaUserFriends, FaUserClock } from 'react-icons/fa';
import { HOME_WHO_WE_HELP } from '../../data/homePageContent';

const AUDIENCES = [
  { label: 'Residents', icon: FaHome },
  { label: 'Families', icon: FaUserFriends },
  { label: 'Older adults', icon: FaUserClock },
  { label: 'Professionals', icon: FaBriefcase },
  { label: 'Hotel guests', icon: FaHotel },
];

const HomeWhoWeHelp = () => (
  <section className="w-full bg-white px-6 py-20 font-sans antialiased lg:px-10 lg:py-24">
    <div className="mx-auto max-w-7xl">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-5">
          <h2 className="text-3xl font-black tracking-tight text-[#003d4d] sm:text-4xl lg:text-5xl">Who we help</h2>
          <p className="mt-5 text-base font-medium leading-relaxed text-slate-600">{HOME_WHO_WE_HELP}</p>
          <p className="mt-4 text-base font-medium leading-relaxed text-slate-600">
            Hotel guests can also book a{' '}
            <Link to="/services/doctor-at-hotel" className="font-black text-[#003d4d] underline underline-offset-4">
              doctor at hotel Dubai
            </Link>
            .
          </p>
        </div>

        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:col-span-7 lg:grid-cols-5">
          {AUDIENCES.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.label}
                className="flex min-h-[132px] flex-col items-start justify-between rounded-[24px] border border-[#d7ece9] bg-[#F4FBFA] p-4"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#0f766e] shadow-sm">
                  <Icon size={16} aria-hidden="true" />
                </span>
                <p className="mt-4 text-sm font-black text-[#003d4d]">{item.label}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  </section>
);

export default HomeWhoWeHelp;
