import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Clock, Copy, MapPin, Phone } from '@phosphor-icons/react';
import { getClinicOpenStatus, siteData } from '../data/siteData';
import { SectionHeading } from './SectionHeading';
import { OrganicPhotoFrame } from './OrganicPhotoFrame';
import { MapsRouteLink } from './MapsRouteLink';
import { WhatsAppCTA } from './WhatsAppCTA';

const SHORT_DAY_LABELS = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];

export function LocationSection() {
  const openStatus = getClinicOpenStatus();
  const [selectedDay, setSelectedDay] = useState(openStatus.dayIndex);
  const [copied, setCopied] = useState(false);

  const photo = siteData.fotos[4];
  const selectedLine = siteData.horario_funcionamento[selectedDay] ?? siteData.horario_funcionamento[0];
  const [selectedDayName, selectedDayHours] = selectedLine.split(': ');

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(siteData.endereco);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="localizacao"
      className="relative border-t border-accent-deep/10 py-16 lg:py-22"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="05 · Localização & Horários"
          title="Fácil acesso no bairro Hauer para cuidar do seu pet sem pressa."
          className="max-w-3xl"
        />

        {/* GATE-4: Grid 12 colunas com alturas igualadas (lg:items-stretch) sem espaço morto */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-8">
          {/* Esquerda: Foto Google Maps 5 em altura total + placa translúcida de endereço/telefone */}
          <div className="flex flex-col lg:col-span-6">
            <OrganicPhotoFrame
              src={photo.url}
              alt={photo.alt}
              aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[430px]"
              badgeText="Bairro Hauer · Curitiba"
              className="h-full"
            >
              {/* Placa frosted apoiada sobre o rodapé da moldura */}
              <div className="mt-3 rounded-[1.5rem] bg-surface p-1.5 ring-1 ring-accent-deep/10">
                <div className="flex flex-col justify-between gap-3 rounded-[calc(1.5rem-0.375rem)] bg-surface-card/95 p-4 sm:flex-row sm:items-center">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-accent-deep">
                      <MapPin weight="fill" className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      <span>Endereço Oficial</span>
                    </div>
                    <p className="mt-1 text-xs leading-snug font-bold text-text sm:text-sm">
                      {siteData.endereco}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className="inline-flex items-center gap-1.5 rounded-full border border-accent-deep/15 bg-bg px-3 py-1.5 text-xs font-bold text-text-muted transition-colors hover:border-accent/40 hover:text-accent-deep"
                    >
                      {copied ? (
                        <>
                          <Check weight="bold" className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                          <span>Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy weight="regular" className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copiar</span>
                        </>
                      )}
                    </button>

                    <a
                      href={`tel:${siteData.telefone_internacional.replace(/\s+/g, '')}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1.5 text-xs font-bold text-accent-deep transition-colors hover:bg-accent hover:text-white"
                    >
                      <Phone weight="regular" className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{siteData.telefone}</span>
                    </a>
                  </div>
                </div>
              </div>
            </OrganicPhotoFrame>
          </div>

          {/* Direita: Painel compacto equilibrado com 2 cartões resumo + grade interativa 7-dias */}
          <div className="flex flex-col lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-[2rem] bg-surface p-2 ring-1 ring-accent-deep/10"
            >
              <div className="flex h-full flex-col justify-between rounded-[calc(2rem-0.5rem)] bg-surface-card p-6 sm:p-8">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent-soft px-3 py-1 text-xs font-bold text-accent-deep">
                      <Clock weight="regular" className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      <span>{openStatus.label}</span>
                    </span>
                    <span className="text-xs font-bold uppercase tracking-[0.14em] text-text-muted">
                      Curitiba · PR
                    </span>
                  </div>

                  <p className="mt-4 text-base leading-relaxed font-bold text-text sm:text-lg">
                    Estamos bem localizados no Hauer, em Curitiba, atendendo você toda semana das 08:00 às 19:00.
                  </p>

                  {/* 2 cartões resumo (Seg–Sex / Sáb–Dom) */}
                  <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border border-accent-deep/10 bg-bg/80 p-4">
                      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent-deep">
                        Segunda a Sexta
                      </p>
                      <p className="mt-1 font-display text-2xl font-semibold text-text">
                        08:00 – 19:00
                      </p>
                      <p className="mt-0.5 text-xs text-text-muted">
                        Clínica, vacinas, banho e tosa
                      </p>
                    </div>

                    <div className="rounded-2xl border border-accent-deep/10 bg-bg/80 p-4">
                      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent-2">
                        Sábado · Domingo
                      </p>
                      <p className="mt-1 font-display text-2xl font-semibold text-text">
                        08:00 – 17:00
                      </p>
                      <p className="mt-0.5 text-xs text-text-muted">
                        Aos domingos: Fechado
                      </p>
                    </div>
                  </div>

                  {/* Grade compacta interativa dos 7 dias com layoutId */}
                  <div className="mt-6">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-text-muted">
                      Consultar dia da semana
                    </p>
                    <div
                      role="tablist"
                      aria-label="Horário por dia da semana"
                      className="mt-2.5 grid grid-cols-7 gap-1.5"
                    >
                      {SHORT_DAY_LABELS.map((shortLabel, idx) => {
                        const isSelected = selectedDay === idx;
                        const isToday = idx === openStatus.dayIndex;
                        return (
                          <button
                            key={shortLabel}
                            type="button"
                            role="tab"
                            aria-selected={isSelected}
                            onClick={() => setSelectedDay(idx)}
                            className={`relative rounded-xl py-2 text-center text-xs font-bold transition-colors ${
                              isSelected ? 'text-white' : 'text-text-muted hover:text-text'
                            }`}
                          >
                            {isSelected && (
                              <motion.span
                                layoutId="clinic-day-pill"
                                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                                className="absolute inset-0 rounded-xl bg-accent"
                              />
                            )}
                            {!isSelected && (
                              <span
                                aria-hidden="true"
                                className="absolute inset-0 rounded-xl border border-accent-deep/10 bg-bg/60"
                              />
                            )}
                            <span className="relative z-10 block">{shortLabel}</span>
                            {isToday && (
                              <span
                                aria-hidden="true"
                                className={`relative z-10 mx-auto mt-0.5 block h-1 w-1 rounded-full ${
                                  isSelected ? 'bg-white' : 'bg-accent'
                                }`}
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-3 flex items-center justify-between rounded-2xl bg-accent-soft/75 px-4 py-2.5 text-sm">
                      <span className="font-bold capitalize text-accent-deep">
                        {selectedDayName}
                        {selectedDay === openStatus.dayIndex ? ' (Hoje)' : ''}
                      </span>
                      <span className="font-bold text-text">{selectedDayHours}</span>
                    </div>
                  </div>
                </div>

                {/* CTAs de Rota e WhatsApp */}
                <div className="mt-7 flex flex-wrap items-start gap-3 border-t border-accent-deep/10 pt-5">
                  <MapsRouteLink label="Ver rota no Google Maps" />
                  <WhatsAppCTA
                    label="Agendar no WhatsApp"
                    message="Olá! Gostaria de confirmar um horário de atendimento na Clínica Veterinária Hauer."
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
