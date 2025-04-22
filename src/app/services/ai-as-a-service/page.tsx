"use client";

import ExitPopup from "@/app/components/ExitPopup";
import Typewriter from "@/app/components/Typewriter";
import Image from "next/image";
import Link from "next/link";

export default function AIAsAServicePage() {
  return (
    <>
      <ExitPopup />
      <section className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 px-6 md:px-20 py-16 font-sans">
        {/* Funnel Headline */}
        <div className="text-center max-w-4xl mx-auto mb-10 min-h-[6rem]">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-black dark:text-white font-mono tracking-tight mb-4">
            <span className="inline-block">
              <Typewriter
                words={[
                  "Meet Your AI Front Desk",
                  "Trained Once. Works 24/7.",
                  "Book. Answer. Convert — Automatically.",
                  "AI That Talks Like Your Team",
                  "Built for Aussie Businesses",
                ]}
                typingSpeed={60}
                delayBetween={2500}
              />
            </span>
            <span className="blinking-cursor">█</span>
          </h1>
          <p className="text-lg md:text-xl font-medium text-gray-700 dark:text-gray-300 mt-2">
            From local cafés to clinics and tradies — discover how this smart tool handles customer service 24/7
          </p>
        </div>

        {/* Hero Image */}
        <div className="max-w-3xl mx-auto mb-14">
          <Image
            src="/assets/agent-ai.png"
            alt="AI Agent Illustration"
            width={256}
            height={250}
            className="rounded-xl shadow-lg mx-auto"
          />
        </div>

        {/* Hook Section */}
        <div className="text-center text-xl text-gray-800 dark:text-gray-300 font-semibold max-w-3xl mx-auto leading-relaxed mb-12">
          You don’t need to hire more staff to handle enquiries.
          <br />
          <span className="text-blue-900 dark:text-blue-300">Let an AI Agent do the talking — day or night.</span>
        </div>

        {/* Benefits Section */}
        <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto mb-16">
          {[
            {
              title: "📞 Speaks Like a Local",
              desc: "Voice bots with local accent and casual tone — your customers feel right at home.",
            },
            {
              title: "💬 Answers Customer Queries",
              desc: "Enquiries, opening hours, pricing, availability — all answered automatically.",
            },
            {
              title: "🤖 Virtual Receptionist",
              desc: "Kiosks or tablets that greet customers and handle bookings in-store.",
            },
            {
              title: "📅 Bookings & Payments",
              desc: "Fully integrated with your calendar and payment tools — zero hassle.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-blue-50 dark:bg-gray-800 p-6 rounded-xl shadow-md border border-blue-100 dark:border-gray-700 text-left"
            >
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{item.title}</h3>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-base font-medium">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Trust Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-2xl font-bold text-blue-900 dark:text-blue-300 mb-2">
            Trusted by Local Businesses Across India
          </h2>
          <p className="text-lg text-gray-700 dark:text-gray-300 font-medium">
            Salons in Bengaluru, cafés in Delhi, physios in Mumbai — everyone is upgrading with AI to cut costs and improve service.
          </p>
        </div>

        {/* CTA Section */}
        <div className="bg-blue-900 dark:bg-blue-800 text-white text-center py-12 px-8 rounded-2xl max-w-3xl mx-auto shadow-xl space-y-6">
          <h2 className="text-3xl font-extrabold">Let Your Business Talk to Customers — 24/7</h2>
          <p className="text-lg font-medium">
            Start with a chatbot or go full voice. We&apos;ll train it for your business — no tech jargon, no fuss.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-blue-900 font-bold px-8 py-3 rounded-full hover:bg-gray-100 transition-all text-lg shadow-md"
          >
            Book a Free Demo
          </Link>
        </div>

        {/* Reassurance */}
        <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-6">
          ✅ 100% India-based support. No credit card required. Just results.
        </p>
      </section>
    </>
  );
}
