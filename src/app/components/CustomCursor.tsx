"use client";
import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    // Disable on touch devices
    const isTouchDevice = !window.matchMedia("(pointer: fine)").matches;
    setShowCursor(!isTouchDevice);
  }, []);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
      }
    };

    document.addEventListener("mousemove", moveCursor);
    return () => document.removeEventListener("mousemove", moveCursor);
  }, []);

  if (!showCursor) return null;

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 z-[9999] pointer-events-none transition-transform duration-200 ease-in-out w-8 h-8 bg-pink-500 rounded-full mix-blend-difference"
      style={{ transform: "translate(-50%, -50%)" }}
    />
  );
}
