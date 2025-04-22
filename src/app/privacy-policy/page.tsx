"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

// Fade-in animation component
function FadeInWhenVisible({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <article className="bg-gradient-to-b from-white via-gray-50 to-white text-gray-900 px-6 md:px-20 py-20 font-sans leading-relaxed max-w-4xl mx-auto">
      <FadeInWhenVisible>
        <header className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Privacy Policy</h1>
          <p className="text-lg text-gray-600">Effective Date: January 1, 2025</p>
        </header>
      </FadeInWhenVisible>

      <FadeInWhenVisible delay={0.1}>
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">1. Introduction</h2>
          <p>
            We are committed to protecting your personal information and your right to privacy. This policy explains how we collect, use, store, and safeguard your data when you use our website or services.
          </p>
        </section>
      </FadeInWhenVisible>

      <FadeInWhenVisible delay={0.2}>
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">2. Information We Collect</h2>
          <p>We may collect the following types of personal information:</p>
          <ul className="list-disc list-inside mt-3 space-y-1">
            <li>Contact information (such as name, email address, phone number)</li>
            <li>Usage data (such as pages visited, features used, IP address)</li>
            <li>Payment information (handled securely by third-party processors)</li>
          </ul>
        </section>
      </FadeInWhenVisible>

      <FadeInWhenVisible delay={0.3}>
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">3. How We Use Your Information</h2>
          <p>We use the data we collect to:</p>
          <ul className="list-disc list-inside mt-3 space-y-1">
            <li>Provide and improve our services</li>
            <li>Communicate with you about updates or promotions</li>
            <li>Ensure security and prevent fraud</li>
            <li>Comply with legal obligations</li>
          </ul>
        </section>
      </FadeInWhenVisible>

      <FadeInWhenVisible delay={0.4}>
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">4. Data Sharing and Disclosure</h2>
          <p>
            We do not sell or rent your personal data. We may share your information with third-party service providers who assist us in operating our platform, subject to strict confidentiality agreements.
          </p>
        </section>
      </FadeInWhenVisible>

      <FadeInWhenVisible delay={0.5}>
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">5. Your Rights</h2>
          <p>You have the right to:</p>
          <ul className="list-disc list-inside mt-3 space-y-1">
            <li>Access and review the personal data we hold about you</li>
            <li>Request corrections or deletion of your data</li>
            <li>Withdraw consent at any time</li>
            <li>Contact us regarding any concerns or data access requests</li>
          </ul>
        </section>
      </FadeInWhenVisible>

      <FadeInWhenVisible delay={0.6}>
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">6. Data Security</h2>
          <p>
            We use modern encryption and security protocols to protect your data. However, no internet-based platform is completely secure. We encourage you to use strong passwords and stay alert to phishing attempts.
          </p>
        </section>
      </FadeInWhenVisible>

      <FadeInWhenVisible delay={0.7}>
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">7. Updates to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. Changes will be posted on this page and will take effect immediately upon publication.
          </p>
        </section>
      </FadeInWhenVisible>

      <FadeInWhenVisible delay={0.8}>
        <section>
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">8. Contact Us</h2>
          <p>
            If you have any questions or concerns about this policy, feel free to contact us at:
          </p>
          <p className="mt-3 font-medium">📧 contact@gnetsol.com</p>
          <p className="font-medium">📍 G-Net Solutions Private Limited, Bengaluru, KA, India</p>
        </section>
      </FadeInWhenVisible>
    </article>
  );
}
