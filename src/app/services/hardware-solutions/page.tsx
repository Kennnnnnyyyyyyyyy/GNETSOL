"use client";

import ExitPopup from "@/app/components/ExitPopup";
import Image from "next/image";
import Link from "next/link";

export default function HardwareSolutionsPage() {
  return (
    <>
      <ExitPopup />

      <section className="bg-white text-gray-900 px-6 md:px-20 py-16 font-sans">
        {/* Headline */}
        <div className="text-center max-w-4xl mx-auto mb-10 min-h-[6rem]">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-black font-mono tracking-tight mb-4">
            Enterprise-Grade Hardware, Delivered & Supported
          </h1>
          <p className="text-lg md:text-xl font-medium text-gray-700 mt-2">
            From servers and routers to accessories — get the best gear with expert setup & support.
          </p>
        </div>

        {/* Hero Image */}
        <div className="max-w-3xl mx-auto mb-14">
          <Image
            src="/assets/hardware-icon.png"
            alt="Hardware Illustration"
            width={300}
            height={280}
            className="mx-auto"
          />
        </div>

        {/* Hook */}
        <div className="text-center text-xl text-gray-800 font-semibold max-w-3xl mx-auto leading-relaxed mb-12">
          Whether you’re launching a startup or scaling a datacenter —<br />
          <span className="text-blue-900">we’ve got the hardware and expertise you need.</span>
        </div>

        {/* Benefits */}
        <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto mb-16">
          {[
            {
              title: "🖥️ Servers & Networking",
              desc: "Rack servers, NAS, routers, switches, and all components from trusted OEMs.",
            },
            {
              title: "🔌 Accessories & Peripherals",
              desc: "Cables, power supplies, monitors, keyboards, CCTV — fully stocked and customizable.",
            },
            {
              title: "🧑‍🔧 Installation & Setup",
              desc: "End-to-end setup, rack mounting, cable management, firewall configuration and more.",
            },
            {
              title: "⚙️ On-Site AMC & Support",
              desc: "24/7 support with annual maintenance contracts. Priority service for businesses.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-blue-50 p-6 rounded-xl shadow-md border border-blue-100 text-left"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-gray-700 leading-relaxed text-base font-medium">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="bg-blue-900 text-white text-center py-12 px-8 rounded-2xl max-w-3xl mx-auto shadow-xl space-y-6">
          <h2 className="text-3xl font-extrabold">Need Hardware Delivered & Set Up?</h2>
          <p className="text-lg font-medium">
            Talk to our specialists and get a quote tailored to your needs — big or small.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-blue-900 font-bold px-8 py-3 rounded-full hover:bg-gray-100 transition-all text-lg shadow-md"
          >
            Book a Free Consultation
          </Link>
        </div>

        {/* Reassurance */}
        <p className="text-center text-sm text-gray-500 mt-6">
          ✅ Certified partnerships with Dell, Cisco, HP, and more. Fast delivery. Expert support.
        </p>
      </section>
    </>
  );
}
