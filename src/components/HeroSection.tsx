"use client";

import { HERO_CONTENT, buildCourseEnrollmentUrl } from "@/data/site-config";
import { trackConversion } from "@/lib/analytics";
import { Reveal } from "./MotionPrimitives";

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#F9F8F3] pt-7 pb-10 sm:pt-14 sm:pb-16 lg:py-16 xl:py-20 lg:min-h-[560px] xl:min-h-[600px] flex items-center border-b border-taupe-borda/45"
    >
      {/* Imagem no Desktop alinhada ao container e mais próxima do texto */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-7xl hidden lg:flex items-end justify-end overflow-hidden lg:pr-8 xl:pr-12"
      >
        <div className="relative h-full flex items-end justify-end">
          <img
            src={HERO_CONTENT.image}
            alt=""
            width={1024}
            height={576}
            className="h-[550px] xl:h-[650px] w-auto max-w-none object-contain object-right-bottom"
          />
          {/* Gradiente sutil na borda esquerda e direita para integração perfeita no #F9F8F3 */}
          <div className="absolute inset-y-0 left-0 w-48 bg-gradient-to-r from-[#F9F8F3] via-[#F9F8F3]/60 to-transparent" />
          <div className="absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#F9F8F3] to-transparent" />
        </div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="lg:max-w-[52%] xl:max-w-[48%] space-y-5 sm:space-y-7">
          <Reveal delay={0.04}>
            <p className="editorial-eyebrow text-taupe">
              {HERO_CONTENT.eyebrow}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="display-hero text-cacau">
              Beleza, <span className="italic text-taupe">técnica</span> e
              profissionalismo em cada detalhe.
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-taupe-escuro">
              {HERO_CONTENT.supportingText}
            </p>
          </Reveal>

          <Reveal delay={0.22}>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-1 sm:pt-2">
              <a
                href="#studio"
                className="inline-flex items-center justify-center rounded-full bg-taupe px-7 py-3.5 sm:px-8 sm:py-4 text-[11px] sm:text-xs font-medium uppercase tracking-[0.2em] text-branco transition-all duration-300 hover:-translate-y-0.5 hover:bg-taupe-escuro"
              >
                {HERO_CONTENT.primaryCta}
              </a>
              <a
                href={buildCourseEnrollmentUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackConversion("course_inquiry", { origin: "hero" })
                }
                className="inline-flex items-center justify-center rounded-full border border-taupe-borda bg-nude/50 px-7 py-3.5 sm:px-8 sm:py-4 text-[11px] sm:text-xs font-medium uppercase tracking-[0.2em] text-cacau transition-all duration-300 hover:-translate-y-0.5 hover:border-taupe hover:bg-nude"
              >
                {HERO_CONTENT.secondaryCta}
              </a>
            </div>
          </Reveal>

          {/* Imagem no Mobile / Tablet destacando o enquadramento sem excesso de borda vazia */}
          <Reveal delay={0.24} className="lg:hidden">
            <div className="overflow-hidden rounded-[1.5rem] sm:rounded-[1.75rem] border border-taupe-borda/50 bg-[#F9F8F3]">
              <img
                src={HERO_CONTENT.image}
                alt={HERO_CONTENT.imageAlt}
                width={1024}
                height={576}
                className="h-72 sm:h-96 w-full object-cover object-right-bottom"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
