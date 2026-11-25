import React from 'react';
import { motion } from 'framer-motion';
import AnimateInView, { fadeUp, scaleIn, slideFromRight, staggerContainer } from '../Services/AnimateInView';
import sendEmail from '../../utils/email';
import { DHA_LICENSE_NO } from '../../seo/site';

const CONTACT_ITEMS = [
  { title: 'Address', val: 'AB Center - 207 Sheikh Zayed Rd - Al Barsha First - Al Barsha - Dubai' },
  { title: 'Phone Support', val: '+971 52 523 1028' },
  { title: 'Direct Email', val: 'connect@simshomehealthcare.ae' },
  { title: 'Working Hours', val: '24/7 Professional Assistance' },
  { title: 'DHA License', val: `License No. ${DHA_LICENSE_NO}` },
];

const MAP_SRC =
  'https://www.google.com/maps?cid=17407437960497757157&z=16&hl=en&output=embed';

const MapEmbed = () => {
  const [showMap, setShowMap] = React.useState(false);

  return (
    <div className="h-[400px] overflow-hidden rounded-[2.5rem] border-4 border-white shadow-2xl">
      {showMap ? (
        <iframe
          title="SIMS Home Healthcare location"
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
          className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#e8f4f3] to-[#dceef0] px-6 text-center transition hover:from-[#dff0ee] hover:to-[#d2e8eb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25b8a7] focus-visible:ring-inset"
          aria-label="Load interactive Google Map for SIMS Home Healthcare location"
        >
          <span className="rounded-full bg-[#003d4d] px-5 py-2.5 text-sm font-bold text-white shadow-md">
            View map
          </span>
          <span className="max-w-sm text-sm font-medium text-slate-600">
            AB Center, 207 Sheikh Zayed Rd, Al Barsha First, Dubai
          </span>
        </button>
      )}
    </div>
  );
};

const SimsHealthcarePage = () => {

  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [message, setMessage] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const result = await sendEmail("contact", formData);

      if (result.success) {
        setMessage("Email sent successfully!");
        setFormData({
          name: "",
          email: "",
          phone: "",
          message: "",
        });
      } else {
        setMessage(result.message || "Failed to send email.");
      }
    } catch (error) {
      setMessage(error.message || "Failed to send email.");
    } finally {
      setLoading(false);
      setTimeout(() => {
        setMessage("");
      }, 10000);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFBFD] font-sans text-slate-900 selection:bg-cyan-200">
      <main className="mx-auto max-w-7xl px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 flex flex-col items-center text-center"
        >
          <h1 className="mb-6 text-5xl font-extrabold uppercase text-slate-950">Get in Touch</h1>
          <p className="max-w-xl text-lg text-slate-600">
            Have questions or need assistance with our healthcare services? Our team is here to help you anytime. Reach out to SIMS Home Healthcare for bookings, inquiries, or support, and we&apos;ll respond promptly with care.
          </p>
        </motion.div>

        <div className="grid items-start gap-12 lg:grid-cols-12">
          <motion.div
            className="grid grid-cols-1 gap-8 lg:col-span-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
          >
            {CONTACT_ITEMS.map((item) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                whileHover={{ y: -4, scale: 1.01 }}
                className="rounded-3xl border border-slate-100 bg-white p-8 shadow-[0_4px_20px_rgba(0,0,0,0.03)] transition-shadow duration-300 hover:shadow-lg"
              >
                <p className="mb-2 text-xs font-bold uppercase tracking-widest text-cyan-600">{item.title}</p>
                <p className="text-xl font-semibold text-slate-800">{item.val}</p>
              </motion.div>
            ))}
          </motion.div>

          <AnimateInView variants={slideFromRight} className="lg:col-span-6">
            <div className="rounded-3xl bg-[#2D4263] p-10 text-white shadow-2xl">
              <p className="mb-2 text-center text-sm font-medium uppercase tracking-widest text-cyan-300">
                Need emergency?
              </p>
              <h3 className="mb-8 text-center text-3xl font-bold">Drop Us a Line</h3>
              <form className="space-y-4" onSubmit={handleSubmit}>
                <input
                  className="w-full rounded-xl bg-white p-4 text-slate-900 outline-none"
                  placeholder="Enter Your Full Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                />
                <input
                  className="w-full rounded-xl bg-white p-4 text-slate-900 outline-none"
                  placeholder="Enter Your email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                />
                <input
                  className="w-full rounded-xl bg-white p-4 text-slate-900 outline-none"
                  placeholder="Enter Your Phone number"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                />
                <textarea
                  className="h-32 w-full rounded-xl bg-white p-4 text-slate-900 outline-none"
                  placeholder="Health Concern / Message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                />
                <motion.button
                  type="submit"
                  className="mt-4 w-full rounded-xl bg-white py-4 text-lg font-bold text-[#2D4263] transition-all hover:bg-cyan-50"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {loading ? "Submitting..." : "Submit Now"}
                </motion.button>
                {message.includes("success") ? (
                  <p className="text-center pt-5 text-green-500">{message}</p>
                ) : message.includes("error") ? (
                  <p className="text-center pt-5 text-red-500">{message}</p>
                ) : null}
              </form>
            </div>

          </AnimateInView>
        </div>

        <AnimateInView variants={scaleIn} className="mt-20">
          <MapEmbed />
        </AnimateInView>
      </main>
    </div>
  );
};

export default SimsHealthcarePage;