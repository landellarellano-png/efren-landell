/**
 * Constantes globales del sitio (SEO, metadatos, JSON-LD).
 * Nunca incluir número de teléfono aquí.
 */
export const siteConfig = {
  name: "Efrén Landell Arellano",
  shortName: "Efrén Landell",
  title: "AI Software Engineer",
  description:
    "AI Software Engineer: backend en Python, cloud en AWS, Machine Learning y datos. Maestría en ITESO. Construyo sistemas de IA escalables listos para producción.",
  descriptionEn:
    "AI Software Engineer: Python backend, AWS cloud, Machine Learning and data. Master's at ITESO. I build scalable, production-ready AI systems.",
  // TODO: reemplazar con el dominio real (o definir NEXT_PUBLIC_SITE_URL en Vercel).
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://efren-landell.vercel.app").replace(/\/+$/, ""),
  locale: "es_MX",
  alternateLocale: "en_US",
  email: "efrenlandella@outlook.es",
  location: "Zapopan, Jalisco, México",
  sameAs: [
    // TODO: reemplazar con tu URL real de LinkedIn.
    "https://www.linkedin.com/in/tu-usuario",
    // TODO: reemplazar con tu URL real de GitHub.
    "https://github.com/tu-usuario",
  ],
  colors: {
    accent: "#2563EB",
    graphite: "#1F2937",
    light: "#FFFFFF",
    dark: "#0B1220",
  },
} as const;

export type SiteConfig = typeof siteConfig;
