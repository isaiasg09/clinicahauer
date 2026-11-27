import { motion } from 'motion/react';
import { MapPinLine, Star } from '@phosphor-icons/react';
import { getClinicOpenStatus, siteData } from '../data/siteData';
import { OrganicPhotoFrame } from './OrganicPhotoFrame';
import { WhatsAppCTA } from './WhatsAppCTA';
import { AnimatedPetCompanion25D } from './AnimatedPetCompanion25D';

export function Hero() {
  const openStatus = getClinicOpenStatus();
  const clinicPhoto = siteData.fotos[0];
  const dogPortrait = siteData.imagensEditoriais.heroDog;

  return (
    <section id="inicio" className="relative pt-24 pb-6 md:pt-28 md:pb-10">
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Coluna Editorial Esquerda */}
          <div className="lg:col-span-6">
            {/* Linha editorial enxuta com status ao vivo e prova social real */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-bold tracking-wide text-text-muted sm:text-sm"
            >
              <span className="inline-flex items-center gap-2 text-accent-deep">
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 rounded-full ${
                    openStatus.isOpen ? 'bg-accent' : 'bg-accent-2'
                  }`}
                />
                <span>{openStatus.label}</span>
              </span>

              <span aria-hidden="true" className="hidden h-3.5 w-px bg-accent-deep/20 sm:inline-block" />

              <a
                href="#confianca"
                className="inline-flex items-center gap-1.5 text-text transition-colors hover:text-accent"
              >
                <Star weight="fill" className="h-3.5 w-3.5 text-star" aria-hidden="true" />
                <span>{siteData.nota.toFixed(1).replace('.', ',')}</span>
                <span className="font-normal text-text-muted">
                  ({siteData.total_avaliacoes} avaliações no Hauer)
                </span>
              </a>
            </motion.div>

            {/* Headline com máscara e stagger */}
            <h1 className="font-display text-[2.35rem] leading-[1.06] font-semibold tracking-tight text-text sm:text-5xl lg:text-[3.45rem]">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="block"
                >
                  Cuidado veterinário
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.75, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                  className="block"
                >
                  com a atenção que{' '}
                  <span className="italic text-accent-deep">seu pet merece.</span>
                </motion.span>
              </span>
            </h1>

            {/* Subheadline exata */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-xl text-base leading-relaxed text-text-muted sm:text-lg"
            >
              Localizados no Hauer, oferecemos serviços completos com atendimento humanizado e valores acessíveis para quem busca tranquilidade.
            </motion.p>

            {/* CTAs acima da dobra */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 flex flex-wrap items-center gap-4"
            >
              <WhatsAppCTA label="Agendar pelo WhatsApp" />

              <a
                href="#localizacao"
                className="group inline-flex items-center gap-2 rounded-full border border-accent-deep/15 bg-surface-card px-5 py-3 text-sm font-bold text-text transition-colors duration-300 hover:border-accent/45 hover:bg-accent-soft/70 active:scale-[0.98]"
              >
                <MapPinLine
                  weight="regular"
                  className="h-4 w-4 text-accent-2 transition-transform duration-300 group-hover:scale-110"
                  aria-hidden="true"
                />
                <span>Ver Localização</span>
              </a>
            </motion.div>

            {/* Cachorrinho 2.5D animado interativo direto na dobra inicial */}
            <AnimatedPetCompanion25D className="mt-7 max-w-md" />
          </div>

          {/* Coluna Visual Direita: Colagem Editorial 2.5D (Retrato editorial + Foto Maps 1 + Logo pulsante) */}
          <div className="relative lg:col-span-6">
            <div className="relative grid grid-cols-1 gap-4 md:block">
              {/* Retrato editorial do cachorro com leve inclinação curiosa de cabeça */}
              <div className="md:ml-10 md:mr-2">
                <OrganicPhotoFrame
                  src={dogPortrait.url}
                  alt={dogPortrait.alt}
                  aspectClass="aspect-[3/4] max-h-[500px] w-full"
                  priority
                  withGrain
                  badgeText="Atendimento humanizado · Hauer"
                />
              </div>

              {/* Cartão secundário sobreposto em 2.5D no desktop com Foto Google Maps 1 real */}
              <div className="md:absolute md:-bottom-4 md:left-0 md:z-20 md:w-[54%]">
                <OrganicPhotoFrame
                  src={clinicPhoto.url}
                  alt={clinicPhoto.alt}
                  aspectClass="aspect-[4/3]"
                  priority
                  badgeText="Espaço no Hauer"
                />
              </div>

              {/* Logo real da clínica flutuando com sombra difusa em ritmo cardíaco */}
              <div className="pointer-events-none hidden md:block md:absolute md:-top-5 md:right-3 md:z-30">
                <div className="animate-float-gentle relative flex items-center justify-center">
                  <span
                    aria-hidden="true"
                    className="animate-heartbeat-glow absolute -inset-3 rounded-full bg-accent/35 blur-xl"
                  />
                  <span
                    aria-hidden="true"
                    className="animate-heartbeat-glow absolute -inset-1 rounded-full bg-accent-2/25 blur-md"
                  />
                  <div className="relative rounded-full bg-surface-card p-1.5 ring-1 ring-accent-2/35">
                    <img
                      src="/logo-hauer.png"
                      alt="Selo oficial da Clínica Veterinária Hauer"
                      width={96}
                      height={96}
                      className="h-24 w-24 rounded-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Faixa Editorial de Ponte Pós-Hero (GATE-4: elimina espaço morto entre Hero e Seção 1) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 grid grid-cols-1 gap-4 border-y border-accent-deep/12 py-5 sm:grid-cols-3 sm:gap-6"
        >
          <div className="flex flex-col">
            <span className="font-display text-lg font-semibold text-text">
              4,7 ★ no Google
            </span>
            <span className="text-xs text-text-muted sm:text-sm">
              210 avaliações reais de tutores de Curitiba
            </span>
          </div>
          <div className="flex flex-col border-t border-accent-deep/10 pt-3 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6">
            <span className="font-display text-lg font-semibold text-text">
              Clínica & Pet Shop
            </span>
            <span className="text-xs text-text-muted sm:text-sm">
              Consultas, vacinas anuais, banho e tosa e rações
            </span>
          </div>
          <div className="flex flex-col border-t border-accent-deep/10 pt-3 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6">
            <span className="font-display text-lg font-semibold text-text">
              No coração do Hauer
            </span>
            <span className="text-xs text-text-muted sm:text-sm">
              {siteData.enderecoCurto} · {siteData.telefone}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
