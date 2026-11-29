import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { projects } from "@/data/projects";
import ProjectDetail from "@/components/ProjectDetail";

interface ProjectPageProps {
  params: { slug: string };
}

// `projects` é separado por idioma; os slugs são os mesmos nos dois.
export function generateStaticParams() {
  return projects.pt.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }: ProjectPageProps): Metadata {
  const project = projects.pt.find((p) => p.slug === params.slug);
  if (!project) return { title: "Projeto não encontrado" };

  return {
    title: project.title,
    description: project.shortDescription,
    openGraph: {
      title: project.title,
      description: project.shortDescription,
      type: "article",
    },
  };
}

export default function ProjectPage({ params }: ProjectPageProps) {
  if (!projects.pt.some((p) => p.slug === params.slug)) notFound();
  return <ProjectDetail slug={params.slug} />;
}
