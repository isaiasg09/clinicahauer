import { motion, useScroll, useSpring, useTransform } from 'motion/react';

/**
 * Linha contínua orgânica em contorno SVG que percorre toda a altura do <main>,
 * desenhando-se suavemente conforme o usuário rola a página (estendendo o efeito
 * da divisória ondulada para o site inteiro).
 */
export function ContinuousScrollRibbon({ targetRef }) {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    mass: 0.4,
  });

  const pathLengthMain = useTransform(smoothProgress, [0, 1], [0.06, 1]);
  const pathLengthSecondary = useTransform(smoothProgress, [0, 1], [0.03, 1]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-75"
    >
      <svg
        viewBox="0 0 1440 4200"
        fill="none"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        {/* Fio principal verde grama contínuo */}
        <motion.path
          d="M180 0 C520 340, 1180 420, 1260 820 C1340 1220, 220 1320, 160 1720 C100 2120, 1220 2260, 1280 2680 C1340 3100, 260 3280, 210 3680 C175 3920, 680 4080, 940 4200"
          stroke="#27993C"
          strokeOpacity="0.22"
          strokeWidth="2.1"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          style={{ pathLength: pathLengthMain }}
        />

        {/* Fio harmônico turquesa em contraponto suave */}
        <motion.path
          d="M1240 60 C920 380, 260 490, 180 900 C100 1310, 1180 1440, 1260 1860 C1340 2280, 240 2450, 190 2860 C140 3270, 1160 3460, 1190 3850 C1210 4030, 880 4120, 620 4200"
          stroke="#2F92A4"
          strokeOpacity="0.16"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="8 10"
          vectorEffect="non-scaling-stroke"
          style={{ pathLength: pathLengthSecondary }}
        />
      </svg>
    </div>
  );
}
