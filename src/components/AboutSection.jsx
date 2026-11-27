import { motion } from 'motion/react';
import { ShieldCheck, Star, UsersThree } from '@phosphor-icons/react';
import { siteData } from '../data/siteData';
import { SectionHeading } from './SectionHeading';
import { OrganicPhotoFrame } from './OrganicPhotoFrame';
import { DogCatContourSVG } from './LineArtMotifs';

export function AboutSection() {
  const photo = siteData.fotos[1];

  return (
    <section id="sobre" className="relative py-16 lg:py-22">
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Foto Google Maps 2 à esquerda */}
          <div className="relative lg:col-span-5">
            <OrganicPhotoFrame
              src={photo.url}
              alt={photo.alt}
              aspectClass="aspect-square"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-9 -left-7 -z-10 opacity-45"
            >
              <DogCatContourSVG
                className="h-32 w-32 text-accent"
                strokeWidth={1.4}
                animateDraw
              />
            </div>
          </div>

          {/* Narrativa de credibilidade à direita */}
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="01 · Sobre Nós"
              title="Cuidado atento que conquista a confiança das famílias do Hauer."
            />

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 text-lg leading-relaxed text-text sm:text-xl"
            >
              Serviços de qualidade e pessoas qualificados para tratar da sua cachorra, como recomenda a maioria dos clientes.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3.5 text-base leading-relaxed text-text-muted"
            >
              Cada consulta, vacina ou banho acontece em um espaço limpo e bem iluminado, pensado para reduzir o estresse de cães e gatos e dar tranquilidade a quem cuida deles todos os dias em Curitiba.
            </motion.p>

            {/* Métricas reais em cards Double-Bezel */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {[
                {
                  icon: Star,
                  value: `${siteData.nota.toFixed(1).replace('.', ',')} / 5,0`,
                  label: 'Nota média no Google',
                  accent: 'text-star',
                },
                {
                  icon: UsersThree,
                  value: `${siteData.total_avaliacoes}+`,
                  label: 'Avaliações de tutores',
                  accent: 'text-accent',
                },
                {
                  icon: ShieldCheck,
                  value: 'Hauer · CWB',
                  label: 'Atendimento próximo e seguro',
                  accent: 'text-accent-2',
                },
              ].map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 16, scale: 0.96 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{
                      duration: 0.55,
                      delay: 0.1 + idx * 0.07,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="rounded-[1.6rem] bg-surface p-1.5 ring-1 ring-accent-deep/8"
                  >
                    <div className="flex h-full flex-col justify-between rounded-[calc(1.6rem-0.375rem)] bg-surface-card p-4">
                      <Icon weight="light" className={`h-6 w-6 ${stat.accent}`} aria-hidden="true" />
                      <div className="mt-3">
                        <p className="font-display text-xl font-semibold text-text">{stat.value}</p>
                        <p className="mt-0.5 text-xs text-text-muted">{stat.label}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
