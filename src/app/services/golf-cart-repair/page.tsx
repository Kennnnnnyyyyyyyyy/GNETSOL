"use client";

import ExitPopup from "@/app/components/ExitPopup";
import Typewriter from "@/app/components/Typewriter";
import Image from "next/image";
import Link from "next/link";

export default function GolfCartServicePage() {
  return (
    <>
      <ExitPopup />

      <section className="bg-white text-gray-900 px-6 md:px-20 py-16 font-sans">
        {/* Funnel Headline */}
        <div className="text-center max-w-4xl mx-auto mb-10 min-h-[6rem]">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-black font-mono tracking-tight mb-4">
            <span className="inline-block">
              <Typewriter
                words={[
                  "Golf Cart Sales & Service",
                  "Expert Repairs. Hassle-Free Maintenance.",
                  "Custom Upgrades Available",
                  "Batteries. Tyres. Motors. Done Right.",
                  "Pickup & Delivery Available",
                ]}
                typingSpeed={60}
                deletingSpeed={null}
                delayBetween={2500}
                className=""
              />
            </span>
            <span className="blinking-cursor">█</span>
          </h1>
          <p className="text-lg md:text-xl font-medium text-gray-700 mt-2">
            Serving golf resorts, residential communities, and businesses across Australia.
          </p>
        </div>

        {/* Hero Image */}
        <div className="max-w-3xl mx-auto mb-14">
          <Image
            src="/assets/golf_repair_funnel.png"
            alt="Golf Cart Illustration"
            width={300}
            height={280}
            className="rounded-xl shadow-lg mx-auto"
          />
        </div>

        {/* Hook Section */}
        <div className="text-center text-xl text-gray-800 font-semibold max-w-3xl mx-auto leading-relaxed mb-12">
          Whether you&apos;re managing a fleet or a personal cart —
          <br />
          <span className="text-green-800">we keep your wheels turning smoothly.</span>
        </div>

        {/* Benefits Section */}
        <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto mb-16">
          {[
            {
              title: "🔋 Battery Testing & Replacement",
              desc: "We supply and install top-tier batteries with diagnostic testing included.",
            },
            {
              title: "🛞 Tyre Change & Alignment",
              desc: "Flat tyres, wear-outs or wobbly rides — we handle them all on-site or off-site.",
            },
            {
              title: "🧰 Motor Servicing & Repairs",
              desc: "Complete motor health checks, replacements and fine-tuning available.",
            },
            {
              title: "🚚 Pickup & Delivery",
              desc: "We offer scheduled collection and return for your golf carts across suburbs.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-green-50 p-6 rounded-xl shadow-md border border-green-100 text-left"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-gray-700 leading-relaxed text-base font-medium">{item.desc}</p>
            </div>
          ))}
        </div>

      {/* CTA Section */}
{/* CTA Section with Cart Overlay */}
<div className="relative bg-green-800 text-white text-center py-12 px-8 rounded-2xl max-w-3xl mx-auto shadow-xl space-y-6">
  {/* Golf Cart Overlay */}
  <Image
  src="/assets/golf_cart.png"
  alt="Golf Cart"
  width={190}
  height={190}
  className="absolute -top-10 right-[-40px] z-10 drop-shadow-xl"
/>


  <h2 className="text-3xl font-extrabold">Need Help With Your Golf Cart?</h2>
  <p className="text-lg font-medium">
    Get expert service today. Book a check-up, repair, or upgrade — we come to you!
  </p>
  <Link
    href="/contact"
    className="inline-block bg-blue-600 text-white font-bold px-8 py-3 rounded-full hover:bg-blue-700 transition-all text-lg shadow-md"
  >
    Schedule Service Now
  </Link>
</div>




        {/* Reassurance */}
        <p className="text-center text-sm text-gray-500 mt-6">
          ✅ Trusted by golf courses and residents. Competitive pricing. Satisfaction guaranteed.
        </p>
      </section>
    </>
  );
}
