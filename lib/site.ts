/**
 * Constantes globales del sitio (SEO, metadatos, JSON-LD).
 * Nunca incluir número de teléfono aquí.
 */
export const siteConfig = {
  name: "Efrén Landell Arellano",
  shortName: "Efrén Landell",
  title: "Engineer | Embedded Systems, Test & Python",
  tagline: "Embedded · System Test · Python",
  // English is the default language, so `description` is the English one.
  description:
    "Mechatronics engineer finishing a Master's in Computer Systems at ITESO. RTOS-based embedded projects on NXP boards, PLC sequence testing, and Python for data and automation.",
  descriptionEs:
    "Ingeniero mecatrónico terminando la Maestría en Sistemas Computacionales en el ITESO. Proyectos embebidos con RTOS en tarjetas NXP, pruebas de secuencias de PLC y Python para datos y automatización.",
  // TODO: reemplazar con el dominio real (o definir NEXT_PUBLIC_SITE_URL en Vercel).
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://efren-landell.vercel.app").replace(/\/+$/, ""),
  locale: "en_US",
  alternateLocale: "es_MX",
  email: "efrenlandella@outlook.es",
  location: "Zapopan, Jalisco, México",
  sameAs: [
    "https://github.com/landellarellano-png",
  ],
  colors: {
    accent: "#2563EB",
    graphite: "#1F2937",
    light: "#FFFFFF",
    dark: "#0B1220",
  },
} as const;

export type SiteConfig = typeof siteConfig;
