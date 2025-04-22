"use client";

import ExitPopup from "@/app/components/ExitPopup";
import Image from "next/image";
import Link from "next/link";

export default function AMCAndSupportPage() {
  return (
    <>
      <ExitPopup />

      <section className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 px-6 md:px-20 py-16 font-sans">
        {/* Headline */}
        <div className="text-center max-w-4xl mx-auto mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-black dark:text-white tracking-tight mb-4">
            Reliable AMC & Tech Support — So You Don’t Have To Worry
          </h1>
          <p className="text-lg md:text-xl font-medium text-gray-700 dark:text-gray-300 mt-2">
            Keep your systems running like clockwork with our annual maintenance contracts and 24/7 tech support.
          </p>
        </div>

        {/* Hero Image */}
        <div className="max-w-3xl mx-auto mb-14">
          <Image
            src="/assets/support-icon.png"
            alt="AMC & Support Illustration"
            width={300}
            height={280}
            className="rounded-xl shadow-lg mx-auto"
          />
        </div>

        {/* Hook Section */}
        <div className="text-center text-xl text-gray-800 dark:text-gray-300 font-semibold max-w-3xl mx-auto leading-relaxed mb-12">
          Reduce downtimes, eliminate fire-fighting, and give your staff peace of mind.
          <br />
          <span className="text-blue-900 dark:text-blue-300">
            We handle the tech — you focus on growth.
          </span>
        </div>

        {/* Benefits */}
        <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto mb-16">
          {[
            {
              title: "🛠️ Annual Maintenance Contracts",
              desc: "Scheduled system health checks, updates, patching, and proactive monitoring.",
            },
            {
              title: "📞 24/7 Technical Support",
              desc: "Reach our expert engineers anytime — by phone, chat, or remote desktop.",
            },
            {
              title: "⚙️ Hardware & Software Troubleshooting",
              desc: "From broken printers to software crashes, we resolve it all — fast.",
            },
            {
              title: "🧠 Preventive Maintenance",
              desc: "We fix small issues before they snowball. Stay ahead of failures.",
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

        {/* CTA */}
        <div className="bg-blue-900 dark:bg-blue-800 text-white text-center py-12 px-8 rounded-2xl max-w-3xl mx-auto shadow-xl space-y-6">
          <h2 className="text-3xl font-extrabold">Never Worry About IT Issues Again</h2>
          <p className="text-lg font-medium">
            Our team becomes your extended support arm — proactive, fast, and reliable.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-blue-900 font-bold px-8 py-3 rounded-full hover:bg-gray-100 transition-all text-lg shadow-md"
          >
            Talk to Our Support Team
          </Link>
        </div>

        {/* Reassurance */}
        <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-6">
          ✅ Trusted by enterprises, schools & startups. No lock-in. No hidden charges.
        </p>
      </section>
    </>
  );
}
