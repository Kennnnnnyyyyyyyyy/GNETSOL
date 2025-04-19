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

export default function HealthcarePage() {
  return (
    <article className="bg-gradient-to-b from-white via-blue-50 to-white text-gray-900 px-6 md:px-20 py-20 font-sans leading-relaxed">
      
      {/* Hero Section */}
      <FadeInWhenVisible>
        <header className="max-w-3xl mx-auto mb-16 text-center">
          <h1 className="text-5xl font-extrabold mb-6 text-blue-900 tracking-tight">
            Transforming Healthcare Through Technology
          </h1>
          <p className="text-xl text-gray-600">
            How we helped healthcare providers enhance patient care, streamline workflows, and protect sensitive data .
          </p>
        </header>
      </FadeInWhenVisible>

      {/* Hero Image */}
      <FadeInWhenVisible delay={0.1}>
        <div className="max-w-4xl mx-auto mb-16 relative z-10">
          <Image
            src="/assets/health_tech.png"
            alt="Healthcare Technology"
            width={900}
            height={600}
            className="rounded-3xl shadow-xl border border-gray-200"
          />
          <p className="text-sm text-center text-gray-400 mt-3">Illustration: Smart Healthcare Systems</p>
        </div>
      </FadeInWhenVisible>

      {/* Problem & Approach */}
      <FadeInWhenVisible delay={0.2}>
        <section className="max-w-3xl mx-auto mb-20 space-y-10 text-lg">
          <div>
            <h2 className="text-2xl font-semibold mb-2 text-blue-800">⚠️ The Challenge</h2>
            <p>
              Healthcare institutions faced outdated infrastructure, manual data entry, and compliance risks — all while patient expectations were evolving.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold mb-2 text-blue-800">💡 Our Approach</h2>
            <p>
              We introduced secure, cloud-first solutions: EHR integrations, remote patient monitoring, AI diagnostics, and HIPAA-compliant cloud architecture.
            </p>
          </div>
        </section>
      </FadeInWhenVisible>

      {/* Solutions Grid */}
      <section className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 mb-24">
        {[
          { icon: "🧾", title: "EHR & Patient Portals", desc: "Streamlined health records and portals that empower both patients and providers." },
          { icon: "🧠", title: "AI Diagnostics", desc: "AI-driven diagnostics that reduce human error and assist faster decision-making." },
          { icon: "🔐", title: "Data Privacy & Compliance", desc: "HIPAA-ready systems with end-to-end encryption, access logs, and audit trails." },
          { icon: "📡", title: "Remote Patient Monitoring", desc: "Connected devices & apps that track vitals, share reports, and reduce hospital visits." }
        ].map((item, i) => (
          <FadeInWhenVisible delay={0.15 * i} key={i}>
            <div className="bg-white p-6 rounded-2xl border border-blue-100 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
              <h3 className="text-xl font-bold mb-2">{item.icon} {item.title}</h3>
              <p className="text-gray-700">{item.desc}</p>
            </div>
          </FadeInWhenVisible>
        ))}
      </section>

      {/* Results Section */}
      <FadeInWhenVisible delay={0.2}>
        <section className="max-w-3xl mx-auto mb-20 text-lg">
          <h2 className="text-2xl font-semibold mb-4 text-blue-800">📈 The Results</h2>
          <ul className="list-disc list-inside space-y-3 text-gray-800">
            <li><span className="font-bold">40% faster</span> patient onboarding with EHR automation</li>
            <li><span className="font-bold">90% accuracy</span> in AI-based image diagnostics</li>
            <li><span className="font-bold">Zero breaches</span> post-implementation of compliance stack</li>
            <li><span className="font-bold">+60% engagement</span> via digital patient portals and apps</li>
          </ul>
        </section>
      </FadeInWhenVisible>

      {/* CTA Section */}
      <FadeInWhenVisible delay={0.3}>
        <section className="bg-gradient-to-r from-blue-800 to-blue-600 text-white text-center py-14 px-10 rounded-3xl max-w-4xl mx-auto shadow-2xl space-y-6">
          <h2 className="text-4xl font-bold leading-tight">Let&apos;s Elevate Healthcare Together</h2>
          <p className="text-lg font-light">We’re building a future of better care with smarter systems. Let’s talk transformation.</p>
          <Link
            href="/contact"
            className="inline-block bg-white text-blue-800 font-semibold px-8 py-3 rounded-full hover:bg-gray-100 transition-all text-lg shadow-md"
          >
            📞 Schedule a Strategy Call
          </Link>
        </section>
      </FadeInWhenVisible>

      {/* Footer */}
      <FadeInWhenVisible delay={0.4}>
        <footer className="text-center text-sm text-gray-500 mt-16">
          ✅ Trusted by hospitals, clinics, and diagnostic labs across Australia.
        </footer>
      </FadeInWhenVisible>
    </article>
  );
}
