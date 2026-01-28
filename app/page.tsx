import { HeroSection } from "@/components/hero-section";

export default function Home() {
  return (
    <main>
      <HeroSection />
      {/* Placeholder for next section */}
      <section className="min-h-screen flex items-center justify-center bg-muted/30">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">More content coming soon</h2>
          <p className="text-muted-foreground">CV section will be here</p>
        </div>
      </section>
    </main>
  );
}
