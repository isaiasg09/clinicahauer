import { motion } from 'motion/react';
import { Quotes, Star } from '@phosphor-icons/react';
import { siteData } from '../data/siteData';
import { SectionHeading } from './SectionHeading';
import { OrganicPhotoFrame } from './OrganicPhotoFrame';
import { OrganicWaveDivider, DogCatContourSVG } from './LineArtMotifs';
import { WhatsAppCTA } from './WhatsAppCTA';

export function CareSection() {
  const photo = siteData.fotos[3];
  const featuredReview = siteData.avaliacoes[0];

  return (
    <section
      id="atendimento"
      className="relative overflow-hidden border-t border-accent-deep/10 py-16 lg:py-22"
    >
      <OrganicWaveDivider className="mb-6" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Narrativa de atendimento humanizado à esquerda */}
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="04 · Atendimento Humanizado"
              title="Calma, paciência e boas orientações em cada consulta."
            />

            <motion.blockquote
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 rounded-[2rem] bg-surface p-2 ring-1 ring-accent-deep/10"
            >
              <div className="relative rounded-[calc(2rem-0.5rem)] bg-surface-card p-6 sm:p-8">
                <Quotes
                  weight="light"
                  className="h-8 w-8 text-accent/60"
                  aria-hidden="true"
                />
                <p className="mt-3 font-display text-xl leading-relaxed font-medium text-text sm:text-2xl">
                  “Hoje levei minha gata para tomar as vacinas anuais e o atendimento do Dr foi muito bom, com boas dicas.”
                </p>
                <footer className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-accent-deep/10 pt-4">
                  <cite className="text-sm font-bold not-italic text-accent-deep">
                    {featuredReview.autor}
                  </cite>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-text-muted">
                    <Star weight="fill" className="h-3.5 w-3.5 text-star" aria-hidden="true" />
                    <span>{featuredReview.nota},0 · Avaliação no Google</span>
                  </span>
                </footer>
              </div>
            </motion.blockquote>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 flex flex-wrap items-center gap-4"
            >
              <WhatsAppCTA
                label="Conversar sobre o seu pet"
                message="Olá! Gostaria de informações sobre consulta ou vacinas para o meu pet."
              />
            </motion.div>
          </div>

          {/* Foto Google Maps 4 à direita */}
          <div className="relative lg:col-span-5">
            <OrganicPhotoFrame
              src={photo.url}
              alt={photo.alt}
              aspectClass="aspect-square"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-9 -bottom-9 -z-10 opacity-40"
            >
              <DogCatContourSVG
                className="h-40 w-40 text-accent-2"
                strokeWidth={1.35}
                animateDraw
              />
            </div>
          </div>
        </div>
      </div>

      <OrganicWaveDivider className="mt-8" />
    </section>
  );
}
