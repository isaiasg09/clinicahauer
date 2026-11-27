import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

/**
 * Ilustração vetorial minimalista apenas em contorno contínuo (sem preenchimento),
 * inspirada diretamente na silhueta de cachorro + gato da logo da Clínica Veterinária Hauer.
 */
export function DogCatContourSVG({
  className = 'w-48 h-48',
  strokeColor = 'currentColor',
  strokeWidth = 1.6,
  animateDraw = false,
}) {
  const pathProps = animateDraw
    ? {
        initial: { pathLength: 0, opacity: 0 },
        whileInView: { pathLength: 1, opacity: 1 },
        viewport: { once: true, margin: '-80px' },
        transition: { duration: 1.4, ease: [0.22, 1, 0.36, 1] },
      }
    : {};

  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Contorno da cabeça e focinho do cachorro */}
      <motion.path
        d="M34 94C49 74 68 58 84 48L94 24L109 42L120 20L129 48C146 57 166 72 177 89C182 97 175 110 162 110C148 110 135 104 124 104C115 104 108 111 102 121"
        stroke={strokeColor}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        {...pathProps}
      />
      {/* Contorno contínuo do gato aninhado à esquerda */}
      <motion.path
        d="M52 179C64 179 70 173 70 161V136C70 123 56 112 50 100L47 72L66 86H84L98 69L101 95"
        stroke={strokeColor}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        {...pathProps}
      />
      {/* Anel orgânico sutil em traço leve */}
      <motion.circle
        cx="110"
        cy="110"
        r="96"
        stroke={strokeColor}
        strokeWidth={strokeWidth * 0.7}
        strokeOpacity="0.32"
        strokeDasharray="6 8"
        {...pathProps}
      />
    </svg>
  );
}

/**
 * Patinhas minimalistas apenas em contorno (sem preenchimento),
 * remetendo à moldura da logo e à identidade visual do Instagram da clínica.
 */
export function PawTrailOutline({ className = 'w-24 h-24', strokeColor = 'currentColor' }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {/* Patinha 1 */}
        <path d="M36 74C29 74 24 68 27 61C29 56 35 53 39 56C44 59 47 67 43 72C41 74 38 74 36 74Z" />
        <ellipse cx="22" cy="52" rx="3.4" ry="4.8" transform="rotate(-18 22 52)" />
        <ellipse cx="32" cy="45" rx="3.4" ry="4.8" transform="rotate(-5 32 45)" />
        <ellipse cx="43" cy="48" rx="3.4" ry="4.8" transform="rotate(14 43 48)" />
        <ellipse cx="50" cy="58" rx="3.2" ry="4.5" transform="rotate(28 50 58)" />

        {/* Patinha 2 */}
        <path d="M84 49C77 49 73 43 76 37C78 32 84 30 88 33C92 36 95 43 91 47C89 49 87 49 84 49Z" />
        <ellipse cx="71" cy="29" rx="3" ry="4.3" transform="rotate(-14 71 29)" />
        <ellipse cx="81" cy="23" rx="3" ry="4.3" transform="rotate(2 81 23)" />
        <ellipse cx="91" cy="26" rx="3" ry="4.3" transform="rotate(18 91 26)" />
        <ellipse cx="97" cy="35" rx="2.8" ry="4" transform="rotate(30 97 35)" />
      </g>
    </svg>
  );
}

/**
 * Divisória ondulada orgânica inspirada nas ondas verdes dos posts do Instagram,
 * com traço contínuo desenhado progressivamente pelo scroll.
 */
export function OrganicWaveDivider({ className = '' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const pathLength = useTransform(scrollYProgress, [0.05, 0.75], [0.15, 1]);

  return (
    <div ref={ref} aria-hidden="true" className={`w-full overflow-hidden pointer-events-none ${className}`}>
      <svg
        viewBox="0 0 1440 96"
        fill="none"
        preserveAspectRatio="none"
        className="w-full h-14 md:h-20"
      >
        <motion.path
          d="M0 54C180 18 360 88 540 52C720 16 900 84 1080 48C1230 18 1350 42 1440 58"
          stroke="var(--color-accent)"
          strokeOpacity="0.28"
          strokeWidth="1.6"
          strokeLinecap="round"
          style={{ pathLength }}
        />
        <motion.path
          d="M0 70C210 38 410 92 640 58C870 24 1080 86 1440 42"
          stroke="var(--color-accent-2)"
          strokeOpacity="0.22"
          strokeWidth="1.2"
          strokeLinecap="round"
          style={{ pathLength }}
        />
      </svg>
    </div>
  );
}
