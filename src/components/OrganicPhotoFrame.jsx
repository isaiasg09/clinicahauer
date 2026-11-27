import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { Heart } from '@phosphor-icons/react';

/**
 * Moldura Double-Bezel com parallax 2.5D e microinteração #4:
 * No hover, as bordas arredondadas expandem levemente e revelam um ícone de coração.
 */
export function OrganicPhotoFrame({
  src,
  alt,
  aspectClass = 'aspect-square',
  className = '',
  priority = false,
  withGrain = false,
  badgeText,
  children,
}) {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const rawParallaxY = useTransform(scrollYProgress, [0, 1], [-14, 14]);
  const parallaxY = useSpring(rawParallaxY, { stiffness: 110, damping: 24, mass: 0.4 });

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative ${className}`}
    >
      {/* Casca externa Double-Bezel com expansão leve no hover */}
      <div className="relative rounded-[2.1rem] bg-surface p-2 ring-1 ring-accent-deep/10 transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.022] group-hover:rounded-[2.45rem]">
        {/* Núcleo interno concêntrico */}
        <div
          className={`relative overflow-hidden rounded-[calc(2.1rem-0.5rem)] bg-surface-card transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rounded-[calc(2.45rem-0.5rem)] ${aspectClass}`}
        >
          <motion.img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : 'auto'}
            decoding="async"
            style={{ y: parallaxY }}
            className="h-[112%] w-full -mt-[6%] object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
          />

          {/* Vinheta botânica muito sutil na base */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-accent-deep/20 via-transparent to-transparent opacity-60"
          />

          {/* Grain granulado opcional (usado no Hero conforme Direção Criativa) */}
          {withGrain && (
            <div
              aria-hidden="true"
              className="organic-grain-overlay pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay"
            />
          )}

          {/* Microinteração #4: Pequeno ícone de coração revelado no hover */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-surface-card/92 text-accent shadow-sm ring-1 ring-accent/20 opacity-0 scale-75 transition-[transform,opacity] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-hover:scale-100"
          >
            <Heart weight="fill" className="h-5 w-5 text-accent" />
          </div>

          {badgeText && (
            <div className="pointer-events-none absolute bottom-4 left-4 z-10 rounded-full bg-surface-card/92 px-3.5 py-1.5 text-xs font-bold tracking-wide text-accent-deep ring-1 ring-accent-deep/10">
              {badgeText}
            </div>
          )}
        </div>
      </div>

      {children}
    </motion.div>
  );
}
