import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { InstagramLogo, Phone, WhatsappLogo } from '@phosphor-icons/react';
import { buildWhatsAppUrl, siteData } from '../data/siteData';
import { MapsRouteLink } from './MapsRouteLink';

/**
 * Rodapé com microinteração #5:
 * Ao rolar até o final da página, muda sutilmente para um tom mais escuro do que o fundo,
 * animando apenas `opacity` em uma camada dedicada (60 FPS).
 */
export function Footer() {
  const footerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  });

  const darkenOpacity = useTransform(scrollYProgress, [0.1, 1], [0.08, 0.92]);

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden border-t border-accent-deep/10 bg-bg pt-16 pb-12"
    >
      {/* Camada de escurecimento sutil controlada pelo scroll */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: darkenOpacity }}
        className="pointer-events-none absolute inset-0 z-0 bg-[#DDE6DE]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Identidade */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <img
                src="/logo-hauer.png"
                alt="Logo da Clínica Veterinária Hauer"
                width={52}
                height={52}
                className="h-13 w-13 rounded-full object-cover ring-1 ring-accent-2/35"
              />
              <div>
                <p className="font-display text-xl italic font-semibold text-text">
                  {siteData.nome}
                </p>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent-deep">
                  {siteData.nicho} · {siteData.bairro}, {siteData.cidade}
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-text-muted">
              {siteData.endereco}
            </p>

            <div className="mt-5">
              <MapsRouteLink label="Ver clínica no Google Maps" variant="inline" />
            </div>
          </div>

          {/* Contato e Canais Reais */}
          <div className="md:col-span-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-accent-deep">
              Contato Direto
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={`tel:${siteData.telefone_internacional.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 font-bold text-text transition-colors hover:text-accent"
                >
                  <Phone weight="regular" className="h-4 w-4 text-accent-2" aria-hidden="true" />
                  <span>{siteData.telefone}</span>
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-bold text-text transition-colors hover:text-accent"
                >
                  <WhatsappLogo weight="fill" className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span>WhatsApp para Agendamento</span>
                </a>
              </li>
              {siteData.instagram && (
                <li>
                  <a
                    href={siteData.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-bold text-text transition-colors hover:text-accent"
                  >
                    <InstagramLogo weight="regular" className="h-4 w-4 text-accent" aria-hidden="true" />
                    <span>{siteData.instagramHandle}</span>
                  </a>
                </li>
              )}
            </ul>
          </div>

          {/* Resumo de Horários */}
          <div className="md:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-accent-deep">
              Funcionamento
            </h2>
            <ul className="mt-4 space-y-1.5 text-sm text-text-muted">
              <li>Seg a Sex: 08:00 – 19:00</li>
              <li>Sábado: 08:00 – 17:00</li>
              <li>Domingo: Fechado</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-accent-deep/12 pt-6 text-xs text-text-muted sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {siteData.nome}. Todos os direitos reservados.
          </p>
          <p>
            Hauer, Curitiba – PR · Nota {siteData.nota.toFixed(1).replace('.', ',')} ★ ({siteData.total_avaliacoes} avaliações)
          </p>
        </div>
      </div>
    </footer>
  );
}
