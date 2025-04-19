import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

import { PageWrapper } from "./components/PageWrapper";
import Navbar from "./components/Navbar";

// Google Fonts
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Metadata
export const metadata: Metadata = {
  title: "Instant Tech 2 You - IT Services",
  description: "Delivering fast and reliable IT support & tech services.",
};

// Root Layout
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
<html lang="en" className="dark">

      <head>
        {/* Auto-detect dark mode based on system settings */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
                document.documentElement.classList.add('dark');
              } else {
                document.documentElement.classList.remove('dark');
              }
            `,
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        style={{ backgroundColor: "var(--background)", color: "var(--foreground)" }}
      >
        <Navbar />
        <PageWrapper>{children}</PageWrapper>
        <Footer />
      </body>
    </html>
  );
}

// Footer Component
function Footer() {
  return (
    <footer className="bg-[var(--background)] text-[var(--foreground)] dark:text-white text-sm border-t border-gray-800 mt-16">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Column 1: Solutions */}
        <div>
          <h4 className="font-semibold text-base mb-3">Solutions</h4>
          <ul className="space-y-2">
            {[
              { label: "AI as a Service", path: "/services/ai-as-a-service" },
              { label: "Cloud Integration", path: "/services/cloud-integration" },
              { label: "Cybersecurity", path: "/services/cybersecurity" },
              { label: "IT Consulting", path: "/services/it-consulting" },
              { label: "AMC & Support", path: "/services/amc-support" },
              { label: "Audio Visual Installation", path: "/services/av-installation" },
              { label: "Digital Marketing", path: "/services/digital-marketing" },
            ].map(({ label, path }) => (
              <li key={path}>
                <Link href={path} className="hover:underline dark:text-gray-300">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 2: Company */}
        <div>
          <h4 className="font-semibold text-base mb-3">Company</h4>
          <ul className="space-y-2">
            {[
              { label: "About Us", path: "/about" },
              { label: "Contact", path: "/contact" },
              { label: "Careers", path: "/careers" },
              { label: "Privacy Policy", path: "/privacy-policy" },
              { label: "Terms of Use", path: "/terms-of-use" },
              { label: "FAQs", path: "/faqs" },
            ].map(({ label, path }) => (
              <li key={path}>
                <Link href={path} className="hover:underline dark:text-gray-300">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Industries */}
        <div>
          <h4 className="font-semibold text-base mb-3">Industries</h4>
          <ul className="space-y-2">
            {[
              { label: "Retail", path: "/industries/retail" },
              { label: "Healthcare", path: "/industries/healthcare" },
              { label: "Manufacturing", path: "/industries/manufacturing" },
              { label: "Finance", path: "/industries/finance" },
              { label: "Government", path: "/industries/government" },
            ].map(({ label, path }) => (
              <li key={path}>
                <Link href={path} className="hover:underline dark:text-gray-300">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Contact */}
        <div>
          <h4 className="font-semibold text-base mb-3">Contact</h4>
          <ul className="space-y-2 dark:text-gray-300">
            <li>Perth, Western Australia</li>
            <li>
              <a href="tel:+61402011504" className="hover:underline">
                +61 402 011 504
              </a>
            </li>
            <li>
              <a href="mailto:contact@instanttech2you.com.au" className="hover:underline">
                contact@instanttech2you.com.au
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-[color:var(--foreground)]/10 py-4 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center text-xs text-[var(--foreground)]/80 dark:text-gray-400">
          <div className="mb-2 sm:mb-0">
            © {new Date().getFullYear()} Instant Tech 2 You. All rights reserved.
          </div>
          <div className="flex gap-4">
            <Link href="/privacy-policy" className="hover:text-blue-500 hover:underline">
              Privacy
            </Link>
            <Link href="/terms-of-use" className="hover:text-blue-500 hover:underline">
              Terms
            </Link>
            <Link href="/sitemap" className="hover:text-blue-500 hover:underline">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
