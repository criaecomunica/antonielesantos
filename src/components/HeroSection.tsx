"use client";

import { HERO_CONTENT } from "@/data/site-config";
import { Reveal } from "./MotionPrimitives";

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#F9F8F3] pt-10 pb-14 sm:pt-14 sm:pb-20 lg:py-20 xl:py-24 lg:min-h-[540px] flex items-center border-b border-taupe-borda/45"
    >
      {/* Imagem no Desktop em tamanho nativo (sem esticar/ampliar além de 1024x576) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden lg:flex items-end justify-end"
      >
        <img
          src={HERO_CONTENT.image}
          alt=""
          width={1024}
          height={576}
          className="h-full max-h-[576px] w-auto max-w-[1024px] object-contain object-right-bottom"
        />
        {/* Gradiente sutil apenas na borda esquerda da imagem para preservar leitura */}
        <div className="absolute inset-y-0 left-0 w-44 bg-gradient-to-r from-[#F9F8F3] to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="lg:max-w-[52%] xl:max-w-[48%] space-y-7">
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
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a
                href="#studio"
                className="inline-flex items-center justify-center rounded-full bg-taupe px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] text-branco transition-all duration-300 hover:-translate-y-0.5 hover:bg-taupe-escuro"
              >
                {HERO_CONTENT.primaryCta}
              </a>
              <a
                href="#curso"
                className="inline-flex items-center justify-center rounded-full border border-taupe-borda bg-nude/50 px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] text-cacau transition-all duration-300 hover:-translate-y-0.5 hover:border-taupe hover:bg-nude"
              >
                {HERO_CONTENT.secondaryCta}
              </a>
            </div>
          </Reveal>

          {/* Imagem no Mobile / Tablet na proporção original 16:9 */}
          <Reveal delay={0.24} className="lg:hidden">
            <div className="overflow-hidden rounded-[1.75rem] border border-taupe-borda/50 bg-[#F9F8F3]">
              <img
                src={HERO_CONTENT.image}
                alt={HERO_CONTENT.imageAlt}
                width={1024}
                height={576}
                className="aspect-video w-full object-contain object-right-bottom"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
