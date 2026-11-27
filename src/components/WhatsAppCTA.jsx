import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { WhatsappLogo, ArrowUpRight } from '@phosphor-icons/react';
import { buildWhatsAppUrl } from '../data/siteData';

/**
 * Botão CTA de WhatsApp com arquitetura Button-in-Button e microinteração #2:
 * Pulsa suavemente em verde grama quando o usuário rola a página até ele.
 */
export function WhatsAppCTA({
  label = 'Agendar pelo WhatsApp',
  message,
  variant = 'primary',
  className = '',
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.65 });

  const isLightOnGreen = variant === 'inverted';

  const baseStyles = isLightOnGreen
    ? 'bg-surface-card text-accent-deep hover:bg-accent-soft ring-1 ring-white/30'
    : 'bg-accent text-white hover:bg-accent-hover ring-1 ring-accent-deep/15';

  const iconWrapStyles = isLightOnGreen
    ? 'bg-accent text-white'
    : 'bg-white/18 text-white';

  return (
    <div ref={ref} className={`relative inline-flex ${className}`}>
      {/* Anel pulsante suave acionado quando o botão entra na área visível do scroll */}
      {isInView && (
        <span
          aria-hidden="true"
          className={`animate-whatsapp-ring pointer-events-none absolute inset-0 rounded-full ${
            isLightOnGreen ? 'bg-white/40' : 'bg-accent/45'
          }`}
        />
      )}

      <motion.a
        href={buildWhatsAppUrl(message)}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className={`group relative z-10 inline-flex items-center gap-3 rounded-full py-2.5 pl-6 pr-2.5 text-sm font-bold tracking-wide transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${baseStyles}`}
      >
        <WhatsappLogo weight="fill" className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span>{label}</span>
        <span
          className={`flex h-8 w-8 items-center justify-center rounded-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105 ${iconWrapStyles}`}
          aria-hidden="true"
        >
          <ArrowUpRight weight="bold" className="h-4 w-4" />
        </span>
      </motion.a>
    </div>
  );
}
