import { motion } from 'motion/react';
import { WhatsappLogo } from '@phosphor-icons/react';
import { buildWhatsAppUrl } from '../data/siteData';

export function FloatingWhatsApp() {
  return (
    <motion.a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agendar pelo WhatsApp da Clínica Veterinária Hauer"
      initial={{ opacity: 0, scale: 0.9, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.95 }}
      className="group fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-accent p-3.5 text-white shadow-[0_14px_34px_-12px_rgba(19,71,32,0.5)] ring-1 ring-white/25 sm:px-5 sm:py-3"
    >
      <span
        aria-hidden="true"
        className="animate-whatsapp-ring pointer-events-none absolute inset-0 rounded-full bg-accent/40"
      />
      <WhatsappLogo weight="fill" className="relative z-10 h-6 w-6 shrink-0" aria-hidden="true" />
      <span className="relative z-10 hidden text-sm font-bold tracking-wide sm:inline">
        Agendar
      </span>
    </motion.a>
  );
}
