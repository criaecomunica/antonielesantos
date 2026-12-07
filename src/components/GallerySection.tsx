"use client";

import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { GALLERY_CONTENT, type GalleryItem } from "@/data/site-config";
import { trackConversion } from "@/lib/analytics";
import { Reveal } from "./MotionPrimitives";

const CATEGORIES: Array<"Todos" | GalleryItem["category"]> = [
  "Todos",
  "Antes e Depois",
  "Brow Lamination",
  "Lash Lifting",
  "Extensão de Cílios",
  "Atendimentos",
];

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<
    "Todos" | GalleryItem["category"]
  >("Todos");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visibleItems =
    selectedCategory === "Todos"
      ? GALLERY_CONTENT.items
      : GALLERY_CONTENT.items.filter(
          (item) => item.category === selectedCategory
        );

  const closeModal = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + visibleItems.length) % visibleItems.length
    );
  }, [visibleItems.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % visibleItems.length
    );
  }, [visibleItems.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, closeModal, showPrev, showNext]);

  const currentItem =
    activeIndex !== null ? visibleItems[activeIndex] ?? null : null;

  return (
    <section
      id="resultados"
      className="bg-nude/45 py-20 sm:py-28 lg:py-32 border-b border-taupe-borda/45"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-2xl">
            <p className="editorial-eyebrow text-taupe">
              {GALLERY_CONTENT.eyebrow}
            </p>
            <h2 className="display-section mt-3 text-cacau">
              Resultados que expressam{" "}
              <span className="italic text-taupe">técnica</span> e naturalidade.
            </h2>
            <p className="mt-3 text-base text-taupe-escuro">
              {GALLERY_CONTENT.subtitle}
            </p>
          </Reveal>

          {/* Filtros discretos */}
          <Reveal delay={0.08}>
            <div
              role="tablist"
              aria-label="Filtrar resultados por procedimento"
              className="flex flex-wrap gap-2"
            >
              {CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setSelectedCategory(category);
                      setActiveIndex(null);
                    }}
                    className={`px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.16em] transition-all duration-200 border ${
                      isActive
                        ? "border-taupe bg-taupe text-branco"
                        : "border-taupe-borda/70 bg-offwhite text-taupe-escuro hover:border-taupe hover:text-cacau"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Grid editorial sem excesso de molduras */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item, idx) => (
            <Reveal key={item.id} delay={Math.min(idx * 0.05, 0.25)}>
              <button
                type="button"
                onClick={() => {
                  setActiveIndex(idx);
                  trackConversion("gallery_view", { item: item.title });
                }}
                aria-label={`Ampliar imagem: ${item.title}`}
                className="group block w-full text-left focus-visible:outline-none"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-nude">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-cacau/0 transition-colors duration-300 group-hover:bg-cacau/10" />
                  <span className="absolute right-3.5 bottom-3.5 inline-flex h-9 w-9 items-center justify-center bg-offwhite/90 text-cacau opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </div>

                <div className="mt-3.5 flex items-baseline justify-between gap-4">
                  <div>
                    <h3 className="font-editorial text-xl text-cacau group-hover:text-taupe transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-sm text-taupe-escuro">
                      {item.caption}
                    </p>
                  </div>
                  <span className="shrink-0 text-[10px] uppercase tracking-[0.18em] text-taupe">
                    {item.category}
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {currentItem ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentItem.title}
          onClick={closeModal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-cacau/85 backdrop-blur-sm p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-3xl flex-col bg-offwhite border border-taupe-borda"
          >
            <div className="flex items-center justify-between border-b border-taupe-borda/50 px-5 py-3.5">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-taupe">
                  {currentItem.category}
                </p>
                <p className="font-editorial text-xl text-cacau">
                  {currentItem.title}
                </p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Fechar visualização ampliada"
                className="p-2 text-cacau transition-colors hover:text-taupe"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex-1 overflow-hidden bg-nude flex items-center justify-center">
              <img
                src={currentItem.image}
                alt={currentItem.imageAlt}
                className="max-h-[68vh] w-auto object-contain"
              />

              {visibleItems.length > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Imagem anterior"
                    className="absolute left-3 top-1/2 -translate-y-1/2 bg-offwhite/90 p-2.5 text-cacau border border-taupe-borda/70 transition-colors hover:bg-taupe hover:text-branco"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Próxima imagem"
                    className="absolute right-3 top-1/2 -translate-y-1/2 bg-offwhite/90 p-2.5 text-cacau border border-taupe-borda/70 transition-colors hover:bg-taupe hover:text-branco"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              ) : null}
            </div>

            <div className="border-t border-taupe-borda/50 px-5 py-3.5 flex items-center justify-between text-sm text-taupe-escuro">
              <span>{currentItem.caption}</span>
              <span className="text-xs uppercase tracking-[0.18em] text-taupe">
                {(activeIndex ?? 0) + 1} / {visibleItems.length}
              </span>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
