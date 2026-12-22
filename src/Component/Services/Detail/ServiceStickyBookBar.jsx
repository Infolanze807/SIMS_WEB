import React, { useEffect, useState } from 'react';
import { FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';

const ServiceStickyBookBar = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 p-3 shadow-[0_-8px_24px_rgba(0,61,77,0.12)] backdrop-blur-md md:hidden">
      <div className="mx-auto grid max-w-lg grid-cols-2 gap-2">
        <a
          href="tel:+971525231028"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-dark px-4 py-3 text-sm font-black text-white"
        >
          <FaPhoneAlt />
          Call Now
        </a>
        <a
          href="https://wa.me/971525231028"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0a6b37] px-4 py-3 text-sm font-black text-white"
        >
          <FaWhatsapp />
          WhatsApp Us
        </a>
      </div>
    </div>
  );
};

export default ServiceStickyBookBar;
