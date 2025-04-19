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

export default function ManufacturingPage() {
  return (
    <article className="bg-gradient-to-b from-white via-gray-50 to-white text-gray-900 px-6 md:px-20 py-20 font-sans leading-relaxed">

      {/* Hero Section */}
      <FadeInWhenVisible>
        <header className="max-w-3xl mx-auto mb-16 text-center">
          <h1 className="text-5xl font-extrabold mb-6 text-gray-900 tracking-tight">
            Digitizing the Manufacturing Industry
          </h1>
          <p className="text-xl text-gray-600">
            How we enabled manufacturers to automate production, track supply chains, and reduce downtime with smart tech.
          </p>
        </header>
      </FadeInWhenVisible>

      {/* Hero Image */}
      <FadeInWhenVisible delay={0.1}>
        <div className="max-w-4xl mx-auto mb-16 relative z-10">
          <Image
            src="/assets/manufacturing.png"
            alt="Smart Manufacturing"
            width={900}
            height={600}
            className="rounded-3xl shadow-xl border border-gray-200"
          />
          <p className="text-sm text-center text-gray-400 mt-3">Illustration: Industry 4.0 in Action</p>
        </div>
      </FadeInWhenVisible>

      {/* Problem & Approach */}
      <FadeInWhenVisible delay={0.2}>
        <section className="max-w-3xl mx-auto mb-20 space-y-10 text-lg">
          <div>
            <h2 className="text-2xl font-semibold mb-2 text-gray-800">⚠️ The Challenge</h2>
            <p>
              Manufacturers were grappling with manual quality checks, delayed logistics, rising costs, and lack of real-time production insights.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold mb-2 text-gray-800">💡 Our Approach</h2>
            <p>
              We deployed IoT-enabled sensors, automated workflows, predictive maintenance algorithms, and integrated ERP dashboards.
            </p>
          </div>
        </section>
      </FadeInWhenVisible>

      {/* Solutions Grid */}
      <section className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 mb-24">
        {[
          { icon: "🏭", title: "Smart Factories", desc: "Sensor-powered shop floors that provide real-time visibility and operational control." },
          { icon: "🔄", title: "Automated Workflows", desc: "Seamless production line automation to eliminate manual errors and speed up processes." },
          { icon: "📊", title: "Predictive Maintenance", desc: "AI models that detect anomalies and prevent costly machine breakdowns before they happen." },
          { icon: "🚛", title: "Supply Chain Visibility", desc: "End-to-end logistics tracking to optimize inventory, shipping, and procurement." }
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
            <li><span className="font-bold">30% reduction</span> in machine downtime through predictive alerts</li>
            <li><span className="font-bold">+50% efficiency</span> in production lines with automation</li>
            <li><span className="font-bold">Real-time tracking</span> reduced logistics delays by 45%</li>
            <li><span className="font-bold">Centralized insights</span> improved executive decision-making speed</li>
          </ul>
        </section>
      </FadeInWhenVisible>

      {/* CTA Section */}
      <FadeInWhenVisible delay={0.3}>
        <section className="bg-gradient-to-r from-gray-800 to-gray-700 text-white text-center py-14 px-10 rounded-3xl max-w-4xl mx-auto shadow-2xl space-y-6">
          <h2 className="text-4xl font-bold leading-tight">Future-Proof Your Factory Floor</h2>
          <p className="text-lg font-light">We bring smart industry solutions that reduce waste and boost output. Let’s talk transformation.</p>
          <Link
            href="/contact"
            className="inline-block bg-white text-gray-800 font-semibold px-8 py-3 rounded-full hover:bg-gray-100 transition-all text-lg shadow-md"
          >
            📞 Book a Manufacturing Consultation
          </Link>
        </section>
      </FadeInWhenVisible>

      {/* Footer */}
      <FadeInWhenVisible delay={0.4}>
        <footer className="text-center text-sm text-gray-500 mt-16">
          ✅ Trusted by factories, warehouses, and supply chain leaders across Asia.
        </footer>
      </FadeInWhenVisible>
    </article>
  );
}
