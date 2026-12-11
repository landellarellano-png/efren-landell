import type { SiteContent } from "./types";

export const es: SiteContent = {
  profile: {
    name: "Efrén Landell Arellano",
    title: "Ingeniero | Sistemas Embebidos, Pruebas y Python",
    tagline: "Embebidos · Pruebas de Sistemas · Python",
    location: "Zapopan, Jalisco, México",
    availability: "Abierto a oportunidades · Disponible para reubicarme (Tijuana)",
  },
  about: {
    heading: "Sobre mí",
    paragraphs: [
      "Ingeniero mecatrónico terminando la Maestría en Sistemas Computacionales en el ITESO. Trabajo donde el software se encuentra con el hardware: proyectos con RTOS en tarjetas NXP, pruebas de secuencias en plantas de tratamiento de agua y Python para datos y automatización.",
      "Terminé las materias de la maestría y mi tesis está en evaluación. Busco un puesto de entrada en pruebas a nivel sistema, validando hardware y software en conjunto.",
    ],
    focusAreas: [
      "Pruebas a nivel sistema",
      "Sistemas embebidos y RTOS",
      "Validación de hardware/software",
      "Control industrial (PLC, Modbus)",
      "Python para datos y automatización",
    ],
  },
  experience: [
    {
      role: "Analista de Operaciones Técnicas",
      company: "Tata Consultancy Services",
      period: "2025",
      type: "Contratista",
      highlights: [
        "Atiendo incidentes técnicos de nivel 2 con flujos de trabajo en Unix y ServiceNow.",
        "Doy seguimiento a activos con datos dentro de los SLA y los requisitos de seguridad operativa.",
      ],
      tags: ["Unix/Linux", "ServiceNow", "Soporte L2", "SLA"],
    },
    {
      role: "Ingeniero de Automatización",
      company: "Bto Baja Tensión de Occidente",
      period: "2023",
      highlights: [
        "Programé y probé secuencias de PLC para plantas de tratamiento de aguas residuales: válvulas, motores con variadores de frecuencia y control PID.",
        "Implementé comunicación Modbus de un PLC a un enlace de radio que reportaba datos a un edificio remoto.",
      ],
      tags: ["PLC", "Pruebas de secuencias", "Control PID", "Variadores (VFD)", "Modbus"],
    },
    {
      role: "Systems Engineer Trainee",
      company: "Infosys",
      period: "2022",
      highlights: [
        "Me formé en Java, Spring, SQL y Angular, construyendo APIs backend básicas.",
        "Trabajé en ciclos de desarrollo Agile/Scrum.",
      ],
      tags: ["Java", "Spring", "SQL", "Angular", "Agile/Scrum"],
    },
  ],
  projects: [
    {
      id: "smart-lock",
      title: "Cerradura inteligente en tarjeta NXP FRDM (RTOS)",
      org: "ITESO · Proyecto final",
      description: "Una cerradura inteligente construida en una tarjeta NXP FRDM con un RTOS.",
      highlights: [
        "Se abre con contraseña o con una tarjeta NFC.",
        "En ejercicios relacionados del curso probé el comportamiento del RTOS, como el cambio de contexto y las prioridades de tareas.",
      ],
      tags: ["RTOS", "NXP FRDM", "NFC", "Sistemas embebidos"],
    },
    {
      id: "synthetic-potholes",
      title: "Generación de imágenes sintéticas de baches",
      org: "ITESO · Proyecto de maestría (en curso)",
      description:
        "Desarrollo un método para generar imágenes sintéticas de baches en carreteras como proyecto final de la maestría.",
      highlights: [],
      tags: ["Datos sintéticos", "Generación de imágenes"],
    },
    {
      id: "data-ml-aws",
      title: "Procesamiento de datos, ML y AWS",
      org: "ITESO",
      description: "Pipelines de datos en Python y servicios backend en AWS.",
      highlights: [
        "Construí flujos de ingesta de datos y feature engineering en Python con Pandas, NumPy y Scikit-learn.",
        "Desplegué servicios backend en AWS EC2, S3 y Lambda con endpoints REST.",
      ],
      tags: ["Python", "Pandas", "NumPy", "Scikit-learn", "AWS", "REST APIs"],
    },
  ],
  skills: [
    {
      category: "Programación",
      items: ["Python", "C y C++ (académico)", "C#", ".NET", "Java", "SQL", "JavaScript"],
    },
    {
      category: "Embebidos y hardware",
      items: [
        "RTOS (prioridades de tareas, cambio de contexto)",
        "NFC",
        "Instrumentos de laboratorio (armado de circuitos, lectura de señales y protocolos)",
        "PLC",
        "PID",
        "Variadores (VFD)",
        "Modbus",
      ],
    },
    {
      category: "Sistemas y cloud",
      items: ["Unix/Linux", "Git", "GitHub", "ServiceNow", "AWS (EC2, S3, Lambda)"],
    },
    {
      category: "Datos",
      items: ["Pandas", "NumPy", "Scikit-learn", "PyTorch"],
    },
  ],
  education: [
    {
      degree: "Maestría en Sistemas Computacionales (IA y Sistemas Distribuidos)",
      school: "ITESO, Universidad Jesuita de Guadalajara",
      period: "2024 – Actualidad",
      detail:
        "Materias concluidas, tesis en evaluación. Materias: Diseño de Sistemas Operativos para Ambientes Embebidos, Cloud Computing, Sistemas Distribuidos, Arquitecturas de IA.",
    },
    {
      degree: "Ingeniería en Mecatrónica",
      school: "Universidad Politécnica de Sinaloa",
      period: "2018 – 2021",
    },
  ],
  languages: {
    heading: "Idiomas",
    items: ["Español (nativo)", "Inglés (nivel profesional de trabajo)"],
  },
  contact: [
    { kind: "email", label: "efrenlandella@outlook.es", href: "mailto:efrenlandella@outlook.es" },
    { kind: "github", label: "GitHub", href: "https://github.com/landellarellano-png" },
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
      "¿Buscas a alguien para pruebas de sistemas, validación o embebidos? Me dará gusto conocer a tu equipo y los sistemas que prueban.",
    contactCta: "Escríbeme",
    footer: "© 2026 Efrén Landell Arellano · Hecho con código y curiosidad.",
    projectMedia: {
      photo: "Foto",
      diagram: "Diagrama de tareas",
      video: "Video de demostración",
      watchVideo: "Ver demostración",
      repo: "Código fuente",
    },
  },
};
