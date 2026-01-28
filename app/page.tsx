'use client'

import { CVSection } from "@/components/cv-section";
import { HeroSection } from "@/components/hero-section";
import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

// Dynamically import ThreeBackground with no SSR to prevent loading on server
const ThreeBackground = dynamic(
  () => import('@/components/three-background').then(mod => ({ default: mod.ThreeBackground })),
  { ssr: false }
);

export default function Home() {
  const [shouldLoadThree, setShouldLoadThree] = useState(false);

  useEffect(() => {
    // Load 3D scene after component mounts (hero text already visible)
    setShouldLoadThree(true);
  }, []);

  return (
    <main className="relative">
      {/* Lazy-loaded 3D background - loads after mount */}
      {shouldLoadThree && <ThreeBackground />}

      {/* Hero section with z-10 to layer above 3D background */}
      <HeroSection />

      {/* CV section with experience and skills */}
      <CVSection />
    </main>
  );
}
