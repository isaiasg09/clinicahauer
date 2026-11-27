import { motion } from 'motion/react';

/**
 * Cabeçalho editorial de seção com marcador horizontal limpo (sem pílula repetida)
 * e microinteração #1: no hover, o título desliza para cima enquanto a sombra difusa
 * dedicada cresce gradualmente em opacidade e escala.
 */
export function SectionHeading({ eyebrow, title, align = 'left', className = '' }) {
  const alignment = align === 'center' ? 'items-center text-center' : 'items-start text-left';

  return (
    <div className={`flex flex-col ${alignment} ${className}`}>
      {eyebrow && (
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.18em] text-accent-deep/85"
        >
          <span className="h-px w-6 bg-accent" aria-hidden="true" />
          <span>{eyebrow}</span>
        </motion.span>
      )}

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.65, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
        className="group relative mt-3 inline-block cursor-default"
      >
        <h2 className="hover-lift-title relative z-10 font-display text-3xl leading-[1.15] font-semibold tracking-tight text-text sm:text-4xl lg:text-[2.65rem]">
          {title}
        </h2>
        {/* Camada dedicada para sombra crescente sem animar box-shadow (apenas transform + opacity) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-2 left-2 right-2 z-0 h-4 rounded-full bg-accent-deep/15 opacity-0 blur-md scale-x-90 transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-105 group-hover:opacity-100"
        />
      </motion.div>
    </div>
  );
}
