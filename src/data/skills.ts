import type { SkillCategory } from "@/types";

const skillCategoriesPt: SkillCategory[] = [
  {
    name: "Linguagens",
    icon: "Code2",
    skills: [
      "Python",
      "C/C++",
      "TypeScript",
    ],
  },
  {
    name: "Automação e Dados",
    icon: "Database",
    skills: [
      "Web Scraping",
      "Automação de processos",
      "Manipulação de dados",
      "Sistemas de cadastro e coleta",
    ],
  },
  {
    name: "Ferramentas e Tecnologias",
    icon: "Wrench",
    skills: [
      "Git",
      "Arduino (prototipação)",
      "Blender (modelagem 3D)",
      "SQLite",
      "Pacote Office 365",
    ],
  },
  {
    name: "Conceitos",
    icon: "Layers",
    skills: [
      "Estrutura de dados",
      "Lógica de programação",
      "Integração de sistemas",
      "Otimização de processos",
    ],
  },
  {
    name: "Sistemas Operacionais",
    icon: "Monitor",
    skills: ["Linux", "Windows", "Mac OSX"],
  },
  {
    name: "Idiomas",
    icon: "Globe",
    skills: ["Português (Nativo)", "Inglês (Básico)", "Espanhol (Básico)"],
  },
];

const skillCategoriesEn: SkillCategory[] = [
  {
    name: "Languages",
    icon: "Code2",
    skills: [
      "Python",
      "C/C++",
      "TypeScript",
    ],
  },
  {
    name: "Automation & Data",
    icon: "Database",
    skills: [
      "Web Scraping",
      "Process Automation",
      "Data Manipulation",
      "Registration & Collection Systems",
    ],
  },
  {
    name: "Tools & Technologies",
    icon: "Wrench",
    skills: [
      "Git",
      "Arduino (Prototyping)",
      "Blender (3D Modeling)",
      "SQLite",
      "Office 365 Suite",
    ],
  },
  {
    name: "Concepts",
    icon: "Layers",
    skills: [
      "Data Structures",
      "Programming Logic",
      "Systems Integration",
      "Process Optimization",
    ],
  },
  {
    name: "Operating Systems",
    icon: "Monitor",
    skills: ["Linux", "Windows", "Mac OSX"],
  },
  {
    name: "Languages",
    icon: "Globe",
    skills: ["Portuguese (Native)", "English (Basic)", "Spanish (Basic)"],
  },
];

export const skillCategories = {
  pt: skillCategoriesPt,
  en: skillCategoriesEn,
};
