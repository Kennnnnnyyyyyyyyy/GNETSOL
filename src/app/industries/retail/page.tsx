"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

// Fancy fade + slide up reveal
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

export default function Page() {
  return (
    <article className="bg-gradient-to-b from-white via-blue-50 to-white text-gray-900 px-6 md:px-20 py-20 font-sans leading-relaxed">
      
      {/* Hero Section */}
      <FadeInWhenVisible>
        <header className="max-w-3xl mx-auto mb-16 text-center">
          <h1 className="text-5xl font-extrabold mb-6 text-blue-900 tracking-tight">
            How We Empowered Retail with Smart Technology
          </h1>
          <p className="text-xl text-gray-600">
            A deep dive into our tech revolution—transforming retail from chaotic to cutting-edge.
          </p>
        </header>
      </FadeInWhenVisible>

      {/* Hero Image */}
      <FadeInWhenVisible delay={0.1}>
        <div className="max-w-4xl mx-auto mb-16 relative z-10">
          <Image
            src="/assets/retail_industry.png"
            alt="Retail Technology"
            width={900}
            height={600}
            className="rounded-3xl shadow-xl border border-gray-200"
          />
          <p className="text-sm text-center text-gray-400 mt-3">Illustration: Smart Retail Infrastructure</p>
        </div>
      </FadeInWhenVisible>

      {/* Problem & Approach */}
      <FadeInWhenVisible delay={0.2}>
        <section className="max-w-3xl mx-auto mb-20 space-y-10 text-lg">
          <div>
            <h2 className="text-2xl font-semibold mb-2 text-blue-800">⚠️ The Challenge</h2>
            <p>
              Traditional retailers were drowning in manual processes and poor customer retention. They needed to modernize—fast—without losing their essence.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold mb-2 text-blue-800">💡 Our Approach</h2>
            <p>
              We delivered modular retail tools: plug-and-play POS, data intelligence, fraud prevention, and seamless online channel integration.
            </p>
          </div>
        </section>
      </FadeInWhenVisible>

      {/* Sexy Solutions Grid */}
      <section className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 mb-24">
        {[
          { icon: "🛍️", title: "Smart POS & Inventory", desc: "Cloud POS with real-time stock sync and alerts for smarter restocking." },
          { icon: "📈", title: "Customer Insights", desc: "Predict buying patterns with advanced analytics and loyalty logic." },
          { icon: "🔒", title: "Secure Payments", desc: "PCI-compliant payment flows & AI fraud detection baked in." },
          { icon: "📦", title: "eCommerce Integration", desc: "Auto-sync your Shopify, WooCommerce & marketplace inventory." }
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
            <li><span className="font-bold">3x faster</span> checkout speeds using our POS system</li>
            <li><span className="font-bold">28% boost</span> in retention with predictive offers</li>
            <li><span className="font-bold">Zero breaches</span> thanks to our secure gateways</li>
            <li><span className="font-bold">Online expansion</span> via instant eCommerce sync</li>
          </ul>
        </section>
      </FadeInWhenVisible>

      {/* Sexy CTA Section */}
      <FadeInWhenVisible delay={0.3}>
        <section className="bg-gradient-to-r from-blue-800 to-blue-600 text-white text-center py-14 px-10 rounded-3xl max-w-4xl mx-auto shadow-2xl space-y-6">
          <h2 className="text-4xl font-bold leading-tight">Let’s Build Your Smart Store</h2>
          <p className="text-lg font-light">We bring the tech, you bring the vision. Let’s digitize your retail experience today.</p>
          <Link
            href="/contact"
            className="inline-block bg-white text-blue-800 font-semibold px-8 py-3 rounded-full hover:bg-gray-100 transition-all text-lg shadow-md"
          >
            🚀 Book Your Free Consultation
          </Link>
        </section>
      </FadeInWhenVisible>

      {/* Footer */}
      <FadeInWhenVisible delay={0.4}>
        <footer className="text-center text-sm text-gray-500 mt-16">
          ✅ Trusted by boutiques, franchises, and retail enterprises across Australia.
        </footer>
      </FadeInWhenVisible>
    </article>
  );
}
