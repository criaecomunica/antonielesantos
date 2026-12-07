import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/data/site-config";
import { AnalyticsScripts } from "@/components/AnalyticsScripts";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F1E8DF",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: SITE_CONFIG.seo.title,
    template: `%s · ${SITE_CONFIG.brand.name}`,
  },
  description: SITE_CONFIG.seo.description,
  keywords: [
    "Antoniele Santos",
    "Studio Antoniele Santos",
    "Design de Sobrancelhas",
    "Brow Lamination",
    "Lash Lifting",
    "Extensão de Cílios",
    "Depilação Facial",
    "Curso de Design de Sobrancelhas",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: `${SITE_CONFIG.brand.name} · ${SITE_CONFIG.brand.tagline}`,
    title: SITE_CONFIG.seo.title,
    description: SITE_CONFIG.seo.description,
    images: [
      {
        url: "/images/antoniele-hero.jpg",
        width: 1100,
        height: 1467,
        alt: "Antoniele Santos — Studio de Beleza & Formação Profissional",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.seo.title,
    description: SITE_CONFIG.seo.description,
    images: ["/images/antoniele-hero.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${cormorant.variable} ${jakarta.variable}`}
    >
      <body className="min-h-screen bg-offwhite text-cacau font-sans antialiased">
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-offwhite focus:px-4 focus:py-2 focus:text-xs focus:uppercase focus:tracking-[0.18em] focus:text-cacau focus:border focus:border-taupe"
        >
          Ir para o conteúdo principal
        </a>
        {children}
        <AnalyticsScripts />
      </body>
    </html>
  );
}
