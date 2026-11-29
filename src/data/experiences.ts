import type { Experience } from "@/types";

const experiencesPt: Experience[] = [
  {
    id: "exp-1",
    company: "Ebserh - Empresa Brasileira de Serviços Hospitalares",
    role: "Desenvolvedor Python",
    period: "2025 — Atual",
    startDate: "2025-01",
    endDate: null,
    description:
      "Desenvolvimento de aplicações internas e digitalização de processos.",
    responsibilities: [
      "Desenvolvi uma aplicação interna para gestão e aprovação de pedidos de cursos, facilitando o fluxo de análise e decisão dos responsáveis.",
      "Estruturei base de dados para armazenamento e categorização de solicitações, melhorando organização e rastreabilidade das informações.",
      "Contribuí para digitalização e padronização de processos administrativos.",
    ],
    technologies: [
      "Python",
      "Pacote Office 365",
      "SQLite",
    ],
    results: [
      "Melhoria na organização e rastreabilidade das informações.",
      "Digitalização e padronização de fluxos de aprovação.",
    ],
  },
  {
    id: "exp-2",
    company: "Alcântara Mendes",
    role: "Desenvolvedor Python",
    period: "2024 — 2025",
    startDate: "2024-01",
    endDate: "2025-01",
    description:
      "Desenvolvimento de scripts de web scraping e soluções automatizadas para aumento de produtividade.",
    responsibilities: [
      "Desenvolvi scripts de web scraping em Python para extração automatizada de dados de múltiplas fontes web.",
      "Implementei soluções de automação para preenchimento e cadastro em plataformas online.",
      "Desenvolvi um sistema automatizado de comunicação com clientes, estruturando envio em escala.",
      "Atuei na organização e condução de projetos alinhados com objetivos do negócio.",
    ],
    technologies: [
      "Python",
      "Automação de Rotinas",
      "Banco de Dados",
      "Web Scraping",
    ],
    results: [
      "Redução significativa do esforço manual de coleta de informações.",
      "Otimização do fluxo operacional e aumento de produtividade da equipe.",
    ],
  },
  {
    id: "exp-3",
    company: "IPTECH – Tecnologias Integradas",
    role: "Referência Técnica / Instrutor de Programação",
    period: "2023 — 2024",
    startDate: "2023-01",
    endDate: "2024-01",
    description:
      "Atuação em instituição privada de ensino (DF) na implementação de projetos educacionais.",
    responsibilities: [
      "Liderei tecnicamente a implementação de projetos educacionais com Arduino.",
      "Atuei como referência técnica em sala, apoiando o desenvolvimento prático dos alunos.",
      "Planejei e acompanhei a execução dos projetos, garantindo alinhamento às diretrizes pedagógicas.",
      "Ministrei aulas introdutórias de programação (Python, C++ e Portugol).",
      "Ofereci suporte técnico em modelagem 3D com Blender.",
    ],
    technologies: [
      "Python",
      "C/C++",
      "Portugol",
      "Arduino",
      "Blender",
    ],
    results: [
      "Implementação bem-sucedida de sistemas embarcados na educação.",
      "Adequação de conteúdo técnico para diferentes níveis de aprendizado.",
    ],
  },
];

const experiencesEn: Experience[] = [
  {
    id: "exp-1",
    company: "Ebserh - Brazilian Hospital Services Company",
    role: "Python Developer",
    period: "2025 — Present",
    startDate: "2025-01",
    endDate: null,
    description:
      "Development of internal applications and process digitalization.",
    responsibilities: [
      "Developed an internal application for managing and approving course requests, facilitating the analysis and decision flow for managers.",
      "Structured a database for storing and categorizing requests, improving the organization and traceability of information.",
      "Contributed to the digitalization and standardization of administrative processes.",
    ],
    technologies: [
      "Python",
      "Office 365 Suite",
      "SQLite",
    ],
    results: [
      "Improvement in the organization and traceability of information.",
      "Digitalization and standardization of approval workflows.",
    ],
  },
  {
    id: "exp-2",
    company: "Alcântara Mendes",
    role: "Python Developer",
    period: "2024 — 2025",
    startDate: "2024-01",
    endDate: "2025-01",
    description:
      "Development of web scraping scripts and automated solutions to increase productivity.",
    responsibilities: [
      "Developed web scraping scripts in Python for automated data extraction from multiple web sources.",
      "Implemented automation solutions for filling and registering on online platforms.",
      "Developed an automated communication system with clients, structuring mass sending.",
      "Participated in the organization and conduction of projects aligned with business objectives.",
    ],
    technologies: [
      "Python",
      "Routine Automation",
      "Databases",
      "Web Scraping",
    ],
    results: [
      "Significant reduction in the manual effort of information gathering.",
      "Optimization of the operational workflow and increased team productivity.",
    ],
  },
  {
    id: "exp-3",
    company: "IPTECH – Integrated Technologies",
    role: "Technical Reference / Programming Instructor",
    period: "2023 — 2024",
    startDate: "2023-01",
    endDate: "2024-01",
    description:
      "Worked at a private educational institution (DF) on the implementation of educational projects.",
    responsibilities: [
      "Technically led the implementation of educational projects using Arduino.",
      "Acted as a technical reference in the classroom, supporting students' practical development.",
      "Planned and monitored the execution of projects, ensuring alignment with pedagogical guidelines.",
      "Taught introductory programming classes (Python, C++, and Portugol).",
      "Provided technical support in 3D modeling with Blender.",
    ],
    technologies: [
      "Python",
      "C/C++",
      "Portugol",
      "Arduino",
      "Blender",
    ],
    results: [
      "Successful implementation of embedded systems in education.",
      "Adaptation of technical content for different learning levels.",
    ],
  },
];

export const experiences = {
  pt: experiencesPt,
  en: experiencesEn,
};
