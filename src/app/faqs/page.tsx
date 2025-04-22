"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

// Reusable fade animation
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

// Single FAQ item
function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="bg-white rounded-xl shadow border border-gray-200 p-5 cursor-pointer transition-all hover:shadow-md"
      onClick={() => setOpen(!open)}
    >
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-800">{question}</h3>
        <span className="text-xl text-gray-400">{open ? "−" : "+"}</span>
      </div>
      {open && <p className="mt-3 text-gray-600">{answer}</p>}
    </div>
  );
}

export default function FAQsPage() {
  const faqs = [
    {
      question: "What services do you offer?",
      answer:
        "We provide full-stack web and mobile development, UI/UX design, cloud deployment, AI solutions, and digital marketing tailored to your business needs.",
    },
    {
      question: "Where are you located?",
      answer:
        "Our headquarters is in Bengaluru, KA, India, branch office in Noida, Uttar Pradesh, but we serve clients across the globe remotely.",
    },
    {
      question: "How do I get a quote for my project?",
      answer:
        "Simply head to our Contact page and fill out the form with your requirements. We'll respond with an estimate within 24 hours.",
    },
    {
      question: "Do you work with startups?",
      answer:
        "Absolutely! We love working with startups and offer flexible engagement models to support your growth journey.",
    },
    {
      question: "What technologies do you use?",
      answer:
        "Our stack includes React, Next.js, Flutter, Firebase, Node.js, MongoDB, PostgreSQL, and more — depending on your project needs.",
    },
    {
      question: "Is my data secure with you?",
      answer:
        "Yes, we follow strict security protocols, including encrypted data storage, secure APIs, and GDPR-compliant policies.",
    },
  ];

  return (
    <article className="bg-gradient-to-b from-white via-gray-50 to-white text-gray-900 px-6 md:px-20 py-20 font-sans leading-relaxed max-w-5xl mx-auto">
      <FadeInWhenVisible>
        <header className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h1>
          <p className="text-lg text-gray-600">
            Find quick answers to common questions about our services, process, and policies.
          </p>
        </header>
      </FadeInWhenVisible>

      <FadeInWhenVisible delay={0.1}>
        <section className="space-y-6">
          {faqs.map((faq, i) => (
            <FAQItem key={i} question={faq.question} answer={faq.answer} />
          ))}
        </section>
      </FadeInWhenVisible>

      <FadeInWhenVisible delay={0.2}>
        <footer className="text-center text-sm text-gray-500 mt-16">
          Still have questions?{" "}
          <a href="/contact" className="text-blue-600 hover:underline font-medium">
            Contact us
          </a>{" "}
          and we’ll be happy to help.
        </footer>
      </FadeInWhenVisible>
    </article>
  );
}
