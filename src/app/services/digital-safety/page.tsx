"use client";

import ExitPopup from "@/app/components/ExitPopup";
import Image from "next/image";
import Link from "next/link";

export default function CyberHelpPage() {
  return (
    <>
      <ExitPopup />

      <section className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 px-6 md:px-20 py-16 font-sans">
        {/* Headline */}
        <div className="text-center max-w-4xl mx-auto mb-10 min-h-[6rem]">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-black dark:text-white font-mono tracking-tight mb-4">
            Cyber Fraud Help for Victims — Individuals & Businesses
          </h1>
          <p className="text-lg md:text-xl font-medium text-gray-700 dark:text-gray-300 mt-2">
            Ransomware? Hacked? Data stolen? Our elite team restores control, recovers data,
            and helps you fight back.
          </p>
        </div>

        {/* Hero Image */}
        <div className="max-w-3xl mx-auto mb-14">
          <Image
            src="/assets/fraud-help.png"
            alt="Cyber Fraud Recovery"
            width={300}
            height={280}
            className="mx-auto"
          />
        </div>

        {/* Hook */}
        <div className="text-center text-xl text-gray-800 dark:text-gray-300 font-semibold max-w-3xl mx-auto leading-relaxed mb-12">
          Whether you&apos;re a corporate, startup, or individual —
          <br />
          <span className="text-red-800 dark:text-red-400">
            we act fast, recover what matters, and help law enforcement bring justice.
          </span>
        </div>

        {/* Services */}
        <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto mb-16">
          {[
            {
              title: "🧑‍💻 Account Hacking & Recovery",
              desc: "Email, social media, or device access hijacked? We help regain control, secure assets, and prevent recurrence.",
            },
            {
              title: "🦠 Virus, Malware & Ransomware Removal",
              desc: "Clean infected systems, restore data, and rebuild secure environments with forensic-grade tools.",
            },
            {
              title: "📁 Data Recovery & Secure Backup",
              desc: "Lost files due to cyberattacks or malicious insiders? We recover data and implement future-proof storage solutions.",
            },
            {
              title: "💼 Business System Compromise",
              desc: "Hacked websites, payment fraud, or stolen customer data? We triage, secure, and help notify stakeholders appropriately.",
            },
            {
              title: "🕵️‍♂️ Digital Forensics & Evidence Reports",
              desc: "Our experts collect digital evidence, identify perpetrators, and prepare detailed forensic reports for use in investigations.",
            },
            {
              title: "⚖️ Legal Referrals for Cybercrime",
              desc: "While we don't provide legal services, we can refer certified cybercrime legal experts and support them with technical findings.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-red-50 dark:bg-gray-800 p-6 rounded-xl shadow-md border border-red-100 dark:border-red-400 text-left"
            >
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{item.title}</h3>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-base font-medium">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="bg-red-900 dark:bg-red-800 text-white text-center py-12 px-8 rounded-2xl max-w-3xl mx-auto shadow-xl space-y-6">
          <h2 className="text-3xl font-extrabold">Don’t Panic — We’ve Got Your Back</h2>
          <p className="text-lg font-medium">
            Speak to a cybersecurity expert now. We’ll assess your situation and provide a clear action plan.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-blue-700 hover:bg-blue-800 text-white font-bold px-8 py-3 rounded-full transition-all text-lg shadow-md"
          >
            Talk to an Expert
          </Link>
        </div>

        {/* Credibility Footer */}
        <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-6">
          ✅ Trusted by Individuals, Businesses & Law Enforcement | CEH | OSCP | 24/7 Incident Response Team
        </p>
      </section>
    </>
  );
}
