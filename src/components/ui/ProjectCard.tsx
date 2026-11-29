import Link from "next/link";
import StatusBadge from "./StatusBadge";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  index: number;
  language: "pt" | "en";
}

/** Projeto como uma linha de índice: número, título, resumo e tecnologias. */
export default function ProjectCard({ project, index, language }: ProjectCardProps) {
  return (
    <article className="group relative grid gap-3 border-b border-rule py-8 md:grid-cols-12 md:gap-8">
      <p className="font-mono text-sm text-ink-faint md:col-span-1">
        {String(index + 1).padStart(2, "0")}
      </p>

      <div className="md:col-span-7">
        <h3 className="text-[1.75rem] font-semibold leading-[1.05] tracking-[-0.03em] sm:text-[2.25rem]">
          <Link
            href={`/projetos/${project.slug}`}
            className="focus-ring transition-colors after:absolute after:inset-0 group-hover:text-accent"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">
          {project.shortDescription}
        </p>
      </div>

      <div className="flex flex-col gap-3 md:col-span-4 md:items-end md:text-right">
        <StatusBadge status={project.status} language={language} />
        <p className="font-mono text-xs leading-relaxed text-ink-faint">
          {project.technologies.slice(0, 5).join(" · ")}
        </p>
        <span
          aria-hidden="true"
          className="mt-auto hidden text-2xl text-ink-faint transition-all group-hover:translate-x-1 group-hover:text-accent md:block"
        >
          →
        </span>
      </div>
    </article>
  );
}
