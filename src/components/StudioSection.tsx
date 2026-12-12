"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  STUDIO_CATEGORIES,
  STUDIO_CONTENT,
  buildWhatsAppUrl,
  type ServiceCategoryId,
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

  const servicesWithIndex = useMemo(
    () =>
      STUDIO_CONTENT.services.map((service, idx) => ({
        service,
        serviceIndex: idx,
      })),
    []
  );

  const [openCategory, setOpenCategory] = useState<ServiceCategoryId | null>(
    null
  );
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

  const handleToggleCategory = useCallback(
    (categoryId: ServiceCategoryId) => {
      setOpenCategory((prev) => {
        const next = prev === categoryId ? null : categoryId;
        if (next) {
          const firstServiceIndex = STUDIO_CONTENT.services.findIndex(
            (s) => s.category === next
          );
          if (firstServiceIndex !== -1) {
            handleSelectService(firstServiceIndex);
          }
        }
        return next;
      });
    },
    [handleSelectService]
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

  const openCategoryServices = openCategory
    ? servicesWithIndex.filter(
        ({ service }) => service.category === openCategory
      )
    : [];

  return (
    <section
      id="studio"
      className="bg-offwhite py-14 sm:py-24 lg:py-32 border-b border-taupe-borda/45"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-7 sm:gap-10 lg:grid-cols-12 lg:gap-12 lg:items-center">
          {/* COLUNA ESQUERDA — Título + 3 Categorias Clicáveis */}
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

            {/* Seletor por categorias no Mobile — revela os procedimentos ao clicar */}
            <div className="lg:hidden space-y-3">
              <div
                role="tablist"
                aria-label="Categorias de serviços"
                className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:items-center"
              >
                {STUDIO_CATEGORIES.map((cat) => {
                  const isOpen = openCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-expanded={isOpen}
                      aria-selected={isOpen}
                      onClick={() => handleToggleCategory(cat.id)}
                      className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full px-2.5 sm:px-5 py-2.5 text-[11px] sm:text-xs uppercase tracking-[0.1em] sm:tracking-[0.16em] transition-all duration-200 ${
                        isOpen
                          ? "bg-taupe text-branco font-medium shadow-xs"
                          : "border border-taupe-borda/70 bg-nude/55 text-cacau hover:bg-nude"
                      }`}
                    >
                      <span>{cat.label}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {openCategoryServices.length > 0 ? (
                <div
                  role="listbox"
                  aria-label="Procedimentos da categoria selecionada"
                  className="-mx-5 px-5 flex items-center gap-2 overflow-x-auto no-scrollbar snap-x pb-1"
                >
                  {openCategoryServices.map(({ service, serviceIndex }) => {
                    const isSelected = serviceIndex === activeServiceIndex;
                    return (
                      <button
                        key={service.id}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => handleSelectService(serviceIndex)}
                        className={`snap-start inline-flex shrink-0 items-center rounded-full px-4 py-2 text-xs transition-all duration-200 ${
                          isSelected
                            ? "bg-taupe-escuro text-branco font-medium"
                            : "border border-taupe-borda/60 bg-offwhite text-cacau/85 hover:bg-nude/50"
                        }`}
                      >
                        <span className="whitespace-nowrap">
                          {service.title}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ) : null}
            </div>

            {/* Acordeão compacto com 3 categorias no Desktop */}
            <Reveal delay={0.08} className="hidden lg:block">
              <div className="space-y-3">
                {STUDIO_CATEGORIES.map((cat) => {
                  const isOpen = openCategory === cat.id;
                  const catServices = servicesWithIndex.filter(
                    ({ service }) => service.category === cat.id
                  );

                  return (
                    <div
                      key={cat.id}
                      className={`overflow-hidden rounded-3xl border transition-colors duration-300 ${
                        isOpen
                          ? "border-taupe/70 bg-nude/45"
                          : "border-taupe-borda/60 bg-offwhite hover:border-taupe-borda"
                      }`}
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`studio-cat-${cat.id}`}
                        onClick={() => handleToggleCategory(cat.id)}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                      >
                        <span className="font-editorial text-xl text-cacau">
                          {cat.label}
                        </span>
                        <ChevronDown
                          className={`h-4.5 w-4.5 shrink-0 text-taupe transition-transform duration-300 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {isOpen ? (
                        <div
                          id={`studio-cat-${cat.id}`}
                          role="listbox"
                          aria-label={`Procedimentos de ${cat.label}`}
                          className="border-t border-taupe-borda/45 bg-offwhite/85 px-2.5 py-2 space-y-1"
                        >
                          {catServices.map(({ service, serviceIndex }) => {
                            const isSelected =
                              serviceIndex === activeServiceIndex;
                            return (
                              <button
                                key={service.id}
                                type="button"
                                role="option"
                                aria-selected={isSelected}
                                onClick={() =>
                                  handleSelectService(serviceIndex)
                                }
                                className={`group flex w-full items-center justify-between gap-4 rounded-2xl py-2.5 px-3.5 text-left transition-all duration-200 ${
                                  isSelected
                                    ? "bg-nude/85 border border-taupe-borda/70"
                                    : "border border-transparent hover:bg-nude/45"
                                }`}
                              >
                                <span
                                  className={`text-sm transition-all duration-200 ${
                                    isSelected
                                      ? "font-medium text-cacau translate-x-0.5"
                                      : "font-normal text-cacau/80 group-hover:text-cacau group-hover:translate-x-0.5"
                                  }`}
                                >
                                  {service.title}
                                </span>

                                <ArrowRight
                                  className={`h-4 w-4 shrink-0 transition-all duration-200 ${
                                    isSelected
                                      ? "text-taupe translate-x-0.5"
                                      : "text-taupe-suave opacity-65 group-hover:text-taupe group-hover:opacity-100 group-hover:translate-x-1"
                                  }`}
                                />
                              </button>
                            );
                          })}
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>

          {/* COLUNA DIREITA — Carrossel Limpo de Fotografias */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <Reveal delay={0.12} className="w-full max-w-[480px]">
              <div className="rounded-[1.75rem] sm:rounded-[2rem] border border-taupe-borda/60 bg-nude/45 p-3 sm:p-4 shadow-[0_20px_50px_-30px_rgba(62,47,38,0.16)]">
                {/* Área de fotografia limpa sem números ou textos sobrepostos */}
                <div
                  onTouchStart={handleTouchStart}
                  onTouchEnd={handleTouchEnd}
                  className="relative h-[250px] sm:h-[360px] lg:h-[400px] w-full overflow-hidden rounded-[1.35rem] sm:rounded-[1.5rem] bg-nude select-none touch-pan-y"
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
                </div>

                {/* Rodapé limpo: indicadores de posição e botão de agendamento */}
                <div className="mt-4 space-y-4 px-1">
                  <div
                    role="tablist"
                    aria-label="Indicadores de posição do carrossel"
                    className="flex flex-wrap items-center justify-center gap-2"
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

                  <a
                    href={buildWhatsAppUrl(activeService.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackConversion("schedule_studio", {
                        service: activeService.title,
                      })
                    }
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-taupe px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] text-branco transition-all duration-300 hover:-translate-y-0.5 hover:bg-taupe-escuro"
                  >
                    <span>{STUDIO_CONTENT.ctaLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
