import { motion } from 'motion/react';
import { Quotes, Star } from '@phosphor-icons/react';
import { siteData } from '../data/siteData';
import { SectionHeading } from './SectionHeading';
import { OrganicPhotoFrame } from './OrganicPhotoFrame';
import { WhatsAppCTA } from './WhatsAppCTA';
import { DogCatContourSVG } from './LineArtMotifs';

export function TrustSection() {
  const photo = siteData.fotos[5];

  return (
    <section
      id="confianca"
      className="relative border-t border-accent-deep/10 py-16 lg:py-22"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho + Foto Google Maps 6 */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="06 · Confiança Comprovada"
              title="Recomendada por tutores que valorizam atenção e preço justo."
            />

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 text-lg leading-relaxed text-text sm:text-xl"
            >
              Super indicado essa clínica... preço justo e serviços excelentes, conforme dizem nossos clientes satisfeitos.
            </motion.p>

            {/* Destaque numérico real 4.7 / 210 avaliações */}
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 inline-block rounded-[1.85rem] bg-surface p-1.5 ring-1 ring-accent-deep/10"
            >
              <div className="flex flex-wrap items-center gap-5 rounded-[calc(1.85rem-0.375rem)] bg-surface-card px-6 py-4">
                <div className="font-display text-4xl font-semibold text-text sm:text-5xl">
                  {siteData.nota.toFixed(1).replace('.', ',')}
                </div>
                <div>
                  <div className="flex items-center gap-1 text-star" aria-label="Nota 4,7 de 5 estrelas">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} weight="fill" className="h-4 w-4" aria-hidden="true" />
                    ))}
                  </div>
                  <p className="mt-1 text-sm font-bold text-text">
                    {siteData.total_avaliacoes} avaliações reais no Google
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-5">
            <OrganicPhotoFrame
              src={photo.url}
              alt={photo.alt}
              aspectClass="aspect-square"
              badgeText="4,7 ★ no Google"
            />
          </div>
        </div>

        {/* Todas as 3 avaliações reais do JSON */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {siteData.avaliacoes.map((review, index) => (
            <motion.article
              key={review.autor}
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                duration: 0.6,
                delay: index * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -4 }}
              className="rounded-[2rem] bg-surface p-1.5 ring-1 ring-accent-deep/8"
            >
              <div className="flex h-full flex-col justify-between rounded-[calc(2rem-0.375rem)] bg-surface-card p-6 sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1 text-star" aria-label={`Avaliação ${review.nota} de 5`}>
                      {Array.from({ length: review.nota }).map((_, idx) => (
                        <Star key={idx} weight="fill" className="h-4 w-4" aria-hidden="true" />
                      ))}
                    </div>
                    <Quotes weight="light" className="h-6 w-6 text-accent/45" aria-hidden="true" />
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-text sm:text-base">
                    “{review.texto}”
                  </p>
                </div>

                <div className="mt-6 border-t border-accent-deep/10 pt-4">
                  <p className="text-sm font-bold text-accent-deep">{review.autor}</p>
                  <p className="text-xs text-text-muted">Cliente verificado · Google Maps</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Único cartão-ponte flutuante na cor profunda da marca conectando prova social ao WhatsApp (GATE-2) */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 rounded-[2.25rem] bg-surface p-2 ring-1 ring-accent-deep/10"
        >
          <div className="relative overflow-hidden rounded-[calc(2.25rem-0.5rem)] bg-accent-deep px-6 py-10 text-white sm:px-12 sm:py-12">
            <DogCatContourSVG
              className="pointer-events-none absolute -right-10 -bottom-10 h-60 w-60 text-white/18 sm:h-72 sm:w-72"
              strokeWidth={1.4}
            />

            <div className="relative z-10 flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-accent/45 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em]">
                  Agendamento Direto
                </span>
                <h3 className="mt-4 font-display text-3xl leading-tight font-semibold sm:text-4xl">
                  Pronto para agendar o cuidado do seu pet no Hauer?
                </h3>
                <p className="mt-3 text-base leading-relaxed text-white/88">
                  Fale diretamente com a nossa equipe pelo WhatsApp {siteData.telefone} ou venha nos visitar na {siteData.enderecoCurto}.
                </p>
              </div>

              <WhatsAppCTA
                label="Agendar pelo WhatsApp"
                variant="inverted"
                className="shrink-0"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
