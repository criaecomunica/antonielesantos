"use client";

import { useEffect, useRef } from "react";
import { ABOUT_CONTENT } from "@/data/site-config";
import { Reveal } from "./MotionPrimitives";

export function AboutSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    void video.play().catch(() => {
      // Alguns navegadores bloqueiam autoplay se houver restrição do sistema.
    });
  }, []);

  return (
    <section
      id="sobre"
      className="bg-nude/55 py-14 sm:py-24 lg:py-32 border-b border-taupe-borda/45"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Vídeo em destaque sem textos ou controles (exibido após a introdução no mobile) */}
          <div className="order-2 lg:order-1 lg:col-span-5">
            <Reveal>
              <div className="w-full max-w-[260px] sm:max-w-[320px] lg:max-w-[340px] mx-auto rounded-[2rem] border border-taupe-borda/60 bg-offwhite p-2 sm:p-3 shadow-[0_20px_50px_-30px_rgba(62,47,38,0.16)]">
                <div className="aspect-[9/16] w-full overflow-hidden rounded-[1.5rem] bg-linho">
                  <video
                    ref={videoRef}
                    src={ABOUT_CONTENT.video}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    aria-label="Vídeo do atendimento no Studio Antoniele Santos"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>

          {/* Biografia e Diferenciais */}
          <div className="order-1 lg:order-2 lg:col-span-7 space-y-6 sm:space-y-8">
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
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-5">
                  {ABOUT_CONTENT.differentials.map((item, idx) => (
                    <div
                      key={item.title}
                      className="rounded-2xl sm:rounded-3xl border border-taupe-borda/55 bg-offwhite p-4 sm:p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-taupe"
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
