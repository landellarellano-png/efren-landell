import type { SiteContent } from "./types";

export const es: SiteContent = {
  profile: {
    name: "Efrén Landell Arellano",
    title: "AI Software Engineer",
    tagline: "Backend · Cloud · IA y Datos",
    location: "Zapopan, Jalisco, México",
    availability: "Abierto a oportunidades",
  },
  about: {
    heading: "Sobre mí",
    paragraphs: [
      "Soy ingeniero de software y curso la Maestría en Sistemas Computacionales con especialidad en IA y Sistemas Distribuidos en el ITESO. Construyo sistemas backend y de datos impulsados por IA: APIs en Python y Java (Spring Boot), servicios en AWS, bases de datos relacionales y pipelines de machine learning listos para producción.",
      "Vengo de la ingeniería mecatrónica y la programación de PLCs, lo que me dio pensamiento sistémico y una visión completa del hardware al software. Hoy enfoco esa base en ciencia de datos, ingeniería de datos e IA generativa, con soluciones limpias, mantenibles y guiadas por datos.",
    ],
    focusAreas: [
      "Ciencia de Datos / ML",
      "IA Generativa / LLMs",
      "Ingeniería de Datos",
      "Backend y Cloud (AWS)",
      "Sistemas Distribuidos",
    ],
  },
  experience: [
    {
      role: "Analista de Operaciones Técnicas",
      company: "Tata Consultancy Services",
      period: "2025",
      type: "Contratista",
      highlights: [
        "Atendí incidentes técnicos de nivel 2 y el seguimiento de activos con datos mediante flujos de trabajo en Unix y ServiceNow.",
        "Mantuve el cumplimiento de estándares de seguridad operativa y de los SLA establecidos.",
      ],
      tags: ["Unix/Linux", "ServiceNow", "Soporte L2", "SLA"],
    },
    {
      role: "Ingeniero de Automatización",
      company: "Bto Baja Tensión de Occidente",
      period: "2023",
      highlights: [
        "Programé sistemas de control con PLC para mejorar la eficiencia de procesos.",
        "Apoyé la integración de hardware garantizando la seguridad operativa.",
      ],
      tags: ["PLC", "Automatización", "Integración de hardware"],
    },
    {
      role: "Systems Engineer Trainee",
      company: "Infosys",
      period: "2022",
      highlights: [
        "Me formé en fundamentos full-stack con Java, Spring, SQL y Angular.",
        "Participé en ciclos de desarrollo ágil bajo Scrum.",
      ],
      tags: ["Java", "Spring", "SQL", "Angular", "Agile/Scrum"],
    },
  ],
  projects: [
    {
      title: "Integración de Microservicios en AWS",
      org: "ITESO",
      description:
        "Servicios backend y funciones serverless en AWS para servir predicciones en tiempo real y gestionar almacenamiento de archivos.",
      highlights: [
        "Diseñé y desplegué servicios backend y funciones serverless con AWS EC2, S3 y Lambda.",
        "Creé endpoints RESTful para servir predicciones en tiempo real y gestionar archivos multimedia de forma eficiente.",
      ],
      tags: ["AWS EC2", "S3", "Lambda", "REST APIs", "Microservicios"],
    },
    {
      title: "Procesamiento de Datos y Pipelines de IA/ML",
      org: "ITESO",
      description:
        "Pipelines automatizados en Python que llevan los datos desde la ingesta hasta modelos de clasificación desplegados.",
      highlights: [
        "Automaticé la ingesta, preprocesamiento, análisis exploratorio y feature engineering con Pandas, NumPy y Scikit-learn.",
        "Desplegué modelos de clasificación a través de interfaces backend.",
      ],
      tags: ["Python", "Pandas", "NumPy", "Scikit-learn", "Machine Learning"],
    },
    {
      title: "Formación en Backend y Bases de Datos",
      org: "Infosys",
      description:
        "APIs backend fundamentales construidas en equipo dentro de sprints ágiles.",
      highlights: [
        "Desarrollé APIs backend con Java, SQL y JavaScript.",
        "Trabajé en sprints de Agile/Scrum con entregas iterativas.",
      ],
      tags: ["Java", "SQL", "JavaScript", "Agile/Scrum"],
    },
  ],
  skills: [
    {
      category: "Programación y Backend",
      items: ["Python", "Java (Spring Boot)", "C#", ".NET", "JavaScript", "SQL", "C", "C++"],
    },
    {
      category: "Cloud y DevOps",
      items: ["AWS (EC2, S3, Lambda)", "Git", "GitHub", "Unix/Linux"],
    },
    {
      category: "Datos e IA",
      items: ["Análisis de datos", "Pipelines de Machine Learning", "PyTorch", "Pandas", "NumPy", "Scikit-learn"],
    },
    {
      category: "Arquitectura y Metodologías",
      items: ["REST APIs", "Microservicios", "Bases de datos relacionales", "Agile/Scrum"],
    },
  ],
  education: [
    {
      degree: "Maestría en Sistemas Computacionales (IA y Sistemas Distribuidos)",
      school: "ITESO, Universidad Jesuita de Guadalajara",
      period: "2024 – Actualidad",
      detail:
        "Enfoque: Cloud Computing (AWS), arquitecturas de IA escalables, microservicios y sistemas distribuidos.",
    },
    {
      degree: "Ingeniería en Mecatrónica",
      school: "Universidad Politécnica de Sinaloa",
      period: "2018 – 2021",
    },
  ],
  contact: [
    { kind: "email", label: "efrenlandella@outlook.es", href: "mailto:efrenlandella@outlook.es" },
    // TODO: replace placeholder
    { kind: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/tu-usuario" },
    // TODO: replace placeholder
    { kind: "github", label: "GitHub", href: "https://github.com/tu-usuario" },
  ],
  ui: {
    nav: {
      about: "Sobre mí",
      experience: "Experiencia",
      projects: "Proyectos",
      skills: "Habilidades",
      education: "Educación",
      contact: "Contacto",
    },
    downloadCv: "Descargar CV",
    switchLanguage: "Cambiar idioma a inglés",
    toggleTheme: "Cambiar tema claro/oscuro",
    contactHeading: "Hablemos",
    contactText:
      "¿Buscas a alguien para construir sistemas backend, de datos o de IA? Me encantará platicar sobre tu equipo y tus proyectos.",
    contactCta: "Escríbeme",
    footer: "© 2026 Efrén Landell Arellano · Hecho con código y curiosidad.",
  },
};
