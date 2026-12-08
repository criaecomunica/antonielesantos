"use client";

import { Clock, Instagram, MapPin, MessageCircle } from "lucide-react";
import {
  CONTACT_CONTENT,
  SITE_CONFIG,
  buildCourseEnrollmentUrl,
  buildWhatsAppUrl,
} from "@/data/site-config";
import { trackConversion } from "@/lib/analytics";
import { Reveal } from "./MotionPrimitives";

export function ContactFooter() {
  const { contact, brand } = SITE_CONFIG;

  return (
    <>
      {/* Seção Final de Contato e Localização */}
      <section
        id="contato"
        className="bg-offwhite py-20 sm:py-28 lg:py-32 border-b border-taupe-borda/45"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
            {/* Informações e 2 CTAs distintos */}
            <div className="lg:col-span-6 space-y-8">
              <Reveal>
                <p className="editorial-eyebrow text-taupe">
                  {CONTACT_CONTENT.eyebrow}
                </p>
                <h2 className="display-section mt-3 text-cacau">
                  {CONTACT_CONTENT.title}
                </h2>
                <p className="mt-4 text-base sm:text-lg leading-relaxed text-taupe-escuro">
                  {CONTACT_CONTENT.subtitle}
                </p>
              </Reveal>

              {/* Dois CTAs distintos */}
              <Reveal delay={0.08}>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackConversion("schedule_studio", {
                        origin: "contact_section",
                      })
                    }
                    className="inline-flex items-center justify-center rounded-full bg-taupe px-7 py-4 text-xs font-medium uppercase tracking-[0.2em] text-branco transition-all duration-300 hover:-translate-y-0.5 hover:bg-taupe-escuro"
                  >
                    {CONTACT_CONTENT.studioCta}
                  </a>
                  <a
                    href={buildCourseEnrollmentUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackConversion("course_inquiry", {
                        origin: "contact_section",
                      })
                    }
                    className="inline-flex items-center justify-center rounded-full border border-taupe-borda bg-nude/50 px-7 py-4 text-xs font-medium uppercase tracking-[0.2em] text-cacau transition-all duration-300 hover:-translate-y-0.5 hover:border-taupe hover:bg-nude"
                  >
                    {CONTACT_CONTENT.courseCta}
                  </a>
                </div>
              </Reveal>

              {/* Canais de Contato */}
              <Reveal delay={0.14}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 border-t border-taupe-borda/55">
                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-nude/75 border border-taupe-borda/50 text-taupe shrink-0">
                      <MessageCircle className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-taupe">
                        WhatsApp
                      </p>
                      <a
                        href={buildWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-block text-sm sm:text-base text-cacau hover:text-taupe transition-colors"
                      >
                        {contact.whatsappDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-nude/75 border border-taupe-borda/50 text-taupe shrink-0">
                      <Instagram className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-taupe">
                        Instagram
                      </p>
                      {contact.instagramUrl ? (
                        <a
                          href={contact.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() =>
                            trackConversion("social_click", {
                              network: "instagram",
                            })
                          }
                          className="mt-1 inline-block text-sm sm:text-base text-cacau hover:text-taupe transition-colors"
                        >
                          {contact.instagramHandle}
                        </a>
                      ) : (
                        <span className="mt-1 block text-sm sm:text-base text-taupe-escuro">
                          {contact.instagramHandle} (link a informar)
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-nude/75 border border-taupe-borda/50 text-taupe shrink-0">
                      <MapPin className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-taupe">
                        Endereço do Studio
                      </p>
                      <p className="mt-1 text-sm text-cacau">
                        {contact.addressLine}
                      </p>
                      <p className="text-sm text-taupe-escuro">
                        {contact.cityLine}
                      </p>
                      {contact.googleMapsLink ? (
                        <a
                          href={contact.googleMapsLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1.5 inline-block text-xs font-medium uppercase tracking-[0.16em] text-taupe underline underline-offset-4 hover:text-taupe-escuro transition-colors"
                        >
                          Abrir no Google Maps
                        </a>
                      ) : null}
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-nude/75 border border-taupe-borda/50 text-taupe shrink-0">
                      <Clock className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-taupe">
                        Horários de Atendimento
                      </p>
                      <p className="mt-1 text-sm text-taupe-escuro">
                        {contact.hours}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Espaço preparado para o Mapa do Google Maps */}
            <div className="lg:col-span-6">
              <Reveal delay={0.12}>
                <div className="rounded-[2rem] border border-taupe-borda/60 bg-nude/45 p-3 sm:p-4 shadow-[0_20px_50px_-30px_rgba(62,47,38,0.16)]">
                  {contact.googleMapsEmbedUrl ? (
                    <iframe
                      src={contact.googleMapsEmbedUrl}
                      title="Localização do Studio Antoniele Santos"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="h-80 sm:h-96 w-full rounded-[1.5rem] border-0"
                    />
                  ) : (
                    <div className="flex h-80 sm:h-96 flex-col items-center justify-center rounded-[1.5rem] bg-nude px-6 text-center border border-taupe-borda/40">
                      <MapPin className="h-7 w-7 text-taupe" />
                      <p className="mt-4 font-editorial text-2xl text-cacau">
                        Mapa do Google Maps
                      </p>
                      <p className="mt-2 max-w-sm text-sm text-taupe-escuro">
                        Espaço preparado para exibir a localização interativa do
                        studio assim que o endereço e o link do mapa forem
                        informados.
                      </p>
                    </div>
                  )}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Institucional */}
      <footer className="bg-taupe text-branco py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-center pb-10 border-b border-branco/25">
            <div className="md:col-span-5 space-y-3">
              <img
                src="/brand/logo-horizontal-branca.png"
                alt="Antoniele Santos Beauty Studio"
                className="h-14 w-auto object-contain"
              />
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.22em] text-branco">
                  ANTONIELE SANTOS
                </p>
                <p className="mt-1 text-sm text-nude">
                  {brand.tagline}.
                </p>
              </div>
            </div>

            <nav
              aria-label="Links do rodapé"
              className="md:col-span-4 flex flex-wrap gap-x-6 gap-y-3"
            >
              <a
                href="#inicio"
                className="text-[11px] uppercase tracking-[0.2em] text-nude hover:text-branco transition-colors"
              >
                Início
              </a>
              <a
                href="#sobre"
                className="text-[11px] uppercase tracking-[0.2em] text-nude hover:text-branco transition-colors"
              >
                Sobre
              </a>
              <a
                href="#studio"
                className="text-[11px] uppercase tracking-[0.2em] text-nude hover:text-branco transition-colors"
              >
                Studio
              </a>
              <a
                href="#curso"
                className="text-[11px] uppercase tracking-[0.2em] text-nude hover:text-branco transition-colors"
              >
                Curso
              </a>
              <a
                href="#contato"
                className="text-[11px] uppercase tracking-[0.2em] text-nude hover:text-branco transition-colors"
              >
                Contato
              </a>
            </nav>

            <div className="md:col-span-3 flex flex-col md:items-end gap-2.5">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-branco hover:text-nude transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
              {contact.instagramUrl ? (
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-branco hover:text-nude transition-colors"
                >
                  <Instagram className="h-4 w-4" />
                  <span>{contact.instagramHandle}</span>
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-nude/85">
                  <Instagram className="h-4 w-4" />
                  <span>{contact.instagramHandle}</span>
                </span>
              )}
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-nude/85">
            <p>
              © 2026 Criado por Cria e Comunica para Antoniele Santos · Studio
              &amp; Formação Profissional.
            </p>
            <p>Identidade visual oficial preservada.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
