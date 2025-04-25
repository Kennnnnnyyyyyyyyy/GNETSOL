"use client";

import { useEffect, useRef, useState } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { motion } from "framer-motion";

export default function ContactPage() {
  const calendlyRef = useRef<HTMLDivElement | null>(null);
  const [showCalendly, setShowCalendly] = useState(false);
  const [calendlyLoaded, setCalendlyLoaded] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    queryType: "General Inquiry",
    message: "",
  });

  const [state, handleSubmit] = useForm("xyzeqypn");

  // Calendly fallback logic
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setShowCalendly(true);
        }
      },
      { threshold: 0.2 }
    );

    if (calendlyRef.current) observer.observe(calendlyRef.current);

    const timeout = setTimeout(() => setShowCalendly(true), 7000); // fallback load

    return () => {
      observer.disconnect();
      clearTimeout(timeout);
    };
  }, []);

  const handleCalendlyLoad = () => setCalendlyLoaded(true);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <section className="bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 py-20 px-6 md:px-20 font-sans">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-5xl font-bold tracking-tight mb-3 dark:text-white">Let’s Talk</h1>
        <p className="text-gray-500 dark:text-gray-400 text-lg">
          Whether you’re looking for a tech partner or just curious — we’re here to help.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-start">
        {/* LEFT PANEL — Address + Map */}
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 space-y-8">
            <div>
              <h2 className="text-xl font-semibold dark:text-white mb-2">Head Office</h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                Ground Floor, No: 19, Shanti Road, <br />
                Shanti Nagar, Bengaluru, Karnataka 560027
              </p>
            </div>
            <div>
              <h2 className="text-xl font-semibold dark:text-white mb-2">Technology Office</h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                F 478, Sector 63, Noida, <br />
                Delhi NCR, Uttar Pradesh 201301
              </p>
            </div>
            <div>
              <h2 className="text-xl font-semibold dark:text-white mb-2">Phone</h2>
              <p className="text-blue-800 dark:text-blue-300 font-medium mb-2">+91 7678625946</p>

              <h2 className="text-xl font-semibold mt-4 mb-2 dark:text-white">Email</h2>
              <p className="text-blue-800 dark:text-blue-300 font-medium">contact@gnetsol.com</p>
            </div>

            <iframe
              title="Google Map"
              src="https://www.google.com/maps?q=No+19,+Shanthi+Rd,+Shanti+Nagar,+Bengaluru,+Karnataka+560027&output=embed"
              width="100%"
              height="300"
              className="rounded-lg border dark:border-gray-700"
              allowFullScreen
              loading="lazy"
            ></iframe>
          </div>
        </motion.div>

        {/* RIGHT PANEL — Calendly + Form */}
        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
          <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-md p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
            <div ref={calendlyRef} className="min-h-[500px] mb-10 relative">
              {!calendlyLoaded && (
                <div className="absolute inset-0 flex items-center justify-center bg-white dark:bg-gray-900 z-10">
                  <div className="w-10 h-10 border-4 border-blue-900 border-dashed rounded-full animate-spin"></div>
                </div>
              )}
              {showCalendly && (
                <iframe
                  title="Book an appointment"
                  src="https://calendly.com/instanttech-au/30min?hide_event_type_details=1&hide_gdpr_banner=1"
                  width="100%"
                  height="700"
                  className="rounded-lg border-none w-full"
                  onLoad={handleCalendlyLoad}
                  loading="lazy"
                ></iframe>
              )}
            </div>

            <h2 className="text-xl font-semibold mb-4 dark:text-white">Or Leave Us a Message</h2>
            {state.succeeded ? (
              <div className="mb-4 text-green-700 dark:text-green-400 bg-green-100 dark:bg-green-900 px-4 py-2 rounded text-center font-medium">
                ✅ Thanks! We’ll get back to you shortly.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                  className="w-full px-4 py-2 border dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  required
                  className="w-full px-4 py-2 border dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <ValidationError prefix="Email" field="email" errors={state.errors} />

                <select
                  name="queryType"
                  value={form.queryType}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option>General Inquiry</option>
                  <option>Technical Support</option>
                  <option>Sales / Quotation</option>
                  <option>Partnership Request</option>
                  <option>Careers / Hiring</option>
                  <option>Feedback / Suggestions</option>
                </select>

                <textarea
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder={`Type your ${form.queryType.toLowerCase()}...`}
                  required
                  className="w-full px-4 py-2 border dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                ></textarea>
                <ValidationError prefix="Message" field="message" errors={state.errors} />

                <button
                  type="submit"
                  disabled={state.submitting}
                  className={`w-full py-2 px-4 rounded-md transition font-semibold ${
                    state.submitting
                      ? "bg-gray-400 text-white cursor-not-allowed"
                      : "bg-blue-900 text-white hover:bg-white hover:text-blue-900 border border-blue-900"
                  }`}
                >
                  {state.submitting ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}

            <p className="text-sm text-center text-gray-500 dark:text-gray-400 mt-6">
              We respect your privacy. Your details are safe with us. 🔒
            </p>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <div className="mt-24 text-center text-sm text-gray-400 dark:text-gray-500">
        &copy; {new Date().getFullYear()} G-Net Solutions Private Limited. All rights reserved.
      </div>
    </section>
  );
}
