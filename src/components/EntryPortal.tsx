"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { buildCourseEnrollmentUrl } from "@/data/site-config";
import { trackConversion } from "@/lib/analytics";

const PORTAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const SESSION_KEY = "antoniele_santos_portal_seen";

interface EntryOption {
  title: string;
  target: "#studio" | "#curso" | "#inicio";
  isExternalCourse?: boolean;
}

const ENTRY_OPTIONS: EntryOption[] = [
  {
    title: "QUERO CONHECER O STUDIO",
    target: "#studio",
  },
  {
    title: "QUERO CONHECER O CURSO",
    target: "#curso",
    isExternalCourse: true,
  },
  {
    title: "ACESSAR O SITE",
    target: "#inicio",
  },
];

export function EntryPortal() {
  const prefersReduced = useReducedMotion();
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const hash = window.location.hash;
    const hasSectionHash =
      hash === "#studio" ||
      hash === "#curso" ||
      hash === "#sobre" ||
      hash === "#contato";
    const alreadySeen = window.sessionStorage.getItem(SESSION_KEY) === "1";

    if (hasSectionHash || alreadySeen) {
      setIsVisible(false);
    }
  }, []);

  useEffect(() => {
    if (isVisible) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isVisible]);

  const markPortalSeen = () => {
    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignora caso sessionStorage esteja indisponível
    }
    setIsVisible(false);
  };

  const handleEnter = (target: EntryOption["target"]) => {
    markPortalSeen();

    window.setTimeout(() => {
      if (target === "#inicio") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const el = document.querySelector(target);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 280);
  };

  const buttonClasses =
    "group relative flex w-full items-center justify-center rounded-full bg-taupe px-10 sm:px-12 py-3.5 sm:py-4.5 text-[11px] sm:text-[13px] font-medium uppercase tracking-[0.14em] sm:tracking-[0.18em] text-branco shadow-[0_12px_30px_-14px_rgba(62,47,38,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-taupe-escuro focus-visible:bg-taupe-escuro";

  return (
    <AnimatePresence>
      {isVisible ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Boas-vindas — Antoniele Santos"
          initial={{ opacity: 1 }}
          exit={
            prefersReduced
              ? { opacity: 0 }
              : {
                  opacity: 0,
                  y: -14,
                  transition: { duration: 0.55, ease: PORTAL_EASE },
                }
          }
          className="fixed inset-0 z-50 flex min-h-dvh w-full items-center justify-center overflow-y-auto bg-gradient-to-b from-offwhite via-nude/90 to-nude px-5 py-8 sm:px-10 sm:py-12"
        >
          {/* Presença fotográfica sutil e discreta ao fundo no desktop mantendo espaço negativo */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 hidden lg:block overflow-hidden"
          >
            <img
              src="/images/antoniele-sobre.jpg"
              alt=""
              className="ml-auto h-full w-[42%] object-cover object-top opacity-[0.12] mix-blend-multiply"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-offwhite via-nude/95 via-58% to-transparent" />
          </div>

          {/* Conteúdo Central: Logo + 3 Botões Marrons */}
          <div className="relative z-10 mx-auto flex w-full max-w-md flex-col items-center text-center">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.05, ease: PORTAL_EASE }}
              className="mb-8 sm:mb-12"
            >
              <img
                src="/brand/logo-empilhada-taupe.png"
                alt="Antoniele Santos Beauty Studio"
                className="mx-auto h-24 w-auto sm:h-36 object-contain"
              />
            </motion.div>

            <nav
              aria-label="Escolha como deseja começar"
              className="flex w-full flex-col gap-3.5 sm:gap-4"
            >
              {ENTRY_OPTIONS.map((option, idx) =>
                option.isExternalCourse ? (
                  <motion.a
                    key={option.target}
                    href={buildCourseEnrollmentUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      trackConversion("course_inquiry", {
                        origin: "entry_portal",
                      });
                      markPortalSeen();
                    }}
                    initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.25 + idx * 0.1,
                      ease: PORTAL_EASE,
                    }}
                    className={buttonClasses}
                  >
                    <span>{option.title}</span>
                    <ArrowRight
                      aria-hidden="true"
                      className="absolute right-4 sm:right-5 h-4 w-4 opacity-85 transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </motion.a>
                ) : (
                  <motion.button
                    key={option.target}
                    type="button"
                    onClick={() => handleEnter(option.target)}
                    initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.25 + idx * 0.1,
                      ease: PORTAL_EASE,
                    }}
                    className={buttonClasses}
                  >
                    <span>{option.title}</span>
                    <ArrowRight
                      aria-hidden="true"
                      className="absolute right-4 sm:right-5 h-4 w-4 opacity-85 transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </motion.button>
                )
              )}
            </nav>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
