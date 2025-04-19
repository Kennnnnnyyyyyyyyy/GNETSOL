"use client";

import Image from "next/image";
import Link from "next/link";

// Features array with links added
const features = [
  {
    src: "/assets/it_services.png",
    alt: "IT Consulting",
    title: "IT Consulting",
    description: "Get expert advice to streamline your infrastructure and scale your tech.",
    link: "/services/it-consulting",
  },
  {
    src: "/assets/cyber_security.png",
    alt: "Cybersecurity",
    title: "Cybersecurity",
    description: "We protect your digital assets with cutting-edge security protocols.",
    link: "/services/cybersecurity",
  },
  {
    src: "/assets/web_cloud.png",
    alt: "Web & Cloud Solutions",
    title: "Web & Cloud Solutions",
    description: "Build scalable apps and migrate to the cloud with zero downtime.",
    link: "/services/web-cloud",
  },
  {
    src: "/assets/tv_installation.png",
    alt: "Audio Visual Installation",
    title: "Audio Visual Installation",
    description: "Professional wall-mounted TV setups and smart AV integration.",
    link: "/services/audio-visual-installation",
  },
  {
    src: "/assets/digital_marketing.png",
    alt: "Digital Marketing",
    title: "Digital Marketing",
    description: "Boost your online presence with SEO, ads, and content strategies.",
    link: "/services/digital-marketing",
  },
];

// Helper to group tiles into rows
function chunkArray<T>(arr: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
}

export default function HomePage() {
  const rows = chunkArray(features, 3);

  return (
    <section className="bg-white text-gray-800 w-full">
      {/* Hero Section */}
      <div className="w-full flex flex-col-reverse md:flex-row items-center justify-between px-6 md:px-20 py-20 gap-12">
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Empowering Businesses with Reliable IT Solutions
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-8">
            Instant Tech 2 You is your trusted partner for web development,
            cloud infrastructure, cybersecurity, and tech consulting.
          </p>
          <a
            href="/services"
            className="inline-block bg-blue-900 text-white px-6 py-3 rounded-md hover:bg-white hover:text-blue-900 border border-blue-900 transition"
          >
            Explore Our Services
          </a>
        </div>

        <div className="flex-1">
          <Image
            src="/assets/hero.png"
            alt="IT Professional at Work"
            width={600}
            height={400}
            className="rounded-lg shadow-md mx-auto"
          />
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-gray-100 py-16 px-6 md:px-20">
        {rows.map((row, idx) => (
          <div
            key={idx}
            className={`grid gap-10 mb-12 grid-cols-1 sm:grid-cols-2 md:grid-cols-${row.length} ${
              row.length < 3 ? "justify-center" : ""
            } text-center`}
          >
            {row.map((feature, index) => (
              <Link
                key={index}
                href={feature.link}
                className="hover:shadow-xl transition rounded-lg p-4"
              >
                <Image
                  src={feature.src}
                  alt={feature.alt}
                  width={256}
                  height={256}
                  className="mx-auto mb-4 transition-transform hover:scale-105 duration-300"
                />
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </Link>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
