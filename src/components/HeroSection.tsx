"use client";

import { HERO_CONTENT } from "@/data/site-config";
import { Reveal } from "./MotionPrimitives";

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#F9F8F3] pt-10 pb-14 sm:pt-14 sm:pb-20 lg:py-32 xl:py-36 border-b border-taupe-borda/45"
    >
      {/* Imagem de fundo em tela cheia no Desktop alinhada à direita */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden lg:block"
      >
        <img
          src={HERO_CONTENT.image}
          alt=""
          className="h-full w-full object-cover object-right-bottom"
        />
        {/* Gradiente sutil à esquerda apenas para garantir leitura perfeita */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#F9F8F3] via-[#F9F8F3]/85 via-42% to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="lg:max-w-[54%] xl:max-w-[50%] space-y-7">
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

          {/* Imagem no Mobile / Tablet sem sobrepor o texto */}
          <Reveal delay={0.24} className="lg:hidden">
            <div className="overflow-hidden rounded-[1.75rem] border border-taupe-borda/50 bg-[#F9F8F3]">
              <img
                src={HERO_CONTENT.image}
                alt={HERO_CONTENT.imageAlt}
                className="aspect-[16/10] sm:aspect-[16/9] w-full object-cover object-right-bottom"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
