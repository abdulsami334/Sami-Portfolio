"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";

export function HeroTitle() {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!ref.current) return;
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
      <span className="inline-block">build</span>{" "}
      <span className="inline-block text-accent">AI-powered</span>{" "}
      <span className="inline-block text-accent">systems</span>{" "}
      <span className="inline-block">that</span>{" "}
      <span className="inline-block">solve</span>{" "}
      <span className="inline-block">real-world</span>{" "}
      <span className="inline-block">problems.</span>
    </h1>
  );
}
