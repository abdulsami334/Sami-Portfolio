"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

export function TypingLine({ phrases }: Readonly<{ phrases: string[] }>) {
  const reducedMotion = useReducedMotion();
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const phrase = phrases[phraseIndex];
    if (reducedMotion) {
      setLength(phrase.length);
      return;
    }
    const doneTyping = length === phrase.length;
    const doneDeleting = length === 0;
    const timeout = window.setTimeout(
      () => {
        if (!deleting && doneTyping) {
          setDeleting(true);
          return;
        }
        if (deleting && doneDeleting) {
          setDeleting(false);
          setPhraseIndex((value) => (value + 1) % phrases.length);
          return;
        }
        setLength((value) => value + (deleting ? -1 : 1));
      },
      doneTyping ? 1200 : deleting ? 35 : 65
    );
    return () => window.clearTimeout(timeout);
  }, [deleting, length, phraseIndex, phrases, reducedMotion]);

  return (
    <span className="basis-full font-mono text-sm text-accent sm:basis-auto lg:basis-full xl:basis-auto">
      {phrases[phraseIndex].slice(0, length)}
      <span className="ml-1 animate-pulse">|</span>
    </span>
  );
}
