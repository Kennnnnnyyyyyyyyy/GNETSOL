"use client";

import Image from "next/image";
import Link from "next/link";
import ExitPopup from "@/app/components/ExitPopup";
import Typewriter from "@/app/components/Typewriter";

export default function ITConsultingPage() {
  return (
    <>
      <ExitPopup />

      <section className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 px-6 md:px-20 py-16 font-sans">
        {/* Headline */}
        <div className="text-center max-w-4xl mx-auto mb-10 min-h-[6rem]">
          <h1 className="text-4xl md:text-5xl font-extrabold text-black dark:text-white font-mono tracking-tight mb-4 leading-tight">
            <Typewriter
              words={[
                "Strategic IT Consulting for Modern Businesses",
                "Plan. Scale. Transform — With Confidence.",
                "Your Growth, Backed by Tech Expertise.",
              ]}
              typingSpeed={60}
              deletingSpeed={null}
              delayBetween={2500}
            />
            <span className="blinking-cursor">█</span>
          </h1>
          <p className="text-lg md:text-xl font-medium text-gray-700 dark:text-gray-300 mt-2">
            Empower your organization with tailored IT strategies, infrastructure planning, and technical execution.
          </p>
        </div>

        {/* Hero Image */}
        <div className="max-w-3xl mx-auto mb-14">
          <Image
            src="/assets/it-consultancy.png"
            alt="IT Consulting Illustration"
            width={360}
            height={280}
            className="rounded-xl shadow-lg mx-auto"
          />
        </div>

        {/* Hook */}
        <div className="text-center text-xl text-gray-800 dark:text-gray-300 font-semibold max-w-3xl mx-auto leading-relaxed mb-12">
          Whether you&apos;re a startup or scaling enterprise —
          <br />
          <span className="text-blue-800 dark:text-blue-300">
            our experts bridge your business goals with the right tech stack.
          </span>
        </div>

        {/* Services */}
        <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto mb-16">
          {[
            {
              title: "📈 Digital Transformation",
              desc: "Align your digital goals with your business vision. We'll map out the journey and execute it.",
            },
            {
              title: "🏗️ Infrastructure Planning",
              desc: "Get expert recommendations on hardware, cloud, networking, and architecture decisions.",
            },
            {
              title: "🔍 Vendor & Tech Stack Selection",
              desc: "We compare tools, platforms, and partners — so you don’t have to. Make the best choice, faster.",
            },
            {
              title: "👥 CTO-as-a-Service",
              desc: "Don’t hire a full-time CTO. Get executive-level guidance for a fraction of the cost.",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-blue-50 dark:bg-gray-800 p-6 rounded-xl shadow-md border border-blue-100 dark:border-gray-700 text-left"
            >
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{item.title}</h3>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-base font-medium">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="bg-blue-800 dark:bg-blue-700 text-white text-center py-12 px-8 rounded-2xl max-w-3xl mx-auto shadow-xl space-y-6">
          <h2 className="text-3xl font-extrabold">Let’s Map Your Tech Roadmap</h2>
          <p className="text-lg font-medium">
            Book a free consultation to discuss your goals and how we can help you execute a future-proof IT strategy.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-blue-800 font-bold px-8 py-3 rounded-full hover:bg-gray-100 transition-all text-lg shadow-md"
          >
            Book a Free Consultation
          </Link>
        </div>

        {/* Reassurance */}
        <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-6">
          ✅ Proven results. Vendor-agnostic advice. 100% tailored to your business.
        </p>
      </section>
    </>
  );
}
