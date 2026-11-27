import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { WhatsappLogo, ArrowUpRight, InstagramLogo } from '@phosphor-icons/react';
import { buildWhatsAppUrl, siteData } from '../data/siteData';

const NAV_LINKS = [
  { label: 'Sobre Nós', href: '#sobre' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Guia Pet', href: '#cuidados' },
  { label: 'Atendimento', href: '#atendimento' },
  { label: 'Localização', href: '#localizacao' },
  { label: 'Confiança', href: '#confianca' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-4 z-40 px-4">
        <nav
          aria-label="Navegação principal"
          className="pointer-events-auto mx-auto flex w-full max-w-5xl items-center justify-between gap-4 rounded-full border border-accent-deep/10 bg-bg/85 px-3 py-2 shadow-[0_12px_36px_-18px_rgba(19,71,32,0.18)] backdrop-blur-xl sm:px-4"
        >
          {/* Marca com logo real da clínica */}
          <a
            href="#inicio"
            className="group flex items-center gap-2.5 rounded-full pr-2 transition-opacity duration-300 hover:opacity-90"
          >
            <img
              src="/logo-hauer.png"
              alt="Logo da Clínica Veterinária Hauer"
              width={40}
              height={40}
              className="h-9 w-9 rounded-full object-cover ring-1 ring-accent-2/35 sm:h-10 sm:w-10"
            />
            <span className="font-display text-base italic font-semibold tracking-tight text-text sm:text-lg">
              {siteData.nomeCurto}
            </span>
          </a>

          {/* Links desktop */}
          <ul className="hidden items-center gap-6 lg:flex">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-sm font-bold text-text-muted transition-colors duration-300 hover:text-accent"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Ação rápida desktop + botão hambúrguer mobile */}
          <div className="flex items-center gap-2">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="group hidden items-center gap-2 rounded-full bg-accent py-1.5 pl-4 pr-1.5 text-xs font-bold tracking-wide text-white transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-accent-hover active:scale-[0.98] sm:inline-flex"
            >
              <WhatsappLogo weight="fill" className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp</span>
              <span
                aria-hidden="true"
                className="flex h-6 w-6 items-center justify-center rounded-full bg-white/18 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                <ArrowUpRight weight="bold" className="h-3.5 w-3.5" />
              </span>
            </a>

            {/* Morph 2 linhas -> X */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-overlay"
              aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-accent-deep/12 bg-surface-card text-text transition-colors duration-300 hover:border-accent/40 lg:hidden"
            >
              <span
                aria-hidden="true"
                className={`absolute h-[1.75px] w-4 rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen ? 'translate-y-0 rotate-45' : '-translate-y-1.5 rotate-0'
                }`}
              />
              <span
                aria-hidden="true"
                className={`absolute h-[1.75px] w-4 rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen ? 'translate-y-0 -rotate-45' : 'translate-y-1.5 rotate-0'
                }`}
              />
            </button>
          </div>
        </nav>
      </header>

      {/* Overlay Fullscreen Mobile (Fluid Island Reveal) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-bg/92 px-6 pt-28 pb-10 backdrop-blur-2xl lg:hidden"
          >
            <nav aria-label="Menu móvel">
              <ul className="flex flex-col gap-3">
                {NAV_LINKS.map((item, idx) => (
                  <li key={item.href} className="overflow-hidden">
                    <motion.a
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      initial={{ opacity: 0, y: 28 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 16 }}
                      transition={{
                        duration: 0.45,
                        delay: 0.05 + idx * 0.05,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="block py-2 font-display text-3xl font-semibold text-text transition-colors hover:text-accent"
                    >
                      {item.label}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.45, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-4 rounded-[1.75rem] bg-surface p-5 ring-1 ring-accent-deep/10"
            >
              <p className="text-sm leading-relaxed text-text-muted">
                {siteData.endereco}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-bold text-white"
                >
                  <WhatsappLogo weight="fill" className="h-4 w-4" aria-hidden="true" />
                  <span>Agendar pelo WhatsApp</span>
                </a>
                {siteData.instagram && (
                  <a
                    href={siteData.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-accent-deep/15 bg-surface-card px-4 py-3 text-sm font-bold text-text"
                  >
                    <InstagramLogo weight="regular" className="h-4 w-4 text-accent" aria-hidden="true" />
                    <span>Instagram</span>
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
