"use client";

import ExitPopup from "@/app/components/ExitPopup";
import Image from "next/image";
import Link from "next/link";

export default function AudioVisualInstallationPage() {
  return (
    <>
      <ExitPopup />

      <section className="bg-white text-gray-900 px-6 md:px-20 py-16 font-sans">
        {/* Headline */}
        <div className="text-center max-w-4xl mx-auto mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-black tracking-tight mb-4">
            Flawless Audio-Visual Installations For Homes & Businesses
          </h1>
          <p className="text-lg md:text-xl font-medium text-gray-700 mt-2">
            We design and install high-performance A/V setups — from home theatres to conference rooms.
          </p>
        </div>

        {/* Hero Image */}
        <div className="max-w-3xl mx-auto mb-14">
          <Image
            src="/assets/tv_installation.png"
            alt="Audio Visual Installation Illustration"
            width={300}
            height={260}
            className="rounded-xl shadow-lg mx-auto"
          />
        </div>

        {/* Hook Section */}
        <div className="text-center text-xl text-gray-800 font-semibold max-w-3xl mx-auto leading-relaxed mb-12">
          From cable management to crystal-clear projection — we do it all.
          <br />
          <span className="text-indigo-800">Stress-free, professionally installed, and ready to impress.</span>
        </div>

        {/* Benefits Section */}
        <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto mb-16">
          {[
            {
              title: "📺 Wall-Mounted TVs",
              desc: "Flat panel, tilt, swivel or flush — with hidden wiring and soundbar mounting.",
            },
            {
              title: "🎤 Conference Room Setup",
              desc: "Projectors, smart boards, microphones, and video conferencing systems installed & configured.",
            },
            {
              title: "🎶 Home Theatre Solutions",
              desc: "Dolby Atmos surround systems, speaker placement, subwoofers, acoustic paneling — all covered.",
            },
            {
              title: "📡 Cable & Signal Optimization",
              desc: "No tangles. No signal drops. Clean and reliable connections every time.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-indigo-50 p-6 rounded-xl shadow-md border border-indigo-100 text-left"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-gray-700 leading-relaxed text-base font-medium">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
<div className="bg-blue-800 text-white text-center py-12 px-8 rounded-2xl max-w-3xl mx-auto shadow-xl space-y-6">
  <h2 className="text-3xl font-extrabold">Ready to Upgrade Your Space?</h2>
  <p className="text-lg font-medium">
    Our trained technicians handle everything — mounting, cabling, calibration, and cleanup.
  </p>
  <Link
    href="/contact"
    className="inline-block bg-white text-blue-800 font-bold px-8 py-3 rounded-full hover:bg-gray-100 transition-all text-lg shadow-md"
  >
    Book Installation Today
  </Link>
</div>


        {/* Reassurance */}
        <p className="text-center text-sm text-gray-500 mt-6">
          ✅ 100% Satisfaction Guaranteed. Neat Finish. Expert Team. Flexible Timing.
        </p>
      </section>
    </>
  );
}
