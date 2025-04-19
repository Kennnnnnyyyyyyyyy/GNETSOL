import Image from "next/image";
import Link from "next/link";

// Services list
const services = [
  {
    src: "/assets/aiaas.png",
    alt: "AI Agent as a Service",
    title: "AI Agent as a Service",
    description:
      "Build smarter products with our custom AI models, automation tools, and predictive analytics platforms.",
    href: "/services/ai-as-a-service",
  },
  {
    src: "/assets/golf-cart-icon.png",
    alt: "Golf Cart Sales & Service",
    title: "Golf Cart Sales & Service",
    description:
      "Golf Carts — Sales, Repairs, Service Maintenance & Customisation Upgrades.",
    href: "/services/golf-cart-repair",
  },
  {
    src: "/assets/hardware-icon.png",
    alt: "Hardware Solutions",
    title: "Hardware Solutions",
    description:
      "We supply and maintain enterprise-grade hardware, networking gear, and components from global OEMs.",
    href: "/services/hardware-solutions",
  },
  {
    src: "/assets/cloud-icon.png",
    alt: "Cloud Integration",
    title: "Cloud Integration",
    description:
      "Move to the cloud effortlessly with our migration, deployment, and optimization services.",
    href: "/services/cloud-integration",
  },
  {
    src: "/assets/security-icon.png",
    alt: "Cybersecurity",
    title: "Cybersecurity",
    description:
      "Protect your digital assets with our end-to-end cybersecurity audits, firewalls, and threat intelligence.",
    href: "/services/cybersecurity",
  },
  {
    src: "/assets/consulting-icon.png",
    alt: "IT Consulting",
    title: "IT Consulting",
    description:
      "Strategy, scaling, infrastructure planning — we guide you through every phase of your IT journey.",
    href: "/services/it-consulting",
  },
  {
    src: "/assets/support-icon.png",
    alt: "Support & AMC",
    title: "AMC & Support",
    description:
      "Keep your systems running with our annual maintenance contracts and 24/7 tech support.",
    href: "/services/amc-support",
  },
  {
    src: "/assets/tv_installation.png",
    alt: "Audio Visual Installation",
    title: "Audio Visual Installation",
    description:
      "Professional wall-mounted TV setups and smart AV integration.",
    href: "/services/av-installation",
  },
  {
    src: "/assets/digital_marketing.png",
    alt: "Digital Marketing",
    title: "Digital Marketing",
    description:
      "Boost your online presence with SEO, ads, and content strategies.",
    href: "/services/digital-marketing",
  },
];

// Chunking helper
function chunkArray<T>(arr: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
}

export default function ServicesPage() {
  const rows = chunkArray(services, 3);

  return (
    <section className="bg-white dark:bg-[#0d1117] text-gray-800 dark:text-gray-200 py-20 px-6 md:px-20">
      <h1 className="text-4xl font-bold mb-4 text-center">Our Services</h1>
      <p className="max-w-3xl mx-auto text-center text-lg text-gray-600 dark:text-gray-400 mb-12">
        We provide industry-leading IT services designed to help businesses transform, scale,
        and thrive. From hardware and infrastructure to AI, cloud, and cybersecurity — we’ve got you covered.
      </p>

      <div className="space-y-12">
        {rows.map((row, idx) => (
          <div
            key={idx}
            className={`grid gap-10 text-center md:grid-cols-${row.length} ${
              row.length < 3 ? "justify-center" : ""
            }`}
          >
            {row.map((service, index) => (
              <Link
              key={index}
              href={service.href}
              className="bg-white text-gray-800 dark:bg-gray-800 dark:text-gray-200 p-6 rounded-lg shadow-md max-w-[350px] mx-auto hover:shadow-lg transition-transform hover:-translate-y-1"
            >
              <Image
                src={service.src}
                alt={service.alt}
                width={256}
                height={256}
                className="mx-auto mb-4 transition-transform hover:scale-105"
              />
              <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
              <p className="text-gray-700 dark:text-gray-400">{service.description}</p>
            </Link>
            
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
