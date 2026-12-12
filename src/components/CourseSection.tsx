"use client";

import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Laptop,
  RefreshCw,
  Video,
} from "lucide-react";
import { COURSE_CONTENT, buildCourseEnrollmentUrl } from "@/data/site-config";
import { trackConversion } from "@/lib/analytics";
import { Reveal } from "./MotionPrimitives";

export function CourseSection() {
  const [openModuleId, setOpenModuleId] = useState<string>(
    COURSE_CONTENT.modules[0]?.id ?? "mod-01"
  );

  const toggleModule = (id: string) => {
    setOpenModuleId((prev) => (prev === id ? "" : id));
  };

  return (
    <section id="curso" className="relative">
      {/* 1. Abertura do Curso — Destaque visual próprio na cor principal da logo (#937865) */}
      <div className="bg-taupe text-branco pt-12 sm:pt-18 lg:pt-20 pb-0 overflow-hidden">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-10 xl:gap-14">
            {/* Texto e Proposta de Formação */}
            <div className="relative z-10 lg:col-span-6 space-y-5 sm:space-y-6 pb-2 sm:pb-4 lg:pb-16">
              <Reveal>
                <span className="inline-block rounded-full border border-branco/35 bg-branco/10 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-nude">
                  {COURSE_CONTENT.eyebrow}
                </span>
              </Reveal>

              <Reveal delay={0.06}>
                <h2 className="display-section text-branco">
                  TRANSFORME SUA HABILIDADE EM UMA{" "}
                  <span className="italic text-nude">PROFISSÃO.</span>
                </h2>
              </Reveal>

              <Reveal delay={0.12}>
                <p className="max-w-xl text-base sm:text-lg leading-relaxed text-nude/95">
                  {COURSE_CONTENT.subtitle}
                </p>
              </Reveal>

              <Reveal delay={0.16}>
                <p className="max-w-xl text-sm sm:text-base leading-relaxed text-branco/85">
                  {COURSE_CONTENT.presentation}
                </p>
              </Reveal>

              {/* Diferenciais e Para quem é indicado */}
              <Reveal delay={0.2}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-branco/25">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-nude">
                      Diferenciais da Formação
                    </p>
                    <ul className="mt-3 space-y-2.5 text-sm text-branco/90">
                      {COURSE_CONTENT.differentials.map((diff) => (
                        <li key={diff} className="flex items-start gap-2.5">
                          <Check className="h-4 w-4 mt-0.5 shrink-0 text-nude" />
                          <span>{diff}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-nude">
                      Para quem é indicado
                    </p>
                    <ul className="mt-3 space-y-2.5 text-sm text-branco/90">
                      {COURSE_CONTENT.targetAudience.map((target) => (
                        <li key={target} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-nude shrink-0" />
                          <span>{target}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.24}>
                <div className="pt-2">
                  <a
                    href={buildCourseEnrollmentUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackConversion("course_inquiry", {
                        origin: "course_hero",
                      })
                    }
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-nude px-7 py-3.5 sm:px-8 sm:py-4 text-[11px] sm:text-xs font-medium uppercase tracking-[0.2em] text-cacau transition-all duration-300 hover:-translate-y-0.5 hover:bg-branco"
                  >
                    <span>{COURSE_CONTENT.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Foto PNG sem fundo em escala proporcional e com respiro em relação ao texto */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end self-end">
              <Reveal delay={0.14} className="flex justify-center lg:justify-end w-full">
                <img
                  src={COURSE_CONTENT.heroImage}
                  alt={COURSE_CONTENT.heroImageAlt}
                  width={401}
                  height={481}
                  loading="lazy"
                  className="h-[310px] sm:h-[480px] lg:h-[530px] xl:h-[660px] w-auto max-w-full object-contain object-bottom"
                />
              </Reveal>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Conteúdo Programático — Acordeão Interativo dos Módulos */}
      <div className="bg-nude py-12 sm:py-24 lg:py-28 border-b border-taupe-borda/55">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-12">
          <Reveal className="text-center max-w-2xl mx-auto">
            <p className="editorial-eyebrow text-taupe">ESTRUTURA DO CURSO</p>
            <h3 className="display-section mt-3 text-cacau">
              {COURSE_CONTENT.modulesSectionTitle}
            </h3>
            <p className="mt-3 text-sm sm:text-base text-taupe-escuro">
              Uma jornada organizada passo a passo, da preparação ao acabamento
              final.
            </p>
          </Reveal>

          <div className="mt-8 sm:mt-12 space-y-2.5 sm:space-y-3">
            {COURSE_CONTENT.modules.map((mod) => {
              const isOpen = openModuleId === mod.id;
              return (
                <div
                  key={mod.id}
                  className={`rounded-2xl sm:rounded-3xl border transition-colors duration-300 ${
                    isOpen
                      ? "border-taupe/70 bg-offwhite"
                      : "border-taupe-borda/60 bg-offwhite/80 hover:border-taupe-borda"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleModule(mod.id)}
                    aria-expanded={isOpen}
                    aria-controls={`panel-${mod.id}`}
                    className="flex w-full items-center justify-between gap-4 px-4 py-4 sm:px-8 sm:py-6 text-left"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-5">
                      <span className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.2em] text-taupe shrink-0">
                        {mod.label}
                      </span>
                      <span className="font-editorial text-lg sm:text-2xl text-cacau">
                        {mod.title}
                      </span>
                    </div>

                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-taupe transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen ? (
                    <div
                      id={`panel-${mod.id}`}
                      className="px-4 pb-5 sm:px-8 sm:pb-7 pt-0.5"
                    >
                      <p className="text-sm sm:text-base leading-relaxed text-taupe-escuro max-w-3xl">
                        {mod.description}
                      </p>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. Seção de Conversão do Curso */}
      <div className="bg-offwhite py-14 sm:py-24 border-b border-taupe-borda/55">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center space-y-5 sm:space-y-6">
          <Reveal>
            <p className="editorial-eyebrow text-taupe">
              INSCRIÇÕES &amp; INFORMAÇÕES
            </p>
            <h3 className="display-section mt-3 text-cacau">
              {COURSE_CONTENT.conversionBanner.title}
            </h3>
            <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-lg leading-relaxed text-taupe-escuro">
              {COURSE_CONTENT.conversionBanner.text}
            </p>
            <div className="pt-5 sm:pt-8">
              <a
                href={buildCourseEnrollmentUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackConversion("course_inquiry", {
                    origin: "course_conversion_banner",
                  })
                }
                className="inline-flex w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-taupe px-8 sm:px-10 py-3.5 sm:py-4 text-[11px] sm:text-xs font-medium uppercase tracking-[0.2em] text-branco transition-all duration-300 hover:-translate-y-0.5 hover:bg-taupe-escuro"
              >
                <span>{COURSE_CONTENT.conversionBanner.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>

      {/* 4. Ritmo de Aprendizado & Formato Online (3 Pilares) */}
      <div className="bg-nude/85 py-12 sm:py-24 lg:py-28 border-b border-taupe-borda/55">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
          <Reveal className="mx-auto max-w-3xl text-center">
            <h3 className="display-section text-cacau">
              Aprenda no <span className="italic text-taupe">seu ritmo.</span>
              <br />
              Evolua a cada detalhe.
            </h3>
            <div className="mx-auto mt-4 sm:mt-5 max-w-xl space-y-2.5 text-sm sm:text-base leading-relaxed text-taupe-escuro">
              {COURSE_CONTENT.methodology.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <div className="mt-8 sm:mt-14 grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3">
            {COURSE_CONTENT.methodology.cards.map((card, idx) => {
              const Icon =
                card.icon === "video"
                  ? Video
                  : card.icon === "laptop"
                    ? Laptop
                    : RefreshCw;
              return (
                <Reveal key={card.number} delay={idx * 0.06} className="h-full">
                  <div className="flex h-full flex-col justify-between rounded-2xl sm:rounded-3xl border border-taupe-borda/60 bg-offwhite p-5 sm:p-8 shadow-[0_18px_45px_-30px_rgba(62,47,38,0.14)] transition-all duration-300 hover:-translate-y-0.5 hover:border-taupe">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <span className="inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-2xl border border-taupe-borda/55 bg-nude/55 text-taupe">
                          <Icon className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
                        </span>
                        <span className="font-editorial italic text-lg sm:text-xl text-taupe-suave">
                          {card.number}
                        </span>
                      </div>

                      <h4 className="mt-4 sm:mt-6 font-editorial text-lg sm:text-xl tracking-[0.04em] text-cacau">
                        {card.title}
                      </h4>
                      <p className="mt-2 sm:mt-3 text-sm leading-relaxed text-taupe-escuro">
                        {card.description}
                      </p>
                    </div>

                    <div className="mt-6 sm:mt-8 border-t border-taupe-borda/45 pt-3.5 sm:pt-4">
                      <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-taupe">
                        {card.footer}
                      </span>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.18} className="mt-8 sm:mt-12 text-center">
            <a
              href={buildCourseEnrollmentUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackConversion("course_inquiry", {
                  origin: "course_methodology",
                })
              }
              className="inline-flex w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-taupe px-7 sm:px-10 py-3.5 sm:py-4 text-[11px] sm:text-xs font-medium uppercase tracking-[0.2em] text-branco shadow-[0_14px_34px_-16px_rgba(62,47,38,0.4)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-taupe-escuro"
            >
              <span>{COURSE_CONTENT.methodology.ctaLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
