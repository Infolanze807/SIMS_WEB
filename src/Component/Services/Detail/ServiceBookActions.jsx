import React from 'react';
import { FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';

const PHONE_TEL = 'tel:+971525231028';
const WHATSAPP_HREF = 'https://wa.me/971525231028';

const ServiceBookActions = ({ tone = 'light', className = '' }) => {
  const isDark = tone === 'dark';

  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <a
        href={PHONE_TEL}
        className={`inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-black tracking-wide shadow-lg ${
          isDark ? 'bg-white text-brand-dark' : 'bg-brand-dark text-white'
        }`}
      >
        <FaPhoneAlt />
        Call Now
      </a>
      <a
        href={WHATSAPP_HREF}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-2xl bg-[#0a6b37] px-6 py-3.5 text-sm font-black tracking-wide text-white shadow-lg"
      >
        <FaWhatsapp />
        WhatsApp Us
      </a>
    </div>
  );
};

export default ServiceBookActions;
