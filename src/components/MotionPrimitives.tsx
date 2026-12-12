"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 16,
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [state, setState] = useState<"idle" | "hidden" | "visible">("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobileViewport =
      typeof window !== "undefined" && window.innerWidth < 768;

    // Em mobile ou com redução de movimento, nunca oculta conteúdo abaixo da dobra
    if (prefersReduced || isMobileViewport || typeof IntersectionObserver === "undefined") {
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.95) {
      return;
    }

    setState("hidden");

    const show = () => setState("visible");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            show();
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.01, rootMargin: "120px 0px" }
    );

    observer.observe(el);

    const onScrollCheck = () => {
      const currentRect = el.getBoundingClientRect();
      if (currentRect.top <= window.innerHeight * 1.05) {
        show();
        observer.disconnect();
        window.removeEventListener("scroll", onScrollCheck);
      }
    };

    window.addEventListener("scroll", onScrollCheck, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScrollCheck);
    };
  }, []);

  const isHidden = state === "hidden";

  return (
    <div
      ref={ref}
      style={
        state === "idle"
          ? undefined
          : {
              opacity: isHidden ? 0 : 1,
              transform: isHidden ? `translate3d(0, ${y}px, 0)` : "translate3d(0, 0, 0)",
              transition: `opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s, transform 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s`,
            }
      }
      className={className}
    >
      {children}
    </div>
  );
}
