"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

// Fade-in animation component
function FadeInWhenVisible({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}

export default function GovernmentPage() {
  return (
    <article className="bg-gradient-to-b from-white via-gray-50 to-white text-gray-900 px-6 md:px-20 py-20 font-sans leading-relaxed">

      {/* Hero Section */}
      <FadeInWhenVisible>
        <header className="max-w-3xl mx-auto mb-16 text-center">
          <h1 className="text-5xl font-extrabold mb-6 text-gray-900 tracking-tight">
            Empowering Governance with Smart Technology
          </h1>
          <p className="text-xl text-gray-600">
            How we help government bodies improve transparency, citizen engagement, and public service delivery using digital platforms.
          </p>
        </header>
      </FadeInWhenVisible>

      {/* Hero Image */}
      <FadeInWhenVisible delay={0.1}>
        <div className="max-w-4xl mx-auto mb-16 relative z-10">
          <Image
            src="/assets/governance.png"
            alt="E-Governance and Public Tech"
            width={900}
            height={600}
            className="rounded-3xl shadow-xl border border-gray-200"
          />
          <p className="text-sm text-center text-gray-400 mt-3">Illustration: E-Governance Infrastructure</p>
        </div>
      </FadeInWhenVisible>

      {/* Problem & Approach */}
      <FadeInWhenVisible delay={0.2}>
        <section className="max-w-3xl mx-auto mb-20 space-y-10 text-lg">
          <div>
            <h2 className="text-2xl font-semibold mb-2 text-gray-800">⚠️ The Challenge</h2>
            <p>
              Government departments struggled with outdated systems, manual records, data silos, and limited digital interfaces for citizens.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold mb-2 text-gray-800">💡 Our Approach</h2>
            <p>
              We enabled secure digital workflows, launched citizen-facing portals, automated grievance redressal, and integrated biometric & Aadhaar services through scalable cloud solutions.
            </p>
          </div>
        </section>
      </FadeInWhenVisible>

      {/* Solutions Grid */}
      <section className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 mb-24">
        {[
          { icon: "📜", title: "E-Governance Platforms", desc: "Web and mobile portals for citizen services, licensing, and compliance." },
          { icon: "🗂️", title: "Document Digitization", desc: "Scanned records, OCR, and smart search to modernize government archives." },
          { icon: "📡", title: "Grievance Redressal Systems", desc: "Citizen apps with automated ticketing and response tracking." },
          { icon: "🔐", title: "Data Security & Compliance", desc: "End-to-end encrypted infrastructure aligned with IT Act and DPDP." }
        ].map((item, i) => (
          <FadeInWhenVisible delay={0.15 * i} key={i}>
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
              <h3 className="text-xl font-bold mb-2">{item.icon} {item.title}</h3>
              <p className="text-gray-700">{item.desc}</p>
            </div>
          </FadeInWhenVisible>
        ))}
      </section>

      {/* Results Section */}
      <FadeInWhenVisible delay={0.2}>
        <section className="max-w-3xl mx-auto mb-20 text-lg">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">📈 The Results</h2>
          <ul className="list-disc list-inside space-y-3 text-gray-800">
            <li><span className="font-bold">80% faster</span> service delivery across civic departments</li>
            <li><span className="font-bold">100% digital</span> documentation of public records & certificates</li>
            <li><span className="font-bold">+65% increase</span> in citizen engagement via e-portals</li>
            <li><span className="font-bold">Zero data breaches</span> since cloud migration with our audit-compliant stack</li>
          </ul>
        </section>
      </FadeInWhenVisible>

      {/* CTA Section */}
      <FadeInWhenVisible delay={0.3}>
        <section className="bg-gradient-to-r from-gray-900 to-gray-700 text-white text-center py-14 px-10 rounded-3xl max-w-4xl mx-auto shadow-2xl space-y-6">
          <h2 className="text-4xl font-bold leading-tight">Digitize Your Department with Confidence</h2>
          <p className="text-lg font-light">We support public service institutions in their mission to go digital, secure, and citizen-first.</p>
          <Link
            href="/contact"
            className="inline-block bg-white text-gray-800 font-semibold px-8 py-3 rounded-full hover:bg-gray-100 transition-all text-lg shadow-md"
          >
            🏛️ Schedule a Government Consultation
          </Link>
        </section>
      </FadeInWhenVisible>

      {/* Footer */}
      <FadeInWhenVisible delay={0.4}>
        <footer className="text-center text-sm text-gray-500 mt-16">
          ✅ Partnered with municipalities, ministries, and public departments across India.
        </footer>
      </FadeInWhenVisible>
    </article>
  );
}
