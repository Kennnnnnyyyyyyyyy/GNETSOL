"use client";

import ExitPopup from "@/app/components/ExitPopup";
import Image from "next/image";
import Link from "next/link";

export default function CybersecurityPage() {
  return (
    <>
      <ExitPopup />

      <section className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 px-6 md:px-20 py-16 font-sans">
        {/* Headline */}
        <div className="text-center max-w-4xl mx-auto mb-10 min-h-[6rem]">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-black dark:text-white font-mono tracking-tight mb-4">
            Elite Cybersecurity Services by the India&apos;s Top Ethical Hacker
          </h1>
          <p className="text-lg md:text-xl font-medium text-gray-700 dark:text-gray-300 mt-2">
            Defense beyond firewalls — experience ethical hacking, advanced threat intelligence,
            and 360-degree digital protection.
          </p>
        </div>

        {/* Hero Image */}
        <div className="max-w-3xl mx-auto mb-14">
          <Image
            src="/assets/security-icon.png"
            alt="Cybersecurity Shield"
            width={300}
            height={280}
            className="mx-auto"
          />
        </div>

        {/* Hook */}
        <div className="text-center text-xl text-gray-800 dark:text-gray-300 font-semibold max-w-3xl mx-auto leading-relaxed mb-12">
          From military-grade encryption to ethical hacking assessments —
          <br />
          <span className="text-red-800 dark:text-red-400">
            we don&apos;t just defend, we outsmart the attackers.
          </span>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto mb-16">
          {[
            {
              title: "🛡️ Penetration Testing (Black Box & White Box)",
              desc: "Simulate real-world cyberattacks to discover vulnerabilities before hackers do.",
            },
            {
              title: "🧠 Threat Intelligence & Monitoring",
              desc: "Real-time threat detection with AI-powered SOC, SIEM, and MITRE ATT&CK frameworks.",
            },
            {
              title: "🔐 Encryption & Data Privacy",
              desc: "Zero Trust Architecture, AES-256, SSL pinning, and encrypted tunnels for full data protection.",
            },
            {
              title: "🦠 Malware & Ransomware Protection",
              desc: "Behavioral analysis, sandboxing, and live incident response to neutralize threats instantly.",
            },
            {
              title: "🛠️ Security Audits & Compliance",
              desc: "ISO 27001, GDPR, HIPAA, PCI-DSS — we audit, harden, and certify your infrastructure.",
            },
            {
              title: "🌐 Web & Mobile App Security",
              desc: "Full-stack audits, code review, reverse engineering protection & secure DevSecOps pipelines.",
            },
            {
              title: "🧑‍💻 Ethical Hacking & Red Team Ops",
              desc: "Industry-best Red Team simulated attacks using custom-built exploits and zero-days.",
            },
            {
              title: "📶 Network & Infrastructure Hardening",
              desc: "Segmentation, intrusion detection systems, VPNs, firewall optimization, and more.",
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
          <h2 className="text-3xl font-extrabold">Your Digital Fortress Starts Here</h2>
          <p className="text-lg font-medium">
            Book a live demo or request a vulnerability assessment — personally led by a top ethical hacker.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-blue-700 hover:bg-blue-800 text-white font-bold px-8 py-3 rounded-full transition-all text-lg shadow-md"
          >
            Book a Cybersecurity Audit
          </Link>
        </div>

        {/* Reassurance */}
        <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-6">
          ✅ Certified Ethical Hacker | CEH | OSCP | CISSP | Zero-Day Research | 24/7 Cyber Defense
        </p>
      </section>
    </>
  );
}
