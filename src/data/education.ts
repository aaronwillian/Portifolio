import type { Education } from "@/types";

const educationListPt: Education[] = [
  {
    id: "edu-1",
    course: "Bacharelado em Ciência da Computação",
    institution: "Centro Universitário IESB – Brasília/DF",
    period: "Ago 2021 — Dez 2026 (Previsão)",
    type: "graduation",
    description:
      "Formação com foco em algoritmos, estrutura de dados, engenharia de software e integração de sistemas.",
  },
];

const educationListEn: Education[] = [
  {
    id: "edu-1",
    course: "Bachelor's Degree in Computer Science",
    institution: "IESB University Center – Brasilia/DF",
    period: "Aug 2021 — Dec 2026 (Expected)",
    type: "graduation",
    description:
      "Education focused on algorithms, data structures, software engineering, and systems integration.",
  },
];

export const educationList = {
  pt: educationListPt,
  en: educationListEn,
};

export const certifications = {
  pt: [],
  en: [],
};

export const complementaryCourses = {
  pt: [],
  en: [],
};
