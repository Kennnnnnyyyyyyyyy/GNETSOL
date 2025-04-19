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
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-gray-900`}>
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
    <footer className="bg-gray-100 text-gray-700 text-sm border-t mt-16">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Column 1: Solutions */}
        <div>
          <h4 className="font-semibold text-base mb-3">Solutions</h4>
          <ul className="space-y-2">
            <li><Link href="/services/ai-as-a-service" className="hover:underline">AI as a Service</Link></li>
            <li><Link href="/services/cloud-integration" className="hover:underline">Cloud Integration</Link></li>
            <li><Link href="/services/cybersecurity" className="hover:underline">Cybersecurity</Link></li>
            <li><Link href="/services/it-consulting" className="hover:underline">IT Consulting</Link></li>
            <li><Link href="/services/amc-support" className="hover:underline">AMC & Support</Link></li>
            <li><Link href="/services/av-installation" className="hover:underline">Audio Visual Installation</Link></li>
            <li><Link href="/services/av-installation" className="hover:underline">Digital Marketing</Link></li>
          </ul>
        </div>

        {/* Column 2: Company */}
        <div>
          <h4 className="font-semibold text-base mb-3">Company</h4>
          <ul className="space-y-2">
            <li><Link href="/about" className="hover:underline">About Us</Link></li>
            <li><Link href="/contact" className="hover:underline">Contact</Link></li>
            <li><Link href="/careers" className="hover:underline">Careers</Link></li>
            <li><Link href="/privacy-policy" className="hover:underline">Privacy Policy</Link></li>
            <li><Link href="/terms-of-use" className="hover:underline">Terms of Use</Link></li>
            <li><Link href="/faqs" className="hover:underline">FAQs</Link></li>
          </ul>
        </div>

        {/* Column 3: Industries */}
        <div>
          <h4 className="font-semibold text-base mb-3">Industries</h4>
          <ul className="space-y-2">
            <li><Link href="/industries/retail" className="hover:underline">Retail</Link></li>
            <li><Link href="/industries/healthcare" className="hover:underline">Healthcare</Link></li>
            <li><Link href="/industries/manufacturing" className="hover:underline">Manufacturing</Link></li>
            <li><Link href="/industries/finance" className="hover:underline">Finance</Link></li>
            <li><Link href="/industries/government" className="hover:underline">Government</Link></li>
          </ul>
        </div>

        {/* Column 4: Contact */}
        <div>
          <h4 className="font-semibold text-base mb-3">Contact</h4>
          <ul className="space-y-2">
            <li>Perth, Western Australia</li>
            <li><a href="tel:+61402011504" className="hover:underline">+61 402 011 504</a></li>
            <li><a href="mailto:contact@instanttech2you.com.au" className="hover:underline">contact@instanttech2you.com.au</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-200 py-4 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center text-xs">
          <div className="text-gray-600 mb-2 sm:mb-0">
            © {new Date().getFullYear()} Instant Tech 2 You. All rights reserved.
          </div>
          <div className="flex gap-4 text-gray-500">
            <Link href="/privacy-policy" className="hover:text-blue-900 hover:underline">Privacy</Link>
            <Link href="/terms-of-use" className="hover:text-blue-900 hover:underline">Terms</Link>
            <Link href="/sitemap" className="hover:text-blue-900 hover:underline">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}