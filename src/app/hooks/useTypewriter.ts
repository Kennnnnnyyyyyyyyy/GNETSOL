"use client";

import { useEffect, useState } from "react";

type UseTypewriterOptions = {
  words: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  delaySpeed?: number;
  loop?: boolean;
};

export function useTypewriter({
  words,
  typingSpeed = 80,
  deletingSpeed = 40,
  delaySpeed = 2000,
}: UseTypewriterOptions) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    const currentWord = words[wordIndex];

    if (isDeleting) {
      timeout = setTimeout(() => {
        setText((prev) => prev.slice(0, -1));
      }, deletingSpeed);
    } else {
      timeout = setTimeout(() => {
        setText((prev) => currentWord.slice(0, prev.length + 1));
      }, typingSpeed);
    }

    // Pause before starting to delete
    if (!isDeleting && text === currentWord) {
      timeout = setTimeout(() => setIsDeleting(true), delaySpeed);
    }

    // Move to next word
    if (isDeleting && text === "") {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex, words, deletingSpeed, typingSpeed, delaySpeed]);

  return text;
}
