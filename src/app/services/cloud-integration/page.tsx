"use client";

import ExitPopup from "@/app/components/ExitPopup";
import Image from "next/image";
import Link from "next/link";

export default function CloudIntegrationPage() {
  return (
    <>
      <ExitPopup />

      <section className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 px-6 md:px-20 py-16 font-sans">
        {/* Headline */}
        <div className="text-center max-w-4xl mx-auto mb-10 min-h-[6rem]">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-black dark:text-white font-mono tracking-tight mb-4">
            Smart Cloud Integration for Modern Businesses
          </h1>
          <p className="text-lg md:text-xl font-medium text-gray-700 dark:text-gray-300 mt-2">
            Migrate, scale, and manage your operations on the cloud — securely and efficiently.
          </p>
        </div>

        {/* Hero Image */}
        <div className="max-w-3xl mx-auto mb-14">
          <Image
            src="/assets/cloud-icon.png"
            alt="Cloud Integration"
            width={300}
            height={280}
            className="mx-auto"
          />
        </div>

        {/* Hook */}
        <div className="text-center text-xl text-gray-800 dark:text-gray-300 font-semibold max-w-3xl mx-auto leading-relaxed mb-12">
          From cloud migration to hybrid infrastructure —
          <br />
          <span className="text-blue-900 dark:text-blue-300">
            we make the cloud work for your business.
          </span>
        </div>

        {/* Benefits */}
        <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto mb-16">
          {[
            {
              title: "☁️ Cloud Migration",
              desc: "Move your data, applications, and services to the cloud with zero downtime.",
            },
            {
              title: "🧩 Hybrid & Multi-Cloud Setup",
              desc: "Build infrastructure across AWS, Azure, GCP or your own on-prem setup — seamlessly connected.",
            },
            {
              title: "🔐 Cloud Security & Compliance",
              desc: "Implement secure policies, data encryption, backups, and meet compliance standards.",
            },
            {
              title: "📊 Monitoring & Optimization",
              desc: "Track usage, reduce cloud spend, and auto-scale for performance and savings.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-blue-50 dark:bg-gray-800 p-6 rounded-xl shadow-md border border-blue-100 dark:border-gray-700 text-left"
            >
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                {item.title}
              </h3>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-base font-medium">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="bg-blue-900 dark:bg-blue-800 text-white text-center py-12 px-8 rounded-2xl max-w-3xl mx-auto shadow-xl space-y-6">
          <h2 className="text-3xl font-extrabold">Ready to Scale with the Cloud?</h2>
          <p className="text-lg font-medium">
            Let our experts help you harness the cloud — the right way.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-blue-900 font-bold px-8 py-3 rounded-full hover:bg-gray-100 transition-all text-lg shadow-md"
          >
            Request Free Consultation
          </Link>
        </div>

        {/* Reassurance */}
        <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-6">
          ✅ 100% Secure | Fully Managed | Certified Cloud Engineers | AWS, Azure, GCP
        </p>
      </section>
    </>
  );
}
