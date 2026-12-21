"use client";

import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "next-themes";
import { useEffect } from "react";
import { CommandPalette } from "@/components/site/command-palette";
import { CursorGlow } from "@/components/site/cursor-glow";
import { LoadingScreen } from "@/components/site/loading-screen";
import { ScrollProgress } from "@/components/site/scroll-progress";

export function Providers({ children }: Readonly<{ children: React.ReactNode }>) {
  // Turns off the CSS failsafe in globals.css, which reveals the page if JavaScript never runs.
  useEffect(() => {
    document.documentElement.dataset.hydrated = "true";
  }, []);

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
      <MotionConfig reducedMotion="user">
        <LoadingScreen />
        <ScrollProgress />
        <CursorGlow />
        {children}
        <CommandPalette />
      </MotionConfig>
    </ThemeProvider>
  );
}
