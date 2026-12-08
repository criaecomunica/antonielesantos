"use client";

import { ABOUT_CONTENT } from "@/data/site-config";
import { Reveal } from "./MotionPrimitives";

export function AboutSection() {
  return (
    <section
      id="sobre"
      className="bg-nude/55 py-20 sm:py-28 lg:py-32 border-b border-taupe-borda/45"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Vídeo de Apresentação + Retrato da Profissional */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
                <div className="sm:col-span-7 w-full max-w-[340px] sm:max-w-none mx-auto rounded-[2rem] border border-taupe-borda/60 bg-offwhite p-2.5 sm:p-3 shadow-[0_20px_50px_-30px_rgba(62,47,38,0.16)]">
                  <div className="aspect-[9/16] w-full overflow-hidden rounded-[1.5rem] bg-linho">
                    <video
                      src={`${ABOUT_CONTENT.video}#t=0.1`}
                      controls
                      playsInline
                      preload="metadata"
                      aria-label={`${ABOUT_CONTENT.videoLabel} — Antoniele Santos`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="mt-2.5 flex items-center justify-between border-t border-taupe-borda/45 pt-2.5 px-1.5">
                    <span className="text-[10px] uppercase tracking-[0.18em] text-taupe-escuro">
                      {ABOUT_CONTENT.videoLabel}
                    </span>
                    <span className="font-editorial italic text-xs text-taupe">
                      Studio
                    </span>
                  </div>
                </div>

                <div className="sm:col-span-5 w-full max-w-[280px] sm:max-w-none mx-auto rounded-[2rem] border border-taupe-borda/60 bg-offwhite p-2.5 sm:p-3 shadow-[0_20px_50px_-30px_rgba(62,47,38,0.16)]">
                  <div className="aspect-[3/4] w-full overflow-hidden rounded-[1.4rem] bg-linho">
                    <img
                      src={ABOUT_CONTENT.image}
                      alt={ABOUT_CONTENT.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="mt-2.5 flex flex-col gap-0.5 border-t border-taupe-borda/45 pt-2.5 px-1.5">
                    <span className="text-[10px] uppercase tracking-[0.16em] text-taupe-escuro">
                      Especialista em Unhas
                    </span>
                    <span className="font-editorial italic text-xs text-taupe">
                      Antoniele Santos
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Biografia, Especializações e Diferenciais */}
          <div className="lg:col-span-7 space-y-8">
            <Reveal delay={0.05}>
              <p className="editorial-eyebrow text-taupe">
                {ABOUT_CONTENT.eyebrow}
              </p>
              <h2 className="display-section mt-3 text-cacau">
                Muito além da beleza, uma{" "}
                <span className="italic text-taupe">paixão</span> por
                transformar.
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="space-y-4 text-base sm:text-lg leading-relaxed text-taupe-escuro">
                {ABOUT_CONTENT.bioParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            {/* Diferenciais profissionais */}
            <Reveal delay={0.15}>
              <div className="space-y-4">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-taupe">
                  Diferenciais Profissionais
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  {ABOUT_CONTENT.differentials.map((item, idx) => (
                    <div
                      key={item.title}
                      className="rounded-3xl border border-taupe-borda/55 bg-offwhite p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-taupe"
                    >
                      <span className="font-editorial italic text-xl text-taupe">
                        0{idx + 1}
                      </span>
                      <h3 className="mt-2 font-editorial text-xl text-cacau">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-taupe-escuro">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
