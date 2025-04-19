"use client";

import { useEffect, useMemo, useState } from "react";

interface TypewriterProps {
  words: string[];
  typingSpeed?: number;
  delayBetween?: number;
  deletingSpeed?: number | null;
  className?: string;
}

export default function Typewriter({
  words,
  typingSpeed = 80,
  delayBetween = 2000,
  deletingSpeed = 50,
  className = "",
}: TypewriterProps) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const memoizedWords = useMemo(() => words, [words]);

  useEffect(() => {
    const currentWord = memoizedWords[wordIndex % memoizedWords.length];

    const handleTyping = () => {
      if (isDeleting && deletingSpeed !== null) {
        if (charIndex > 0) {
          setCharIndex((prev) => prev - 1);
          setText(currentWord.substring(0, charIndex - 1));
        } else {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % memoizedWords.length);
        }
      } else {
        if (charIndex < currentWord.length) {
          setCharIndex((prev) => prev + 1);
          setText(currentWord.substring(0, charIndex + 1));
        } else {
          if (deletingSpeed !== null) {
            setTimeout(() => setIsDeleting(true), delayBetween);
          } else {
            setTimeout(() => {
              setCharIndex(0);
              setWordIndex((prev) => (prev + 1) % memoizedWords.length);
            }, delayBetween);
          }
        }
      }
    };

    const timeout = setTimeout(
      handleTyping,
      isDeleting && deletingSpeed !== null ? deletingSpeed : typingSpeed
    );

    return () => clearTimeout(timeout);
  }, [
    charIndex,
    isDeleting,
    wordIndex,
    memoizedWords,
    typingSpeed,
    deletingSpeed,
    delayBetween,
  ]);

  return (
    <span className={`${className} inline-block relative`}>
      {text}
      {/* <span className="blinking-cursor">|</span> */}
    </span>
  );
}
