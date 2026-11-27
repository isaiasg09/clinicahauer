import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

const NARRATIVE_STEPS = [
  { id: 'inicio', label: 'Início' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'servicos', label: 'Serviços' },
  { id: 'cuidados', label: 'Guia Pet' },
  { id: 'atendimento', label: 'Atendimento' },
  { id: 'localizacao', label: 'Localização' },
  { id: 'confianca', label: 'Confiança' },
];

/**
 * Trilha narrativa vertical discreta para telas amplas (2xl+),
 * mostrando o avanço contínuo da jornada de leitura sem poluir o layout.
 */
export function ScrollNarrativeRail() {
  const { scrollYProgress } = useScroll();
  const smoothScaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.3,
  });
  const [activeId, setActiveId] = useState('inicio');

  useEffect(() => {
    const sections = NARRATIVE_STEPS.map((step) => document.getElementById(step.id)).filter(Boolean);
    if (sections.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <aside
      aria-label="Progresso da página"
      className="fixed right-6 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 2xl:flex"
    >
      <div className="relative flex flex-col items-center gap-3 rounded-full border border-accent-deep/12 bg-bg/85 px-2 py-3 backdrop-blur-md">
        <div
          aria-hidden="true"
          className="absolute top-3 bottom-3 left-1/2 w-[1.5px] -translate-x-1/2 overflow-hidden rounded-full bg-accent-deep/12"
        >
          <motion.div
            style={{ scaleY: smoothScaleY, transformOrigin: 'top' }}
            className="h-full w-full bg-accent"
          />
        </div>

        {NARRATIVE_STEPS.map((step) => {
          const isActive = activeId === step.id;
          return (
            <a
              key={step.id}
              href={`#${step.id}`}
              aria-label={step.label}
              title={step.label}
              className="group relative z-10 flex h-3.5 w-3.5 items-center justify-center"
            >
              <span
                className={`h-2 w-2 rounded-full transition-transform duration-300 ${
                  isActive
                    ? 'scale-125 bg-accent ring-3 ring-accent-soft'
                    : 'bg-accent-deep/25 group-hover:scale-125 group-hover:bg-accent-2'
                }`}
              />
              <span className="pointer-events-none absolute right-6 whitespace-nowrap rounded-full border border-accent-deep/10 bg-surface-card px-2.5 py-1 text-[11px] font-bold text-text opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100">
                {step.label}
              </span>
            </a>
          );
        })}
      </div>
    </aside>
  );
}
