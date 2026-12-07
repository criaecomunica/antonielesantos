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
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Retrato da Profissional */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="rounded-[2rem] border border-taupe-borda/60 bg-offwhite p-3 sm:p-4 shadow-[0_20px_50px_-30px_rgba(62,47,38,0.16)]">
                <div className="aspect-[3/4] w-full overflow-hidden rounded-[1.5rem] bg-linho">
                  <img
                    src={ABOUT_CONTENT.image}
                    alt={ABOUT_CONTENT.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="mt-3.5 flex items-center justify-between border-t border-taupe-borda/45 pt-3 px-2">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-taupe-escuro">
                    {ABOUT_CONTENT.experienceLabel}
                  </span>
                  <span className="font-editorial italic text-sm text-taupe">
                    Antoniele Santos
                  </span>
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

            {/* Tempo de experiência + Especializações */}
            <Reveal delay={0.15}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-y border-taupe-borda/55 py-6">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-taupe">
                    {ABOUT_CONTENT.experienceLabel}
                  </p>
                  <p className="mt-2 text-sm sm:text-base text-cacau">
                    {ABOUT_CONTENT.experienceValue}
                  </p>
                </div>

                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-taupe">
                    Especializações
                  </p>
                  <ul className="mt-2 space-y-1.5 text-sm sm:text-base text-cacau">
                    {ABOUT_CONTENT.specializations.map((spec) => (
                      <li key={spec} className="flex items-center gap-2.5">
                        <span className="h-1 w-1 rounded-full bg-taupe shrink-0" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>

            {/* Diferenciais profissionais */}
            <Reveal delay={0.2}>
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
