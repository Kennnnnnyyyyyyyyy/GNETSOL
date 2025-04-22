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

export default function TermsOfUsePage() {
  return (
    <article className="bg-gradient-to-b from-white via-gray-50 to-white text-gray-900 px-6 md:px-20 py-20 font-sans leading-relaxed max-w-4xl mx-auto">
      <FadeInWhenVisible>
        <header className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Terms of Use</h1>
          <p className="text-lg text-gray-600">Last Updated: January 1, 2025</p>
        </header>
      </FadeInWhenVisible>

      {/* Section 1 */}
      <FadeInWhenVisible delay={0.1}>
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-2 text-gray-800">1. Acceptance of Terms</h2>
          <p>
            By accessing or using our website or services, you agree to be bound by these Terms of Use and our Privacy Policy. If you do not agree, please do not use our platform.
          </p>
        </section>
      </FadeInWhenVisible>

      {/* Section 2 */}
      <FadeInWhenVisible delay={0.2}>
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-2 text-gray-800">2. Use of Services</h2>
          <p>
            You may use our services only for lawful purposes and in accordance with these terms. You agree not to misuse or interfere with the platform&apos;s normal operation.
          </p>
        </section>
      </FadeInWhenVisible>

      {/* Section 3 */}
      <FadeInWhenVisible delay={0.3}>
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-2 text-gray-800">3. Intellectual Property</h2>
          <p>
            All content, trademarks, and code are the intellectual property of G-Net Solutions Pvt. Ltd. or its licensors. You may not copy, modify, or distribute our content without permission.
          </p>
        </section>
      </FadeInWhenVisible>

      {/* Section 4 */}
      <FadeInWhenVisible delay={0.4}>
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-2 text-gray-800">4. Account Responsibility</h2>
          <p>
            If you create an account, you are responsible for maintaining its confidentiality and all activity that occurs under your credentials. Notify us immediately of any unauthorized use.
          </p>
        </section>
      </FadeInWhenVisible>

      {/* Section 5 */}
      <FadeInWhenVisible delay={0.5}>
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-2 text-gray-800">5. Limitation of Liability</h2>
          <p>
            We are not liable for indirect, incidental, or consequential damages. The services are provided &quot;as is&quot; without warranties of any kind.
          </p>
        </section>
      </FadeInWhenVisible>

      {/* Section 6 */}
      <FadeInWhenVisible delay={0.6}>
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-2 text-gray-800">6. Termination</h2>
          <p>
            We reserve the right to suspend or terminate your access if you violate these terms or engage in any unlawful or inappropriate conduct.
          </p>
        </section>
      </FadeInWhenVisible>

      {/* Section 7 */}
      <FadeInWhenVisible delay={0.7}>
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-2 text-gray-800">7. Changes to Terms</h2>
          <p>
            We may update these Terms of Use at any time. Continued use of the platform after changes indicates your acceptance of the revised terms.
          </p>
        </section>
      </FadeInWhenVisible>

      {/* Section 8 */}
      <FadeInWhenVisible delay={0.8}>
        <section>
          <h2 className="text-2xl font-semibold mb-2 text-gray-800">8. Contact</h2>
          <p>
            For questions or concerns regarding these terms, please contact us:
          </p>
          <p className="mt-3 font-medium">📧 contact@gnetsol.com</p>
          <p className="font-medium">📍 G-Net Solutions Private Limited, Bengaluru, KA, India</p>
        </section>
      </FadeInWhenVisible>
    </article>
  );
}
