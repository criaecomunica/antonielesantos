"use client";

import { HERO_CONTENT } from "@/data/site-config";
import { Reveal } from "./MotionPrimitives";

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-offwhite pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28 border-b border-taupe-borda/45"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Coluna Editorial Esquerda */}
          <div className="lg:col-span-7 space-y-7">
            <Reveal delay={0.04}>
              <p className="editorial-eyebrow text-taupe">
                {HERO_CONTENT.eyebrow}
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="space-y-4">
                <p className="font-editorial text-lg sm:text-xl tracking-[0.14em] uppercase text-taupe-escuro">
                  {HERO_CONTENT.brandTitle}
                </p>
                <h1 className="display-hero text-cacau">
                  Beleza,{" "}
                  <span className="italic text-taupe">técnica</span> e
                  profissionalismo em cada detalhe.
                </h1>
              </div>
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

            {/* Dois pilares de atuação com clareza imediata */}
            <Reveal delay={0.28}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8 mt-4 border-t border-taupe-borda/55">
                <a href="#studio" className="group block">
                  <span className="editorial-eyebrow text-taupe">01 · Studio</span>
                  <p className="mt-1.5 font-editorial text-xl text-cacau group-hover:text-taupe transition-colors">
                    Atendimento Especializado
                  </p>
                  <p className="mt-1 text-sm text-taupe-escuro">
                    Sobrancelhas, cílios e depilação facial com cuidado individualizado.
                  </p>
                </a>

                <a href="#curso" className="group block">
                  <span className="editorial-eyebrow text-taupe">02 · Formação</span>
                  <p className="mt-1.5 font-editorial text-xl text-cacau group-hover:text-taupe transition-colors">
                    Curso Profissional
                  </p>
                  <p className="mt-1 text-sm text-taupe-escuro">
                    Método estruturado para ensinar técnicas de design de sobrancelhas.
                  </p>
                </a>
              </div>
            </Reveal>
          </div>

          {/* Coluna Fotografia Editorial Direita */}
          <div className="lg:col-span-5">
            <Reveal delay={0.14} y={24}>
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="rounded-[2rem] border border-taupe-borda/60 bg-nude/85 p-3 sm:p-4 shadow-[0_20px_50px_-30px_rgba(62,47,38,0.18)]">
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[1.5rem] bg-linho">
                    <img
                      src={HERO_CONTENT.image}
                      alt={HERO_CONTENT.imageAlt}
                      className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.02]"
                    />
                  </div>
                  <div className="flex items-center justify-between pt-3.5 px-2">
                    <span className="text-[11px] uppercase tracking-[0.18em] text-taupe-escuro">
                      Antoniele Santos
                    </span>
                    <span className="font-editorial italic text-sm text-taupe">
                      Beauty Studio &amp; Academy
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
