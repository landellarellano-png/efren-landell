import type { SiteContent } from "./types";

export const en: SiteContent = {
  profile: {
    name: "Efrén Landell Arellano",
    title: "AI Software Engineer",
    tagline: "Backend · Cloud · AI & Data",
    location: "Zapopan, Jalisco, Mexico",
    availability: "Open to opportunities",
  },
  about: {
    heading: "About me",
    paragraphs: [
      "I'm a software engineer pursuing a Master's Degree in Computer Systems with a specialization in AI & Distributed Systems at ITESO. I build AI-powered backend and data systems: APIs in Python and Java (Spring Boot), services on AWS, relational databases, and machine learning pipelines.",
      "My background in mechatronics and PLC programming gave me strong systems thinking and an end-to-end view from hardware to software. Today I apply that foundation to data science, data engineering, and generative AI, delivering clean, maintainable, data-informed solutions.",
    ],
    focusAreas: [
      "Data Science / ML",
      "Generative AI / LLMs",
      "Data Engineering",
      "Backend & Cloud (AWS)",
      "Distributed Systems",
    ],
  },
  experience: [
    {
      role: "Technical Operations Analyst",
      company: "Tata Consultancy Services",
      period: "2025",
      type: "Contractor",
      highlights: [
        "Managed L2 technical incidents and data-bearing asset tracking using Unix workflows and ServiceNow.",
        "Maintained compliance with operational safety standards and SLA constraints.",
      ],
      tags: ["Unix/Linux", "ServiceNow", "L2 Support", "SLA"],
    },
    {
      role: "Automation Engineer",
      company: "Bto Baja Tensión de Occidente",
      period: "2023",
      highlights: [
        "Programmed PLC control systems to improve process efficiency.",
        "Supported hardware integration while ensuring operational safety.",
      ],
      tags: ["PLC", "Automation", "Hardware Integration"],
    },
    {
      role: "Systems Engineer Trainee",
      company: "Infosys",
      period: "2022",
      highlights: [
        "Trained in full-stack fundamentals with Java, Spring, SQL, and Angular.",
        "Participated in Agile development cycles using Scrum.",
      ],
      tags: ["Java", "Spring", "SQL", "Angular", "Agile/Scrum"],
    },
  ],
  projects: [
    {
      title: "AWS Cloud & Microservices Integration",
      org: "ITESO",
      description:
        "Backend services and serverless functions on AWS that serve real-time predictions and manage file storage.",
      highlights: [
        "Architected and deployed backend services and serverless functions using AWS EC2, S3, and Lambda.",
        "Designed RESTful endpoints to serve real-time predictions and manage media/file storage efficiently.",
      ],
      tags: ["AWS EC2", "S3", "Lambda", "REST APIs", "Microservices"],
    },
    {
      title: "Data Processing, AI & ML Pipelines",
      org: "ITESO",
      description:
        "Automated Python pipelines that take data from ingestion to deployed classification models.",
      highlights: [
        "Automated data ingestion, preprocessing, exploratory analysis, and feature engineering with Pandas, NumPy, and Scikit-learn.",
        "Deployed classification models through backend interfaces.",
      ],
      tags: ["Python", "Pandas", "NumPy", "Scikit-learn", "Machine Learning"],
    },
    {
      title: "Backend & Database Training",
      org: "Infosys",
      description: "Foundational backend APIs built as a team within Agile sprints.",
      highlights: [
        "Built backend APIs using Java, SQL, and JavaScript.",
        "Delivered iteratively within Agile/Scrum sprints.",
      ],
      tags: ["Java", "SQL", "JavaScript", "Agile/Scrum"],
    },
  ],
  skills: [
    {
      category: "Programming & Backend",
      items: ["Python", "Java (Spring Boot)", "C#", ".NET", "JavaScript", "SQL", "C", "C++"],
    },
    {
      category: "Cloud & DevOps",
      items: ["AWS (EC2, S3, Lambda)", "Git", "GitHub", "Unix/Linux"],
    },
    {
      category: "Data & AI",
      items: ["Data Analysis", "Machine Learning Pipelines", "PyTorch", "Pandas", "NumPy", "Scikit-learn"],
    },
    {
      category: "Architecture & Methods",
      items: ["REST APIs", "Microservices", "Relational Databases", "Agile/Scrum"],
    },
  ],
  education: [
    {
      degree: "Master's Degree in Computer Systems (AI & Distributed Systems)",
      school: "ITESO, Universidad Jesuita de Guadalajara",
      period: "2024 – Present",
      detail: "Focus: Cloud Computing (AWS), Scalable AI Architectures, Microservices, Distributed Systems.",
    },
    {
      degree: "Bachelor of Engineering in Mechatronics",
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
      about: "About",
      experience: "Experience",
      projects: "Projects",
      skills: "Skills",
      education: "Education",
      contact: "Contact",
    },
    downloadCv: "Download CV",
    switchLanguage: "Switch language to Spanish",
    toggleTheme: "Toggle light/dark theme",
    contactHeading: "Let's talk",
    contactText:
      "Looking for someone to build backend, data, or AI systems? I'd love to hear about your team and your projects.",
    contactCta: "Get in touch",
    footer: "© 2026 Efrén Landell Arellano · Built with code and curiosity.",
  },
};
