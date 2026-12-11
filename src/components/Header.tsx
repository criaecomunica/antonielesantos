"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import {
  buildCourseEnrollmentUrl,
  buildWhatsAppUrl,
  SITE_CONFIG,
} from "@/data/site-config";
import { trackConversion } from "@/lib/analytics";

const NAV_ITEMS = [
  { label: "INÍCIO", href: "#inicio" },
  { label: "SOBRE", href: "#sobre" },
  { label: "STUDIO", href: "#studio" },
  { label: "CURSO", href: "#curso" },
  { label: "CONTATO", href: "#contato" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "bg-offwhite/92 backdrop-blur-md border-b border-taupe-borda/60"
          : "bg-offwhite/80 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 sm:h-20 max-w-7xl items-center justify-between px-4 sm:px-8 lg:px-12">
        <a
          href="#inicio"
          aria-label={`${SITE_CONFIG.brand.name} — Início`}
          className="flex items-center gap-2.5 sm:gap-3 shrink-0 group"
        >
          <img
            src="/brand/simbolo-taupe.png"
            alt=""
            className="h-7 w-auto sm:h-9 object-contain transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <span className="font-editorial text-base sm:text-[1.35rem] tracking-[0.03em] text-cacau leading-none whitespace-nowrap">
            {SITE_CONFIG.brand.name}
          </span>
        </a>

        {/* Navegação Desktop */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-8"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[11px] font-medium uppercase tracking-[0.2em] text-cacau/80 transition-colors duration-200 hover:text-taupe"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackConversion("schedule_studio", { origin: "header" })
            }
            className="inline-flex items-center justify-center rounded-full border border-taupe bg-taupe px-6 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-branco transition-all duration-300 hover:-translate-y-0.5 hover:bg-taupe-escuro hover:border-taupe-escuro"
          >
            AGENDAR HORÁRIO
          </a>
        </div>

        {/* Botão Hambúrguer Mobile */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="menu-mobile"
          aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
          className="inline-flex lg:hidden items-center justify-center rounded-full p-2.5 text-cacau border border-taupe-borda/70 bg-nude/60 transition-colors hover:bg-nude"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Menu Mobile Drawer */}
      {mobileOpen ? (
        <div
          id="menu-mobile"
          className="fixed inset-x-0 top-16 sm:top-20 bottom-0 z-50 flex flex-col justify-between bg-offwhite px-5 py-6 pb-10 sm:px-6 sm:py-8 border-t border-taupe-borda/50 lg:hidden overflow-y-auto"
        >
          <nav aria-label="Menu mobile" className="flex flex-col divide-y divide-taupe-borda/40">
            {NAV_ITEMS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between py-5 text-sm font-medium uppercase tracking-[0.22em] text-cacau transition-colors hover:text-taupe"
              >
                <span>{item.label}</span>
                <span className="font-editorial italic text-base text-taupe">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="pt-8 space-y-4">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackConversion("schedule_studio", { origin: "mobile_menu" });
                setMobileOpen(false);
              }}
              className="flex w-full items-center justify-center rounded-full bg-taupe px-6 py-4 text-xs font-medium uppercase tracking-[0.2em] text-branco transition-colors hover:bg-taupe-escuro"
            >
              AGENDAR HORÁRIO
            </a>
            <a
              href={buildCourseEnrollmentUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackConversion("course_inquiry", { origin: "mobile_menu" });
                setMobileOpen(false);
              }}
              className="flex w-full items-center justify-center rounded-full border border-taupe-borda px-6 py-4 text-xs font-medium uppercase tracking-[0.2em] text-cacau transition-colors hover:border-taupe hover:text-taupe"
            >
              CONHEÇA O CURSO
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
