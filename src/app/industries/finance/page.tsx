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

export default function FinancePage() {
  return (
    <article className="bg-gradient-to-b from-white via-slate-50 to-white text-gray-900 px-6 md:px-20 py-20 font-sans leading-relaxed">

      {/* Hero Section */}
      <FadeInWhenVisible>
        <header className="max-w-3xl mx-auto mb-16 text-center">
          <h1 className="text-5xl font-extrabold mb-6 text-slate-900 tracking-tight">
            Modernizing Financial Services
          </h1>
          <p className="text-xl text-gray-600">
            How we helped fintech firms and institutions accelerate innovation, improve security, and enhance user experiences.
          </p>
        </header>
      </FadeInWhenVisible>

      {/* Hero Image */}
      <FadeInWhenVisible delay={0.1}>
        <div className="max-w-4xl mx-auto mb-16 relative z-10">
          <Image
            src="/assets/finance_industry.png"
            alt="Fintech and Finance"
            width={900}
            height={600}
            className="rounded-3xl shadow-xl border border-gray-200"
          />
          <p className="text-sm text-center text-gray-400 mt-3">Illustration: Fintech Infrastructure & AI Analytics</p>
        </div>
      </FadeInWhenVisible>

      {/* Problem & Approach */}
      <FadeInWhenVisible delay={0.2}>
        <section className="max-w-3xl mx-auto mb-20 space-y-10 text-lg">
          <div>
            <h2 className="text-2xl font-semibold mb-2 text-slate-800">⚠️ The Challenge</h2>
            <p>
              Legacy systems, fraud risks, slow transactions, and poor mobile UX plagued banks and fintechs as digital demand skyrocketed.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold mb-2 text-slate-800">💡 Our Approach</h2>
            <p>
              We built scalable platforms with blockchain security, AI fraud detection, intuitive mobile interfaces, and real-time APIs for payments and compliance.
            </p>
          </div>
        </section>
      </FadeInWhenVisible>

      {/* Solutions Grid */}
      <section className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 mb-24">
        {[
          { icon: "💳", title: "Digital Payments", desc: "Instant transactions, UPI/ACH integrations, and wallet systems with airtight reliability." },
          { icon: "🧠", title: "AI Risk Engines", desc: "Smart credit scoring, fraud detection, and pattern analysis using ML pipelines." },
          { icon: "📉", title: "Robo-Advisory", desc: "Automated investment tools with real-time dashboards and financial planning models." },
          { icon: "🔒", title: "Blockchain Security", desc: "Immutable ledgers and smart contract systems to enhance trust and traceability." }
        ].map((item, i) => (
          <FadeInWhenVisible delay={0.15 * i} key={i}>
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
              <h3 className="text-xl font-bold mb-2">{item.icon} {item.title}</h3>
              <p className="text-gray-700">{item.desc}</p>
            </div>
          </FadeInWhenVisible>
        ))}
      </section>

      {/* Results Section */}
      <FadeInWhenVisible delay={0.2}>
        <section className="max-w-3xl mx-auto mb-20 text-lg">
          <h2 className="text-2xl font-semibold mb-4 text-slate-800">📈 The Results</h2>
          <ul className="list-disc list-inside space-y-3 text-gray-800">
            <li><span className="font-bold">2x growth</span> in active users with mobile-first design</li>
            <li><span className="font-bold">95% fraud detection</span> rate with ML-enhanced risk engines</li>
            <li><span className="font-bold">30% faster</span> settlement times using blockchain-backed clearing</li>
            <li><span className="font-bold">+70% engagement</span> in financial planning through intuitive robo-advisors</li>
          </ul>
        </section>
      </FadeInWhenVisible>

      {/* CTA Section */}
      <FadeInWhenVisible delay={0.3}>
        <section className="bg-gradient-to-r from-slate-900 to-slate-700 text-white text-center py-14 px-10 rounded-3xl max-w-4xl mx-auto shadow-2xl space-y-6">
          <h2 className="text-4xl font-bold leading-tight">Build the Fintech Future With Us</h2>
          <p className="text-lg font-light">We specialize in secure, modern financial experiences that scale with your vision.</p>
          <Link
            href="/contact"
            className="inline-block bg-white text-slate-800 font-semibold px-8 py-3 rounded-full hover:bg-gray-100 transition-all text-lg shadow-md"
          >
            💼 Talk to a Fintech Consultant
          </Link>
        </section>
      </FadeInWhenVisible>

      {/* Footer */}
      <FadeInWhenVisible delay={0.4}>
        <footer className="text-center text-sm text-gray-500 mt-16">
          ✅ Trusted by fintech startups, NBFCs, and financial institutions globally.
        </footer>
      </FadeInWhenVisible>
    </article>
  );
}
