"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";

export function HeroTitle() {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!ref.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const words = ref.current.querySelectorAll("span");
    gsap.fromTo(
      words,
      { y: 24, opacity: 0, filter: "blur(8px)" },
      { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.85, stagger: 0.08, ease: "power3.out" }
    );
  }, []);

  return (
    <h1 ref={ref} className="text-balance text-4xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
      <span className="inline-block">I</span>{" "}
      <span className="inline-block">turn</span>{" "}
      <span className="inline-block">complex</span>{" "}
      <span className="inline-block">workflows</span>{" "}
      <span className="inline-block">into</span>{" "}
      <span className="inline-block text-accent">intelligent,</span>{" "}
      <span className="inline-block text-accent">automated</span>{" "}
      <span className="inline-block">systems.</span>
    </h1>
  );
}
