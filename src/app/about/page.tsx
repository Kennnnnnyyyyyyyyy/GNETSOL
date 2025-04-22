import Image from "next/image";

export default function AboutPage() {
  return (
    <section className="bg-white dark:bg-[#0d1117] text-gray-800 dark:text-gray-200 py-20 px-6 md:px-20">
      {/* Company Intro */}
      <h1 className="text-4xl font-bold mb-4 text-center">About Us</h1>
      <p className="max-w-3xl mx-auto text-center text-lg text-gray-600 dark:text-gray-400 mb-12">
        Instant Tech 2 You is a next-generation IT and technology company
        headquartered in <strong>Bengaluru, Karnataka</strong> with a branch office in <strong>Noida, Uttar Pradesh</strong>.
        We have over <strong>25 years of experience</strong> in the hardware industry and 
        <strong> 5 years of expertise</strong> in delivering cutting-edge <strong>AI as a Service (AIaaS)</strong> solutions
        to clients globally.
      </p>

      {/* Mission & Vision + Robot Image */}
      <div className="flex flex-col-reverse md:flex-row items-center gap-10 max-w-6xl mx-auto mb-16">
        {/* Text Content */}
        <div className="flex-1">
          <h2 className="text-2xl font-semibold mb-2">Our Mission</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            To deliver innovative, secure, and scalable technology solutions that enable
            businesses to grow efficiently and confidently in the digital age.
          </p>

          <h2 className="text-2xl font-semibold mb-2">Our Vision</h2>
          <p className="text-gray-600 dark:text-gray-400">
            To be a global leader in AI-powered infrastructure and digital transformation,
            empowering enterprises across industries.
          </p>
        </div>

        {/* Robot Image */}
        <div className="flex-1">
          <Image
            src="/assets/robot.png"
            alt="Futuristic AI Robot"
            width={500}
            height={500}
            className="mx-auto rounded-md shadow"
          />
        </div>
      </div>

      {/* Stats / Highlights */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 text-center gap-6">
        <div className="bg-blue-50 dark:bg-gray-800 p-6 rounded-lg shadow-sm">
          <h3 className="text-xl font-bold text-blue-900 dark:text-blue-400 mb-2">25+ Years</h3>
          <p className="text-gray-600 dark:text-gray-400">of Hardware Distribution Excellence</p>
        </div>
        <div className="bg-blue-50 dark:bg-gray-800 p-6 rounded-lg shadow-sm">
          <h3 className="text-xl font-bold text-blue-900 dark:text-blue-400 mb-2">5+ Years</h3>
          <p className="text-gray-600 dark:text-gray-400">Delivering AI & Cloud Solutions</p>
        </div>
        <div className="bg-blue-50 dark:bg-gray-800 p-6 rounded-lg shadow-sm">
          <h3 className="text-xl font-bold text-blue-900 dark:text-blue-400 mb-2">Global Reach</h3>
          <p className="text-gray-600 dark:text-gray-400">With Offices in Bengaluru & Noida</p>
        </div>
      </div>
    </section>
  );
}
