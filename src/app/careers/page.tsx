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

export default function CareersPage() {
  return (
    <article className="bg-gradient-to-b from-white via-gray-50 to-white text-gray-900 px-6 md:px-20 py-20 font-sans leading-relaxed">

      {/* Hero Section */}
      <FadeInWhenVisible>
        <header className="max-w-3xl mx-auto mb-16 text-center">
          <h1 className="text-5xl font-extrabold mb-6 text-gray-900 tracking-tight">
            Join Our Mission to Build the Future
          </h1>
          <p className="text-xl text-gray-600">
            We’re a team of creators, builders, and thinkers — shaping industries through technology. Think you&apos;re a fit? Let’s build together.
          </p>
        </header>
      </FadeInWhenVisible>

      {/* Hero Image */}
      <FadeInWhenVisible delay={0.1}>
        <div className="max-w-4xl mx-auto mb-16">
          <Image
            src="/careers/teamwork.png"
            alt="Teamwork and Innovation"
            width={900}
            height={600}
            className="rounded-3xl shadow-xl border border-gray-200"
          />
          <p className="text-sm text-center text-gray-400 mt-3">Illustration: Collaboration Across Borders</p>
        </div>
      </FadeInWhenVisible>

      {/* Why Join Us */}
      <FadeInWhenVisible delay={0.2}>
        <section className="max-w-5xl mx-auto mb-20 text-lg space-y-10">
          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">🚀 Why Work With Us</h2>
            <p>
              At our core, we value innovation, ownership, and growth. From flexible remote work options to AI-powered projects, you’ll work with passionate teammates solving meaningful problems.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {[
              { emoji: "🌎", title: "Global Projects", desc: "Contribute to tech solutions impacting businesses worldwide." },
              { emoji: "🧠", title: "Learn Fast", desc: "Upskill with mentorship, peer reviews, and constant experimentation." },
              { emoji: "🎯", title: "Make Impact", desc: "You’re not a cog. Every commit you push matters." },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition"
              >
                <h3 className="text-xl font-bold mb-2">{item.emoji} {item.title}</h3>
                <p className="text-gray-700">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </FadeInWhenVisible>

      {/* Open Roles */}
      <FadeInWhenVisible delay={0.3}>
        <section className="max-w-4xl mx-auto mb-20">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">💼 Open Positions</h2>
          <div className="space-y-6">
            {[
              {
                title: "Frontend Developer (React/Next.js)",
                type: "Full-time · Remote",
                desc: "Build user-first interfaces with Next.js, Tailwind, and modern tooling."
              },
              {
                title: "Flutter Mobile Developer",
                type: "Contract · India-based",
                desc: "Craft stunning cross-platform experiences with Flutter and Firebase."
              },
              {
                title: "AI Engineer",
                type: "Full-time · Hybrid",
                desc: "Work on NLP and computer vision models for real-world applications."
              }
            ].map((job, i) => (
              <div key={i} className="bg-white p-5 border border-gray-200 rounded-2xl shadow hover:shadow-md transition">
                <h3 className="text-lg font-bold text-blue-800 mb-1">{job.title}</h3>
                <p className="text-sm text-gray-500 mb-2">{job.type}</p>
                <p className="text-gray-700 mb-3">{job.desc}</p>
                <Link
                  href="/contact"
                  className="inline-block text-blue-700 font-medium hover:underline"
                >
                  Apply Now →
                </Link>
              </div>
            ))}
          </div>
        </section>
      </FadeInWhenVisible>

      {/* CTA */}
      <FadeInWhenVisible delay={0.4}>
        <section className="bg-gradient-to-r from-gray-900 to-gray-700 text-white text-center py-14 px-10 rounded-3xl max-w-4xl mx-auto shadow-2xl space-y-6">
          <h2 className="text-4xl font-bold leading-tight">Ready to Build the Next Big Thing?</h2>
          <p className="text-lg font-light">Whether you’re into code, design, marketing, or AI — we want to hear from you.</p>
          <Link
            href="/contact"
            className="inline-block bg-white text-gray-900 font-semibold px-8 py-3 rounded-full hover:bg-gray-100 transition-all text-lg shadow-md"
          >
            📬 Send Your Resume
          </Link>
        </section>
      </FadeInWhenVisible>

      {/* Footer */}
      <FadeInWhenVisible delay={0.5}>
        <footer className="text-center text-sm text-gray-500 mt-16">
          🔗 Equal Opportunity Employer · Remote Friendly · Passion Required.
        </footer>
      </FadeInWhenVisible>
    </article>
  );
}
