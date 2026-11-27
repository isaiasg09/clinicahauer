import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MapPin, NavigationArrow } from '@phosphor-icons/react';
import { siteData } from '../data/siteData';

/**
 * Link para o Google Maps com microinteração #3:
 * Abre o mapa em nova aba e exibe um indicador animado mostrando a direção da rota.
 */
export function MapsRouteLink({
  label = 'Abrir rota no Google Maps',
  variant = 'pill',
  className = '',
}) {
  const [routeActive, setRouteActive] = useState(false);

  useEffect(() => {
    if (!routeActive) return undefined;
    const timer = window.setTimeout(() => setRouteActive(false), 3800);
    return () => window.clearTimeout(timer);
  }, [routeActive]);

  const handleClick = () => {
    setRouteActive(true);
  };

  const styles =
    variant === 'inline'
      ? 'inline-flex items-center gap-2 text-sm font-bold text-accent-deep underline decoration-accent/40 underline-offset-4 hover:text-accent hover:decoration-accent transition-colors duration-300'
      : 'group inline-flex items-center gap-3 rounded-full border border-accent-deep/15 bg-surface-card py-2.5 pl-5 pr-2.5 text-sm font-bold text-text hover:border-accent/45 hover:bg-accent-soft/70 active:scale-[0.98] transition-[transform,background-color,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]';

  return (
    <div className={`inline-flex flex-col items-start gap-2.5 ${className}`}>
      <a
        href={siteData.link_google_maps}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        className={styles}
      >
        <MapPin weight="regular" className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
        <span>{label}</span>
        {variant !== 'inline' && (
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-soft text-accent-deep transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          >
            <NavigationArrow weight="fill" className="h-3.5 w-3.5" />
          </span>
        )}
      </a>

      <AnimatePresence>
        {routeActive && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            role="status"
            aria-live="polite"
            className="inline-flex items-center gap-3 rounded-full border border-accent/25 bg-accent-soft px-3.5 py-1.5 text-xs font-bold text-accent-deep"
          >
            <svg
              viewBox="0 0 64 16"
              fill="none"
              aria-hidden="true"
              className="h-3.5 w-14 shrink-0"
            >
              <circle cx="4" cy="8" r="2.5" fill="#2F92A4" />
              <motion.path
                d="M8 8C20 2 34 14 50 7"
                stroke="#27993C"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="3 3"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.g
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.45, duration: 0.35 }}
              >
                <path
                  d="M49 4L57 7L51 12"
                  stroke="#134720"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </motion.g>
            </svg>
            <span>Rota aberta para o Hauer · Nova aba</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
