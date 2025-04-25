"use client";

import Image from "next/image";
import Link from "next/link";

const features = [
  {
    src: "/assets/agent-ai.png",
    alt: "AI as a Service",
    title: "AI as a Service",
    description: "Leverage cutting-edge AI tools to automate, analyze, and scale your operations.",
    link: "/services/ai-as-a-service",
  },
  {
    src: "/assets/cyber_security.png",
    alt: "Cybersecurity",
    title: "Cybersecurity",
    description: "We protect your digital assets with cutting-edge security protocols.",
    link: "/services/cybersecurity",
  },
  {
    src: "/assets/web-mobile-development.png",
    alt: "Web & Mobile Development",
    title: "Web & Mobile Development",
    description: "Create seamless experiences across web and mobile with our expert development team.",
    link: "/services/web-mobile-development",
  },
  {
    src: "/assets/fraud-help.png",
    alt: "Digital Fraud Response",
    title: "Digital Fraud Response",
    description: "We help victims of online scams, payment fraud, and unauthorized access recover control, secure systems, and prevent further loss.",
    link: "/services/digital-safety",
  }
,  
  {
    src: "/assets/digital_marketing.png",
    alt: "Digital Marketing",
    title: "Digital Marketing",
    description: "Boost your online presence with SEO, ads, and content strategies.",
    link: "/services/digital-marketing",
  },
];


function chunkArray<T>(arr: T[], size: number): T[][] {
  const result: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}

export default function HomePage() {
  const rows = chunkArray(features, 3);

  return (
    <main className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      {/* Hero Section */}
      <section className="container mx-auto px-6 md:px-20 py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12">
          <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-gray-900 dark:text-white leading-tight">
          Empowering Businesses with <br className="hidden md:block" /> Reliable IT Solutions
            </h1>
            <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 mb-8 max-w-2xl mx-auto md:mx-0">
              G Net Sol, You is your trusted partner for web development, cloud infrastructure, cybersecurity, and tech consulting.
            </p>
            <Link
              href="/services"
              className="inline-block bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-800 text-white font-semibold px-6 py-3 rounded-md transition-colors duration-200"
            >
              Explore Our Services
            </Link>
          </div>

          <div className="flex-1">
            <Image
              src="/assets/hero.png"
              alt="IT Professional at Work"
              width={600}
              height={400}
              className="rounded-lg shadow-md mx-auto"
              priority
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-6 md:px-20 py-16 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
        <div className="space-y-12">
          {rows.map((row, idx) => (
            <div
              key={idx}
              className={`grid gap-8 ${row.length === 1 ? 'grid-cols-1 max-w-md mx-auto' : ''} ${row.length === 2 ? 'grid-cols-1 sm:grid-cols-2' : ''} ${row.length >= 3 ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : ''}`}
            >
              {row.map((feature, index) => (
                <Link
                  key={index}
                  href={feature.link}
                  className="group block bg-gray-50 dark:bg-gray-700 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300"                >
                  <div className="flex flex-col items-center text-center">
                    <div className="mb-4 p-2 bg-gray-100 dark:bg-gray-600 rounded-lg">
                      <Image
                        src={feature.src}
                        alt={feature.alt}
                        width={120}
                        height={120}
                        className="transition-transform group-hover:scale-105 duration-300"
                      />
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      {feature.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}