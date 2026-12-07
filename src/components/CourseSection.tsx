"use client";

import { useState } from "react";
import { ArrowUpRight, Check, ChevronDown } from "lucide-react";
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
      <div className="bg-taupe text-branco py-20 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Texto e Proposta de Formação */}
            <div className="lg:col-span-7 space-y-7">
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
                <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-nude/95">
                  {COURSE_CONTENT.subtitle}
                </p>
              </Reveal>

              <Reveal delay={0.16}>
                <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-branco/85">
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
                    className="inline-flex items-center justify-center gap-3 rounded-full bg-nude px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] text-cacau transition-all duration-300 hover:-translate-y-0.5 hover:bg-branco"
                  >
                    <span>{COURSE_CONTENT.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Composição Fotográfica: Antoniele + Materiais/Procedimentos */}
            <div className="lg:col-span-5">
              <Reveal delay={0.14}>
                <div className="grid grid-cols-12 gap-4 items-end">
                  <div className="col-span-7 rounded-[1.75rem] border border-branco/30 bg-branco/10 p-2.5">
                    <div className="aspect-[3/4] w-full overflow-hidden rounded-[1.25rem] bg-nude">
                      <img
                        src={COURSE_CONTENT.heroImage}
                        alt={COURSE_CONTENT.heroImageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  </div>
                  <div className="col-span-5 rounded-[1.75rem] border border-branco/30 bg-branco/10 p-2.5">
                    <div className="aspect-[4/5] w-full overflow-hidden rounded-[1.25rem] bg-nude">
                      <img
                        src={COURSE_CONTENT.materialsImage}
                        alt={COURSE_CONTENT.materialsImageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Conteúdo Programático — Acordeão Interativo dos 6 Módulos */}
      <div className="bg-nude py-20 sm:py-28 border-b border-taupe-borda/55">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-12">
          <Reveal className="text-center max-w-2xl mx-auto">
            <p className="editorial-eyebrow text-taupe">ESTRUTURA DO CURSO</p>
            <h3 className="display-section mt-3 text-cacau">
              {COURSE_CONTENT.modulesSectionTitle}
            </h3>
            <p className="mt-3 text-base text-taupe-escuro">
              Uma jornada organizada passo a passo, da preparação ao acabamento
              final.
            </p>
          </Reveal>

          <div className="mt-12 space-y-3">
            {COURSE_CONTENT.modules.map((mod) => {
              const isOpen = openModuleId === mod.id;
              return (
                <div
                  key={mod.id}
                  className={`rounded-3xl border transition-colors duration-300 ${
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
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 sm:px-8 sm:py-6 text-left"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-5">
                      <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-taupe shrink-0">
                        {mod.label}
                      </span>
                      <span className="font-editorial text-xl sm:text-2xl text-cacau">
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
                      className="px-5 pb-6 sm:px-8 sm:pb-7 pt-1"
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

      {/* 3. Instrutora + Espaço para Depoimentos */}
      <div className="bg-offwhite py-20 sm:py-28 border-b border-taupe-borda/45">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <div className="rounded-[2rem] border border-taupe-borda/60 bg-nude/60 p-3 sm:p-4 shadow-[0_20px_50px_-30px_rgba(62,47,38,0.16)]">
                  <div className="aspect-[3/4] w-full overflow-hidden rounded-[1.5rem] bg-linho">
                    <img
                      src={COURSE_CONTENT.instructor.image}
                      alt={COURSE_CONTENT.instructor.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <Reveal>
                <p className="editorial-eyebrow text-taupe">
                  {COURSE_CONTENT.instructor.eyebrow}
                </p>
                <h3 className="display-section mt-3 text-cacau">
                  Aprenda com quem{" "}
                  <span className="italic text-taupe">vive</span> a profissão.
                </h3>
              </Reveal>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {COURSE_CONTENT.instructor.pillars.map((pillar, idx) => (
                  <Reveal key={pillar.title} delay={idx * 0.05}>
                    <div className="h-full rounded-3xl border border-taupe-borda/55 bg-nude/35 p-5 sm:p-6 transition-colors duration-300 hover:border-taupe">
                      <span className="font-editorial italic text-xl text-taupe">
                        0{idx + 1}
                      </span>
                      <h4 className="mt-2 font-editorial text-xl text-cacau">
                        {pillar.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-taupe-escuro">
                        {pillar.text}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>

              {/* Espaço preparado para depoimentos de alunas */}
              <Reveal delay={0.2}>
                <div className="border-t border-taupe-borda/55 pt-6">
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-taupe">
                    Depoimentos de Alunas
                  </p>
                  {COURSE_CONTENT.instructor.testimonials.length > 0 ? (
                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {COURSE_CONTENT.instructor.testimonials.map((t) => (
                        <blockquote
                          key={t.id}
                          className="rounded-3xl border border-taupe-borda/60 bg-nude/30 p-5"
                        >
                          <p className="text-sm italic text-cacau">
                            &ldquo;{t.quote}&rdquo;
                          </p>
                          <footer className="mt-3 text-xs uppercase tracking-[0.16em] text-taupe">
                            {t.name} · {t.role}
                          </footer>
                        </blockquote>
                      ))}
                    </div>
                  ) : (
                    <div className="mt-3 rounded-2xl border border-dashed border-taupe-borda bg-nude/25 px-5 py-4 text-sm text-taupe-escuro">
                      Espaço reservado para os depoimentos de alunas assim que
                      forem disponibilizados.
                    </div>
                  )}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Seção de Conversão do Curso */}
      <div className="bg-nude/75 py-20 sm:py-24 border-b border-taupe-borda/55">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center space-y-6">
          <Reveal>
            <p className="editorial-eyebrow text-taupe">
              INSCRIÇÕES &amp; INFORMAÇÕES
            </p>
            <h3 className="display-section mt-3 text-cacau">
              {COURSE_CONTENT.conversionBanner.title}
            </h3>
            <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-taupe-escuro">
              {COURSE_CONTENT.conversionBanner.text}
            </p>
            <div className="pt-8">
              <a
                href={buildCourseEnrollmentUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackConversion("course_inquiry", {
                    origin: "course_conversion_banner",
                  })
                }
                className="inline-flex items-center justify-center gap-3 rounded-full bg-taupe px-10 py-4 text-xs font-medium uppercase tracking-[0.2em] text-branco transition-all duration-300 hover:-translate-y-0.5 hover:bg-taupe-escuro"
              >
                <span>{COURSE_CONTENT.conversionBanner.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
