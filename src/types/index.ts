export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface PersonalInfo {
  name: string;
  title: string;
  subtitle: string;
  bio: string;
  email: string;
  location: string;
  availableForWork: boolean;
  resumeUrl: string;
  socialLinks: SocialLink[];
}

export interface AboutInfo {
  summary: string[];
  yearsOfExperience: number;
  specializations: string[];
  workStyle: string[];
  interests: string[];
}

export interface SkillCategory {
  name: string;
  icon: string;
  skills: string[];
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  startDate: string;
  endDate: string | null;
  description: string;
  responsibilities: string[];
  technologies: string[];
  results: string[];
}

export type ProjectStatus = "concluido" | "em-desenvolvimento" | "conceito";

export interface ProjectHighlight {
  label: string;
  description: string;
}

export interface Project {
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  problem: string;
  participation: string;
  technologies: string[];
  technicalDecisions: string[];
  challenges: string[];
  results: string[];
  repositoryUrl: string | null;
  demoUrl: string | null;
  status: ProjectStatus;
  highlights: ProjectHighlight[];
  featured: boolean;
}

export type ArchitectureCategory =
  | "api"
  | "data"
  | "security"
  | "infra"
  | "quality"
  | "architecture";

export interface ArchitectureItem {
  title: string;
  description: string;
  icon: string;
  category: ArchitectureCategory;
  details: string[];
}

export interface Education {
  id: string;
  course: string;
  institution: string;
  period: string;
  type: "graduation" | "certification" | "course";
  description?: string;
  url?: string;
}

export interface NavItem {
  label: string;
  href: string;
}
