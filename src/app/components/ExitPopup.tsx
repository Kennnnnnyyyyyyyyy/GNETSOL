"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function ExitPopup() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let popupShown = sessionStorage.getItem("exitPopupShown") === "true";
  
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
  
      // If user scrolls up significantly
      if (
        currentScrollY < lastScrollY - 50 && // scroll up by at least 50px
        !popupShown &&
        currentScrollY > 100 // not immediately at the top
      ) {
        setShow(true);
        sessionStorage.setItem("exitPopupShown", "true");
        popupShown = true;
      }
  
      lastScrollY = currentScrollY;
    };
  
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY < 0 && !popupShown) {
        setShow(true);
        sessionStorage.setItem("exitPopupShown", "true");
        popupShown = true;
      }
    };
  
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("mouseout", handleMouseLeave);
  
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mouseout", handleMouseLeave);
    };
  }, []);
  

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="relative bg-white w-[90%] max-w-md p-6 rounded-2xl shadow-2xl border border-gray-200">
        <button
          onClick={() => setShow(false)}
          className="absolute top-2 right-3 text-gray-400 hover:text-gray-600 text-2xl"
          aria-label="Close popup"
        >
          &times;
        </button>

        <h2 className="text-lg sm:text-xl font-bold text-blue-900 mb-2">
          Wait! One More Thing...
        </h2>
        <p className="text-sm text-gray-700 mb-4">
          Try our AI Assistant <strong>FREE for 7 days</strong>. No card. No commitment.
        </p>
        <Link
          href="/contact"
          className="inline-block bg-blue-900 text-white font-semibold px-5 py-2 rounded-full hover:bg-blue-800 transition text-sm"
        >
          Claim Free Trial
        </Link>
      </div>
    </div>
  );
}
