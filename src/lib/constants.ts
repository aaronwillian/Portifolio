import type { NavItem } from "@/types";

export const SITE_URL = "https://seudominio.com.br"; // TODO: Substituir pelo seu domínio real

export const NAV_ITEMS = {
  pt: [
    { label: "Início", href: "#inicio" },
    { label: "Sobre", href: "#sobre" },
    { label: "Competências", href: "#competencias" },
    { label: "Experiência", href: "#experiencia" },
    { label: "Projetos", href: "#projetos" },
    { label: "Formação", href: "#formacao" },
    { label: "Contato", href: "#contato" },
  ],
  en: [
    { label: "Home", href: "#inicio" },
    { label: "About", href: "#sobre" },
    { label: "Skills", href: "#competencias" },
    { label: "Experience", href: "#experiencia" },
    { label: "Projects", href: "#projetos" },
    { label: "Education", href: "#formacao" },
    { label: "Contact", href: "#contato" },
  ],
};

export const SECTION_IDS = {
  hero: "inicio",
  about: "sobre",
  skills: "competencias",
  experience: "experiencia",
  projects: "projetos",
  architecture: "arquitetura",
  education: "formacao",
  contact: "contato",
} as const;
