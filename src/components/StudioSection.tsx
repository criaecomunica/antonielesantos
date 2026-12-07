"use client";

import { ArrowUpRight } from "lucide-react";
import { STUDIO_CONTENT, buildWhatsAppUrl } from "@/data/site-config";
import { trackConversion } from "@/lib/analytics";
import { Reveal } from "./MotionPrimitives";

export function StudioSection() {
  return (
    <section
      id="studio"
      className="bg-offwhite py-20 sm:py-28 lg:py-32 border-b border-taupe-borda/45"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Cabeçalho da Seção Studio */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end pb-12 sm:pb-16 border-b border-taupe-borda/55">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="editorial-eyebrow text-taupe">
                {STUDIO_CONTENT.eyebrow}
              </p>
              <h2 className="display-section mt-3 text-cacau">
                Sua beleza merece{" "}
                <span className="italic text-taupe">atenção</span> aos detalhes.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={0.08}>
              <p className="text-base sm:text-lg leading-relaxed text-taupe-escuro">
                {STUDIO_CONTENT.subtitle}
              </p>
              <p className="mt-2 text-xs uppercase tracking-[0.16em] text-taupe">
                Sobrancelhas · Cílios · Depilação Facial
              </p>
            </Reveal>
          </div>
        </div>

        {/* Grade dos 8 Serviços */}
        <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {STUDIO_CONTENT.services.map((service, index) => (
            <Reveal key={service.id} delay={Math.min(index * 0.04, 0.24)}>
              <article className="group flex h-full flex-col border border-taupe-borda/65 bg-nude/35 transition-all duration-300 hover:border-taupe hover:bg-nude/60">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-nude border-b border-taupe-borda/50">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-3.5 top-3.5 bg-offwhite/92 px-2.5 py-1 text-[10px] font-medium tracking-[0.2em] text-taupe-escuro border border-taupe-borda/60">
                    {service.number}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <h3 className="font-editorial text-2xl leading-snug text-cacau">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-taupe-escuro">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-6">
                    <a
                      href={buildWhatsAppUrl(service.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackConversion("schedule_studio", {
                          service: service.title,
                        })
                      }
                      className="inline-flex w-full items-center justify-between border border-taupe-borda bg-offwhite px-4 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-cacau transition-all duration-300 hover:border-taupe hover:bg-taupe hover:text-branco"
                    >
                      <span>{STUDIO_CONTENT.ctaLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
