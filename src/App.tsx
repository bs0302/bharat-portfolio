import { useEffect, useState, lazy, Suspense } from "react";
import { Navbar } from "./components/layout/Navbar";
import { HeroSection } from "./components/hero/HeroSection";
import { AppLoader } from "./components/common/AppLoader";
import { ScrollProgress } from "./components/common/ScrollProgress";
import { applySeo, structuredData } from "./lib/seo";

import { TechMarquee } from "./components/common/TechMarquee";

// Lazy load below-the-fold sections for optimal initial bundle size
const AboutSection = lazy(() =>
  import("./components/about/AboutSection").then((m) => ({
    default: m.AboutSection,
  })),
);
const ProjectsSection = lazy(() =>
  import("./components/projects/ProjectsSection").then((m) => ({
    default: m.ProjectsSection,
  })),
);
const CredibilitySection = lazy(() =>
  import("./components/journey/CredibilitySection").then((m) => ({
    default: m.CredibilitySection,
  })),
);

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const updateSeo = () => applySeo();
    updateSeo();
    window.addEventListener("hashchange", updateSeo);
    return () => window.removeEventListener("hashchange", updateSeo);
  }, []);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-primary focus:outline-none focus:ring-2 focus:ring-accent-hero"
      >
        Skip to main content
      </a>
      {isLoading && <AppLoader onComplete={() => setIsLoading(false)} />}
      <ScrollProgress />
      <Navbar />
      <main
        id="main-content"
        className="relative min-h-screen bg-primary text-secondary antialiased"
      >
        <div className="noise pointer-events-none fixed inset-0 z-50 opacity-[0.02]" />

        <HeroSection />
        <TechMarquee />

        <Suspense fallback={null}>
          <AboutSection />
          <ProjectsSection />
          <CredibilitySection />
        </Suspense>
      </main>
    </>
  );
}
