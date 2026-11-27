import { motion } from 'motion/react';
import {
  Bathtub,
  BowlFood,
  InstagramLogo,
  Stethoscope,
  Syringe,
  ArrowUpRight,
} from '@phosphor-icons/react';
import { siteData } from '../data/siteData';
import { SectionHeading } from './SectionHeading';
import { OrganicPhotoFrame } from './OrganicPhotoFrame';
import { PawTrailOutline } from './LineArtMotifs';

const SERVICES = [
  {
    icon: Stethoscope,
    title: 'Clínica Veterinária',
    description:
      'Consultas atenciosas para cães e gatos com explicações claras e orientações práticas para a rotina em casa.',
    accent: 'text-accent',
  },
  {
    icon: Syringe,
    title: 'Vacinação Anual',
    description:
      'Protocolos de imunização para filhotes e adultos com acompanhamento cuidadoso do médico veterinário.',
    accent: 'text-accent-2',
  },
  {
    icon: Bathtub,
    title: 'Banho e Tosa',
    description:
      'Higiene, banho de ozônio e cuidado estético em espaço limpo, seguro e tranquilo para o bem-estar do pet.',
    accent: 'text-accent',
  },
  {
    icon: BowlFood,
    title: 'Pet Shop e Rações',
    description:
      'Rações e itens essenciais reunidos no mesmo endereço no Hauer com preço justo e atendimento próximo.',
    accent: 'text-accent-2',
  },
];

export function ServicesSection() {
  const photo = siteData.fotos[2];

  return (
    <section
      id="servicos"
      className="relative border-t border-accent-deep/10 py-16 lg:py-22"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="02 · Nossos Serviços"
            title="Tudo o que seu pet precisa no mesmo lugar seguro."
            className="max-w-2xl"
          />

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-md text-base leading-relaxed text-text-muted sm:text-lg"
          >
            Pet Shop e clínica veterinária, banho e tosa, rações — tudo em um lugar seguro.
          </motion.p>
        </div>

        {/* Bento Grid Assimétrico (colapsa para 1 coluna abaixo de lg) */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Foto Google Maps 3 em destaque */}
          <div className="lg:col-span-7">
            <OrganicPhotoFrame
              src={photo.url}
              alt={photo.alt}
              aspectClass="aspect-[4/3]"
              badgeText="Clínica & Pet Shop"
              className="h-full"
            />
          </div>

          {/* Card editorial leve em contorno verde grama conectando ao Instagram */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="h-full rounded-[2rem] bg-surface p-2 ring-1 ring-accent-deep/10">
              <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[calc(2rem-0.5rem)] bg-surface-card p-7 ring-1 ring-accent/20 sm:p-8">
                <PawTrailOutline
                  className="pointer-events-none absolute -top-2 -right-2 h-32 w-32 text-accent/22"
                />

                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent-soft px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-accent-deep">
                    <InstagramLogo weight="regular" className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    <span>{siteData.instagramHandle}</span>
                  </span>

                  <h3 className="mt-5 font-display text-2xl leading-snug font-semibold text-text sm:text-3xl">
                    Dicas diárias e orientação para tutores.
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-text-muted sm:text-base">
                    No nosso Instagram compartilhamos conteúdos educativos sobre vacinação, cuidados com filhotes, banho de ozônio, raças sensíveis ao calor e bem-estar para cães e gatos.
                  </p>
                </div>

                {siteData.instagram && (
                  <div className="mt-7">
                    <a
                      href={siteData.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2.5 rounded-full bg-accent py-2.5 pl-5 pr-2.5 text-sm font-bold text-white transition-colors duration-300 hover:bg-accent-hover active:scale-[0.98]"
                    >
                      <span>Acompanhar no Instagram</span>
                      <span
                        aria-hidden="true"
                        className="flex h-7 w-7 items-center justify-center rounded-full bg-white/18 text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      >
                        <ArrowUpRight weight="bold" className="h-3.5 w-3.5" />
                      </span>
                    </a>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* 4 Cards de serviços Double-Bezel */}
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                className="lg:col-span-3"
              >
                <div className="h-full rounded-[1.85rem] bg-surface p-1.5 ring-1 ring-accent-deep/8">
                  <div className="flex h-full flex-col rounded-[calc(1.85rem-0.375rem)] bg-surface-card p-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-accent-deep/10 bg-accent-soft/75">
                      <Icon weight="light" className={`h-6 w-6 ${service.accent}`} aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-semibold text-text">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-text-muted">
                      {service.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
