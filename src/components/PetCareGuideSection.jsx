import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CheckCircle,
  Drop,
  InstagramLogo,
  PawPrint,
  ShieldCheck,
  Syringe,
  ArrowUpRight,
} from '@phosphor-icons/react';
import { siteData } from '../data/siteData';
import { SectionHeading } from './SectionHeading';
import { OrganicPhotoFrame } from './OrganicPhotoFrame';
import { WhatsAppCTA } from './WhatsAppCTA';

const TOPIC_ICONS = {
  vacinacao: Syringe,
  ozonio: Drop,
  filhotes: PawPrint,
  prevencao: ShieldCheck,
};

/**
 * Seção interativa inspirada nos conteúdos reais publicados pela clínica no Instagram:
 * Vacinação, Banho de Ozônio (4 benefícios), Filhotes & Rotina e Prevenção & Raças.
 */
export function PetCareGuideSection() {
  const [activeId, setActiveId] = useState(siteData.guiaCuidados[0].id);
  const activeTopic =
    siteData.guiaCuidados.find((item) => item.id === activeId) ?? siteData.guiaCuidados[0];

  const petCarePhoto = siteData.imagensEditoriais.petCare;

  return (
    <section
      id="cuidados"
      className="relative border-t border-accent-deep/10 py-16 lg:py-22"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="03 · Guia de Cuidados"
            title="Orientações práticas que compartilhamos com os tutores."
            className="max-w-2xl"
          />

          <p className="max-w-md text-sm leading-relaxed text-text-muted sm:text-base">
            Temas reais do nosso dia a dia clínico e do{' '}
            <a
              href={siteData.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-accent-deep underline decoration-accent/40 underline-offset-4 hover:text-accent"
            >
              {siteData.instagramHandle}
            </a>{' '}
            para ajudar no bem-estar de cães e gatos.
          </p>
        </div>

        {/* Seletor com layoutId em mola */}
        <div
          role="tablist"
          aria-label="Temas de cuidados com pets"
          className="mt-9 flex flex-wrap gap-2"
        >
          {siteData.guiaCuidados.map((topic) => {
            const Icon = TOPIC_ICONS[topic.id] ?? PawPrint;
            const isSelected = topic.id === activeId;
            return (
              <button
                key={topic.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`panel-${topic.id}`}
                id={`tab-${topic.id}`}
                onClick={() => setActiveId(topic.id)}
                className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold tracking-wide transition-colors duration-300 sm:text-sm ${
                  isSelected ? 'text-white' : 'text-text-muted hover:text-text'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="care-topic-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-accent"
                  />
                )}
                {!isSelected && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full border border-accent-deep/12 bg-surface-card/70"
                  />
                )}
                <Icon weight={isSelected ? 'fill' : 'light'} className="relative z-10 h-4 w-4" aria-hidden="true" />
                <span className="relative z-10">{topic.tabLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Grid 12 colunas com alturas equilibradas */}
        <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Painel interativo à esquerda */}
          <div className="lg:col-span-7">
            <div className="h-full rounded-[2rem] bg-surface p-2 ring-1 ring-accent-deep/10">
              <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[calc(2rem-0.5rem)] bg-surface-card p-6 sm:p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTopic.id}
                    id={`panel-${activeTopic.id}`}
                    role="tabpanel"
                    aria-labelledby={`tab-${activeTopic.id}`}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="relative z-10"
                  >
                    <h3 className="font-display text-2xl leading-snug font-semibold text-text sm:text-3xl">
                      {activeTopic.titulo}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-text-muted sm:text-base">
                      {activeTopic.resumo}
                    </p>

                    <ul className="mt-6 space-y-3.5">
                      {activeTopic.pontos.map((ponto) => (
                        <li
                          key={ponto}
                          className="flex items-start gap-3 rounded-2xl border border-accent-deep/8 bg-bg/75 px-4 py-3 text-sm leading-relaxed text-text"
                        >
                          <CheckCircle
                            weight="fill"
                            className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                            aria-hidden="true"
                          />
                          <span>{ponto}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>

                <div className="relative z-10 mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-accent-deep/10 pt-5">
                  <WhatsAppCTA
                    label={activeTopic.ctaTexto}
                    message={activeTopic.whatsappMsg}
                  />

                  <a
                    href={siteData.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-accent-deep hover:text-accent"
                  >
                    <InstagramLogo weight="regular" className="h-4 w-4" aria-hidden="true" />
                    <span>Ver dicas no Instagram</span>
                    <ArrowUpRight weight="bold" className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Fotografia editorial à direita */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <OrganicPhotoFrame
              src={petCarePhoto.url}
              alt={petCarePhoto.alt}
              aspectClass="aspect-[4/3]"
              badgeText="Cães & Gatos · Bem-estar"
            />

            <div className="rounded-[1.75rem] bg-surface p-1.5 ring-1 ring-accent-deep/8">
              <div className="flex items-center justify-between gap-4 rounded-[calc(1.75rem-0.375rem)] bg-surface-card px-5 py-4">
                <div>
                  <p className="font-display text-base font-semibold text-text">
                    Conteúdo educativo toda semana
                  </p>
                  <p className="mt-0.5 text-xs text-text-muted">
                    Raças, prevenção, alimentação e comportamento pet no Instagram oficial.
                  </p>
                </div>
                <a
                  href={siteData.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Abrir Instagram oficial da Clínica Veterinária Hauer"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent-deep transition-transform duration-300 hover:scale-105 hover:bg-accent hover:text-white"
                >
                  <InstagramLogo weight="regular" className="h-5 w-5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
