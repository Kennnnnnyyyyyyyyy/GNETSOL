"use client";

import ExitPopup from "@/app/components/ExitPopup";
import Image from "next/image";
import Link from "next/link";

export default function DigitalMarketingPage() {
  return (
    <>
      <ExitPopup />

      <section className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 px-6 md:px-20 py-16 font-sans">
        {/* Headline */}
        <div className="text-center max-w-4xl mx-auto mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-black dark:text-white tracking-tight mb-4">
            Grow Your Business with Digital Marketing
          </h1>
          <p className="text-lg md:text-xl font-medium text-gray-700 dark:text-gray-300">
            SEO. Ads. Social. We handle it all — you focus on running your business.
          </p>
        </div>

        {/* Hero Image */}
        <div className="max-w-3xl mx-auto mb-14">
          <Image
            src="/assets/digital_media.png"
            alt="Digital Marketing Illustration"
            width={500}
            height={300}
            className="mx-auto rounded-xl shadow-lg"
          />
        </div>

        {/* Hook */}
        <div className="text-center text-xl text-gray-800 dark:text-gray-300 font-semibold max-w-3xl mx-auto leading-relaxed mb-12">
          Be found by more people. <br />
          <span className="text-blue-700 dark:text-blue-300">Rank higher. Convert faster. Sell more.</span>
        </div>

        {/* Benefits */}
        <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto mb-16">
          {[
            {
              title: "📈 Search Engine Optimization (SEO)",
              desc: "Get found on Google. We boost your rankings and organic traffic.",
            },
            {
              title: "📊 Google & Meta Ads",
              desc: "Target the right audience with ROI-driven campaigns and conversions.",
            },
            {
              title: "🎯 Social Media Strategy",
              desc: "Content planning, reels, and post boosts — build a loyal following.",
            },
            {
              title: "💡 Branding & Design",
              desc: "Professional graphics, landing pages, and brand voice that sell.",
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

        {/* CTA Section */}
        <div className="bg-blue-800 dark:bg-blue-700 text-white text-center py-12 px-8 rounded-2xl max-w-3xl mx-auto shadow-xl space-y-6">
          <h2 className="text-3xl font-extrabold">Let’s Launch Your Growth Strategy</h2>
          <p className="text-lg font-medium">
            We’ll build a marketing funnel that attracts, engages, and converts.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-blue-800 font-bold px-8 py-3 rounded-full hover:bg-gray-100 transition-all text-lg shadow-md"
          >
            Book a Free Marketing Audit
          </Link>
        </div>

        {/* Reassurance */}
        <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-6">
          ✅ Trusted by SMEs across India. Transparent pricing. Real results.
        </p>
      </section>
    </>
  );
}
