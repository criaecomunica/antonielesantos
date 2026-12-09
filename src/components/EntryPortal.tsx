"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const PORTAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const SESSION_KEY = "antoniele_santos_portal_seen";

interface EntryOption {
  number: string;
  title: string;
  description: string;
  target: "#studio" | "#curso" | "#inicio";
}

const ENTRY_OPTIONS: EntryOption[] = [
  {
    number: "01",
    title: "QUERO CONHECER O STUDIO",
    description:
      "Atendimentos especializados em unhas e procedimentos complementares em sobrancelhas, cílios e depilação.",
    target: "#studio",
  },
  {
    number: "02",
    title: "QUERO CONHECER O CURSO",
    description:
      "Formação profissional estruturada em técnicas de Nail Design.",
    target: "#curso",
  },
  {
    number: "03",
    title: "ACESSAR O SITE",
    description:
      "Navegue pela apresentação completa da marca, história e contato.",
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

  const handleEnter = (target: EntryOption["target"]) => {
    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignora caso sessionStorage esteja indisponível
    }

    setIsVisible(false);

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
              : { opacity: 0, y: -14, transition: { duration: 0.55, ease: PORTAL_EASE } }
          }
          className="fixed inset-0 z-50 flex min-h-dvh w-full flex-col justify-between overflow-y-auto bg-gradient-to-b from-offwhite via-nude/90 to-nude px-4 py-5 sm:px-10 sm:py-12"
        >
          {/* Presença fotográfica sutil e discreta ao fundo no desktop mantendo espaço negativo */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 hidden lg:block overflow-hidden"
          >
            <img
              src="/images/antoniele-sobre.jpg"
              alt=""
              className="ml-auto h-full w-[42%] object-cover object-top opacity-[0.14] mix-blend-multiply"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-offwhite via-nude/95 via-58% to-transparent" />
          </div>

          {/* Linha editorial superior discreta */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, ease: PORTAL_EASE }}
            className="relative z-10 mx-auto flex w-full max-w-4xl items-center justify-between border-b border-taupe-borda/45 pb-4 text-[10px] font-medium uppercase tracking-[0.24em] text-taupe"
          >
            <span>Beauty Studio &amp; Academy</span>
            <span>Bem-vinda</span>
          </motion.div>

          {/* Conteúdo Central Editorial */}
          <div className="relative z-10 mx-auto my-auto flex w-full max-w-3xl flex-col items-center py-4 sm:py-10 text-center">
            {/* 1. Logo oficial com animação suave de entrada */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.05, ease: PORTAL_EASE }}
              className="mb-4 sm:mb-8"
            >
              <img
                src="/brand/logo-empilhada-taupe.png"
                alt="Antoniele Santos Beauty Studio"
                className="mx-auto h-20 w-auto sm:h-36 object-contain"
              />
            </motion.div>

            {/* 2. Título, pilares e frase de apoio surgindo gradualmente */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.22, ease: PORTAL_EASE }}
              className="space-y-2 sm:space-y-4 max-w-xl"
            >
              <h1 className="font-editorial text-xl sm:text-3xl tracking-[0.14em] text-cacau">
                ANTONIELE SANTOS
              </h1>

              <p className="text-[10px] sm:text-xs font-medium uppercase tracking-[0.18em] sm:tracking-[0.28em] text-taupe">
                BELEZA &bull; TÉCNICA &bull; CONHECIMENTO
              </p>

              <div className="mx-auto h-px w-12 sm:w-14 bg-taupe-borda/80 my-2 sm:my-3" />

              <p className="text-xs sm:text-base leading-relaxed text-taupe-escuro px-2 sm:px-0">
                &ldquo;Um espaço para cuidar da sua beleza e transformar seu
                conhecimento em novas possibilidades.&rdquo;
              </p>
            </motion.div>

            {/* 3. Três opções minimalistas em sequência */}
            <nav
              aria-label="Escolha como deseja começar"
              className="mt-5 sm:mt-11 w-full max-w-2xl divide-y divide-taupe-borda/55 border-y border-taupe-borda/55 text-left"
            >
              {ENTRY_OPTIONS.map((option, idx) => (
                <motion.button
                  key={option.number}
                  type="button"
                  onClick={() => handleEnter(option.target)}
                  initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.4 + idx * 0.12,
                    ease: PORTAL_EASE,
                  }}
                  className="group flex w-full items-center justify-between gap-3 sm:gap-4 px-2 py-3 sm:px-5 sm:py-5 transition-all duration-300 hover:bg-offwhite/70 focus-visible:bg-offwhite/80"
                >
                  <div className="flex items-start sm:items-baseline gap-3.5 sm:gap-5">
                    <span className="font-editorial text-base sm:text-lg text-taupe transition-colors duration-300 group-hover:text-taupe-escuro shrink-0">
                      {option.number}.
                    </span>
                    <div>
                      <span className="block text-xs sm:text-sm font-medium uppercase tracking-[0.18em] text-cacau transition-colors duration-300 group-hover:text-taupe-escuro">
                        {option.title}
                      </span>
                      <span className="mt-1 block text-xs sm:text-sm text-taupe-escuro/85 leading-relaxed">
                        {option.description}
                      </span>
                    </div>
                  </div>

                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-taupe-borda/60 bg-offwhite/60 text-taupe transition-all duration-300 group-hover:border-taupe group-hover:bg-taupe group-hover:text-branco">
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </span>
                </motion.button>
              ))}
            </nav>
          </div>

          {/* Rodapé minimalista da abertura */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.75, ease: PORTAL_EASE }}
            className="relative z-10 mx-auto flex w-full max-w-4xl items-center justify-between border-t border-taupe-borda/45 pt-4 text-[10px] uppercase tracking-[0.2em] text-taupe-escuro/75"
          >
            <span>Studio &amp; Formação Profissional</span>
            <span>Antoniele Santos</span>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
