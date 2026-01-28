"use client";

import { ChevronDown } from "lucide-react";

export function HeroSection() {
  const scrollToNextSection = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth",
    });
  };

  return (
    <section id="hero" className="relative flex min-h-screen items-center justify-center">
      {/* Semi-transparent content area with z-index layering */}
      <div className="relative z-10 text-center px-6 py-12 rounded-2xl bg-background/80 backdrop-blur-sm max-w-3xl mx-4 border border-border/50 shadow-xl">
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight mb-6">
          Tomas Hrstka
        </h1>
        <p className="text-xl sm:text-2xl md:text-3xl text-muted-foreground mb-4">
          Full Stack Developer
        </p>
        <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
          Building modern web experiences with React, Next.js, and Three.js.
          Passionate about creating interactive and performant applications.
        </p>
      </div>

      {/* Smooth scroll indicator */}
      <button
        onClick={scrollToNextSection}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce cursor-pointer bg-transparent border-none p-2 rounded-full hover:bg-accent/20 transition-colors"
        aria-label="Scroll to next section"
      >
        <ChevronDown className="w-8 h-8 text-muted-foreground" />
      </button>
    </section>
  );
}
