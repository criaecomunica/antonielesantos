"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  STUDIO_CONTENT,
  buildWhatsAppUrl,
  type ServiceItem,
} from "@/data/site-config";
import { trackConversion } from "@/lib/analytics";
import { Reveal } from "./MotionPrimitives";

interface CarouselSlide {
  id: string;
  serviceIndex: number;
  service: ServiceItem;
  src: string;
  alt: string;
}

const SLIDE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function StudioSection() {
  const prefersReduced = useReducedMotion();
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const slides = useMemo<CarouselSlide[]>(() => {
    return STUDIO_CONTENT.services.flatMap((service, serviceIndex) => {
      const imgs =
        service.images && service.images.length > 0
          ? service.images
          : [{ src: service.image, alt: service.imageAlt }];
      return imgs.map((img, photoIndex) => ({
        id: `${service.id}-${photoIndex}`,
        serviceIndex,
        service,
        src: img.src,
        alt: img.alt,
      }));
    });
  }, []);

  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const currentSlide = slides[activeSlideIndex] ?? slides[0];
  const activeServiceIndex = currentSlide.serviceIndex;
  const activeService = currentSlide.service;

  const goToSlide = useCallback(
    (nextIndex: number) => {
      const normalized =
        ((nextIndex % slides.length) + slides.length) % slides.length;
      setDirection(nextIndex >= activeSlideIndex ? 1 : -1);
      setActiveSlideIndex(normalized);
    },
    [activeSlideIndex, slides.length]
  );

  const handleSelectService = useCallback(
    (serviceIndex: number) => {
      const targetSlideIndex = slides.findIndex(
        (s) => s.serviceIndex === serviceIndex
      );
      if (targetSlideIndex === -1) return;
      setDirection(targetSlideIndex >= activeSlideIndex ? 1 : -1);
      setActiveSlideIndex(targetSlideIndex);
    },
    [activeSlideIndex, slides]
  );

  const handleNext = useCallback(() => {
    setDirection(1);
    setActiveSlideIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setActiveSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    touchStartY.current = e.touches[0]?.clientY ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const endY = e.changedTouches[0]?.clientY ?? touchStartY.current;
    const deltaX = endX - touchStartX.current;
    const deltaY = endY - touchStartY.current;

    touchStartX.current = null;
    touchStartY.current = null;

    if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  return (
    <section
      id="studio"
      className="bg-offwhite py-14 sm:py-24 lg:py-32 border-b border-taupe-borda/45"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-7 sm:gap-10 lg:grid-cols-12 lg:gap-12 lg:items-center">
          {/* COLUNA ESQUERDA — Título + Seletor (chips no mobile, lista no desktop) */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-8">
            <Reveal>
              <p className="editorial-eyebrow text-taupe">
                {STUDIO_CONTENT.eyebrow}
              </p>
              <h2 className="display-section mt-3 text-cacau">
                Beleza nos <span className="italic text-taupe">detalhes</span>.
                <br />
                Confiança em cada escolha.
              </h2>
              <p className="mt-3 sm:mt-4 text-sm sm:text-base leading-relaxed text-taupe-escuro">
                {STUDIO_CONTENT.subtitle}
              </p>
            </Reveal>

            {/* Seletor horizontal compacto no mobile — mantém a foto visível logo abaixo */}
            <div
              role="listbox"
              aria-label="Serviços do Studio Antoniele Santos"
              className="lg:hidden -mx-5 px-5 flex items-center gap-2 overflow-x-auto no-scrollbar snap-x pb-1"
            >
              {STUDIO_CONTENT.services.map((service, idx) => {
                const isSelected = idx === activeServiceIndex;
                return (
                  <button
                    key={service.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => handleSelectService(idx)}
                    className={`snap-start inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs transition-all duration-200 ${
                      isSelected
                        ? "bg-taupe text-branco font-medium shadow-xs"
                        : "border border-taupe-borda/70 bg-nude/55 text-cacau/85 hover:bg-nude"
                    }`}
                  >
                    <span
                      className={`font-editorial italic text-sm ${
                        isSelected ? "text-nude" : "text-taupe"
                      }`}
                    >
                      {service.number}
                    </span>
                    <span className="whitespace-nowrap">{service.title}</span>
                  </button>
                );
              })}
            </div>

            <Reveal delay={0.08} className="hidden lg:block">
              <div
                role="listbox"
                aria-label="Serviços do Studio Antoniele Santos"
                className="space-y-1.5"
              >
                {STUDIO_CONTENT.services.map((service, idx) => {
                  const isSelected = idx === activeServiceIndex;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => handleSelectService(idx)}
                      className={`group relative flex w-full items-center justify-between gap-4 rounded-2xl py-3.5 sm:py-4 px-4 sm:px-5 text-left transition-all duration-300 ${
                        isSelected
                          ? "bg-nude/85 border border-taupe-borda/70"
                          : "border border-transparent hover:bg-nude/45"
                      }`}
                    >
                      <div className="flex items-baseline gap-3.5">
                        <span
                          className={`font-editorial italic text-base transition-colors duration-300 ${
                            isSelected
                              ? "text-taupe"
                              : "text-taupe-suave group-hover:text-taupe"
                          }`}
                        >
                          {service.number}
                        </span>
                        <span
                          className={`text-sm sm:text-base transition-all duration-300 ${
                            isSelected
                              ? "font-medium text-cacau translate-x-0.5"
                              : "font-normal text-cacau/80 group-hover:text-cacau group-hover:translate-x-0.5"
                          }`}
                        >
                          {service.title}
                        </span>
                      </div>

                      <ArrowRight
                        className={`h-4 w-4 shrink-0 transition-all duration-300 ${
                          isSelected
                            ? "text-taupe translate-x-0.5"
                            : "text-taupe-suave opacity-65 group-hover:text-taupe group-hover:opacity-100 group-hover:translate-x-1"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </Reveal>
          </div>

          {/* COLUNA DIREITA — Carrossel Compacto de Fotografias */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <Reveal delay={0.12} className="w-full max-w-[480px]">
              <div className="rounded-[1.75rem] sm:rounded-[2rem] border border-taupe-borda/60 bg-nude/45 p-3 sm:p-4 shadow-[0_20px_50px_-30px_rgba(62,47,38,0.16)]">
                {/* Área de fotografia compacta com proporção equilibrada e swipe no mobile */}
                <div
                  onTouchStart={handleTouchStart}
                  onTouchEnd={handleTouchEnd}
                  className="relative h-[260px] sm:h-[330px] lg:h-[360px] w-full overflow-hidden rounded-[1.35rem] sm:rounded-[1.5rem] bg-nude select-none touch-pan-y"
                >
                  <AnimatePresence initial={false} mode="wait">
                    <motion.div
                      key={currentSlide.id}
                      initial={
                        prefersReduced
                          ? { opacity: 1 }
                          : { opacity: 0, x: direction * 18 }
                      }
                      animate={{ opacity: 1, x: 0 }}
                      exit={
                        prefersReduced
                          ? { opacity: 1 }
                          : { opacity: 0, x: direction * -18 }
                      }
                      transition={{ duration: 0.4, ease: SLIDE_EASE }}
                      className="h-full w-full"
                    >
                      <img
                        src={currentSlide.src}
                        alt={currentSlide.alt}
                        className="h-full w-full object-cover"
                        draggable={false}
                      />
                    </motion.div>
                  </AnimatePresence>

                  {/* Setas de navegação */}
                  <div className="pointer-events-none absolute inset-x-3 sm:inset-x-4 top-1/2 -translate-y-1/2 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Procedimento anterior"
                      className="pointer-events-auto inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-offwhite/90 text-cacau border border-taupe-borda/70 backdrop-blur-xs transition-all duration-200 hover:scale-105 hover:bg-taupe hover:text-branco hover:border-taupe"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Próximo procedimento"
                      className="pointer-events-auto inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-offwhite/90 text-cacau border border-taupe-borda/70 backdrop-blur-xs transition-all duration-200 hover:scale-105 hover:bg-taupe hover:text-branco hover:border-taupe"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </div>

                  {/* Contador discreto no canto superior */}
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-offwhite/90 px-3.5 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-taupe-escuro border border-taupe-borda/60">
                    {String(activeSlideIndex + 1).padStart(2, "0")} /{" "}
                    {String(slides.length).padStart(2, "0")}
                  </span>
                </div>

                {/* Rodapé do carrossel: descrição do procedimento selecionado, indicadores e CTA */}
                <div className="mt-4 sm:mt-5 space-y-5 px-2">
                  {/* Indicadores de posição */}
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div
                      role="tablist"
                      aria-label="Indicadores de posição do carrossel"
                      className="flex items-center gap-2"
                    >
                      {slides.map((slide, idx) => {
                        const isActive = idx === activeSlideIndex;
                        return (
                          <button
                            key={slide.id}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            aria-label={`Ver ${slide.service.title}`}
                            onClick={() => goToSlide(idx)}
                            className={`h-1.5 rounded-full transition-all duration-300 ${
                              isActive
                                ? "w-7 bg-taupe"
                                : "w-2 bg-taupe-borda hover:bg-taupe-suave"
                            }`}
                          />
                        );
                      })}
                    </div>

                    <span className="text-[11px] uppercase tracking-[0.18em] text-taupe">
                      Deslize ou selecione na lista
                    </span>
                  </div>

                  {/* Detalhe do procedimento ativo + botão AGENDAR HORÁRIO */}
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-4 border-t border-taupe-borda/55">
                    <div className="space-y-1 max-w-md">
                      <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-taupe">
                        PROCEDIMENTO {activeService.number}
                      </p>
                      <h3 className="font-editorial text-xl sm:text-2xl text-cacau">
                        {activeService.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-taupe-escuro">
                        {activeService.description}
                      </p>
                    </div>

                    <a
                      href={buildWhatsAppUrl(activeService.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackConversion("schedule_studio", {
                          service: activeService.title,
                        })
                      }
                      className="inline-flex w-full sm:w-auto shrink-0 items-center justify-center gap-2.5 rounded-full bg-taupe px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] text-branco transition-all duration-300 hover:-translate-y-0.5 hover:bg-taupe-escuro"
                    >
                      <span>{STUDIO_CONTENT.ctaLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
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
