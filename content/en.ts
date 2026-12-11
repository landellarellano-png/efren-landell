import type { SiteContent } from "./types";

export const en: SiteContent = {
  profile: {
    name: "Efrén Landell Arellano",
    title: "Engineer | Embedded Systems, Test & Python",
    tagline: "Embedded · System Test · Python",
    location: "Zapopan, Jalisco, Mexico",
    availability: "Open to opportunities · Open to relocation (Tijuana)",
  },
  about: {
    heading: "About me",
    paragraphs: [
      "Mechatronics engineer finishing a Master's in Computer Systems at ITESO. I work where software meets hardware: RTOS-based projects on NXP boards, sequence testing in water treatment plants, and Python for data and automation.",
      "My Master's coursework is complete and my thesis is pending evaluation. I'm looking for an entry-level system level test role, validating hardware and software together.",
    ],
    focusAreas: [
      "System-Level Testing",
      "Embedded Systems & RTOS",
      "Hardware/Software Validation",
      "Industrial Control (PLC, Modbus)",
      "Python for Data & Automation",
    ],
  },
  experience: [
    {
      role: "Technical Operations Analyst",
      company: "Tata Consultancy Services",
      period: "2025",
      type: "Contractor",
      highlights: [
        "Handle L2 technical incidents using Unix workflows and ServiceNow.",
        "Track data-bearing assets within SLA and operational safety requirements.",
      ],
      tags: ["Unix/Linux", "ServiceNow", "L2 Support", "SLA"],
    },
    {
      role: "Automation Engineer",
      company: "Bto Baja Tensión de Occidente",
      period: "2023",
      highlights: [
        "Programmed and tested PLC sequences for wastewater treatment plants: valves, motors with variable frequency drives, and PID control.",
        "Implemented Modbus communication from a PLC to a radio link reporting data to a remote building.",
      ],
      tags: ["PLC", "Sequence Testing", "PID Control", "VFDs", "Modbus"],
    },
    {
      role: "Systems Engineer Trainee",
      company: "Infosys",
      period: "2022",
      highlights: [
        "Trained in Java, Spring, SQL, and Angular, building foundational backend APIs.",
        "Worked in Agile/Scrum development cycles.",
      ],
      tags: ["Java", "Spring", "SQL", "Angular", "Agile/Scrum"],
    },
  ],
  projects: [
    {
      id: "smart-lock",
      title: "Smart Lock on NXP FRDM Board (RTOS)",
      org: "ITESO · Final Project",
      description: "A smart lock built on an NXP FRDM board running an RTOS.",
      highlights: [
        "Unlocks with a password or an NFC card.",
        "Related coursework exercises tested RTOS behavior such as context switching and task priorities.",
      ],
      tags: ["RTOS", "NXP FRDM", "NFC", "Embedded Systems"],
    },
    {
      id: "synthetic-potholes",
      title: "Synthetic Pothole Image Generation",
      org: "ITESO · Master's Capstone (in progress)",
      description:
        "Developing a method to generate synthetic images of road potholes as part of the Master's capstone project.",
      highlights: [],
      tags: ["Synthetic Data", "Image Generation"],
    },
    {
      id: "data-ml-aws",
      title: "Data Processing, ML & AWS",
      org: "ITESO",
      description: "Python data pipelines and backend services on AWS.",
      highlights: [
        "Built Python data ingestion and feature-engineering workflows with Pandas, NumPy, and Scikit-learn.",
        "Deployed backend services on AWS EC2, S3, and Lambda with REST endpoints.",
      ],
      tags: ["Python", "Pandas", "NumPy", "Scikit-learn", "AWS", "REST APIs"],
    },
  ],
  skills: [
    {
      category: "Programming",
      items: ["Python", "C and C++ (academic)", "C#", ".NET", "Java", "SQL", "JavaScript"],
    },
    {
      category: "Embedded & Hardware",
      items: [
        "RTOS (task priorities, context switching)",
        "NFC",
        "Lab instruments (circuit building, signal & protocol reading)",
        "PLC",
        "PID",
        "VFDs",
        "Modbus",
      ],
    },
    {
      category: "Systems & Cloud",
      items: ["Unix/Linux", "Git", "GitHub", "ServiceNow", "AWS (EC2, S3, Lambda)"],
    },
    {
      category: "Data",
      items: ["Pandas", "NumPy", "Scikit-learn", "PyTorch"],
    },
  ],
  education: [
    {
      degree: "Master's Degree in Computer Systems (AI & Distributed Systems)",
      school: "ITESO, Universidad Jesuita de Guadalajara",
      period: "2024 – Present",
      detail:
        "Coursework completed, thesis pending evaluation. Coursework: Design of Operating Systems for Embedded Environments, Cloud Computing, Distributed Systems, AI Architectures.",
    },
    {
      degree: "Bachelor of Engineering in Mechatronics",
      school: "Universidad Politécnica de Sinaloa",
      period: "2018 – 2021",
    },
  ],
  languages: {
    heading: "Languages",
    items: ["Spanish (native)", "English (professional working proficiency)"],
  },
  contact: [
    { kind: "email", label: "efrenlandella@outlook.es", href: "mailto:efrenlandella@outlook.es" },
    { kind: "github", label: "GitHub", href: "https://github.com/landellarellano-png" },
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
      "Hiring for system test, validation, or embedded roles? I'd be glad to hear about your team and the systems you test.",
    contactCta: "Get in touch",
    footer: "© 2026 Efrén Landell Arellano · Built with code and curiosity.",
    projectMedia: {
      photo: "Photo",
      diagram: "Task diagram",
      video: "Demo video",
      watchVideo: "Watch demo",
      repo: "Source code",
    },
  },
};
