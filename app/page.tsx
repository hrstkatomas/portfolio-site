'use client'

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

      {/* Placeholder for next section */}
      <section className="relative z-10 min-h-screen flex items-center justify-center bg-muted/30">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">More content coming soon</h2>
          <p className="text-muted-foreground">CV section will be here</p>
        </div>
      </section>
    </main>
  );
}
