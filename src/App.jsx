import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { OrganicScene3DWrapper } from './components/OrganicScene3DWrapper';
import { ContinuousScrollRibbon } from './components/ContinuousScrollRibbon';
import { ScrollNarrativeRail } from './components/ScrollNarrativeRail';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { PetCareGuideSection } from './components/PetCareGuideSection';
import { CareSection } from './components/CareSection';
import { LocationSection } from './components/LocationSection';
import { TrustSection } from './components/TrustSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  const mainRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return undefined;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };

    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-bg text-text">
        {/* Skip link para acessibilidade por teclado */}
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
        >
          Pular para o conteúdo principal
        </a>

        {/* Grain orgânico fixo global ultradiscreto (pointer-events-none) */}
        <div
          aria-hidden="true"
          className="organic-grain-overlay pointer-events-none fixed inset-0 z-30 opacity-[0.025]"
        />

        {/* Cena 3D ambiental contínua sincronizada ao scroll nas margens periféricas (GATE-3) */}
        <OrganicScene3DWrapper />

        {/* Trilha narrativa discreta à direita em telas amplas */}
        <ScrollNarrativeRail />

        <Navbar />

        <main ref={mainRef} id="conteudo" className="relative">
          {/* Linha narrativa contínua orgânica que se desenha por todo o scroll da página */}
          <ContinuousScrollRibbon targetRef={mainRef} />

          <Hero />
          <AboutSection />
          <ServicesSection />
          <PetCareGuideSection />
          <CareSection />
          <LocationSection />
          <TrustSection />
        </main>

        <Footer />
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}
