"use client";

import Link from "next/link";
import { projects } from "@/data/projects";
import StatusBadge from "@/components/ui/StatusBadge";
import { useLanguage } from "@/context/LanguageContext";

export default function ProjectDetail({ slug }: { slug: string }) {
  const { language } = useLanguage();
  const pt = language === "pt";
  // Mesma ordem da lista da página inicial: destaques primeiro.
  const list = [...projects[language]].sort((a, b) => Number(b.featured) - Number(a.featured));
  const index = list.findIndex((p) => p.slug === slug);
  const project = list[index] ?? projects.pt.find((p) => p.slug === slug)!;

  const blocks = [
    { title: pt ? "O problema" : "The problem", body: project.problem },
    { title: pt ? "Minha participação" : "My role", body: project.participation },
  ];

  const lists = [
    { title: pt ? "Decisões técnicas" : "Technical decisions", items: project.technicalDecisions },
    { title: pt ? "Desafios" : "Challenges", items: project.challenges },
  ];

  return (
    <article className="page pb-24 pt-28 md:pt-36">
      <nav className="flex items-baseline justify-between border-b border-rule pb-4">
        <Link href="/#projetos" className="focus-ring kicker transition-colors hover:text-accent">
          ← {pt ? "Todos os projetos" : "All projects"}
        </Link>
        <StatusBadge status={project.status} language={language} />
      </nav>

      <header className="mt-10 grid gap-8 md:grid-cols-12">
        <p className="font-mono text-sm text-accent md:col-span-1">
          {String(Math.max(index, 0) + 1).padStart(2, "0")}
        </p>
        <div className="md:col-span-11">
          <h1 className="max-w-4xl text-[clamp(2.5rem,7vw,5.5rem)] font-semibold leading-[1.02] tracking-[-0.02em]">
            {project.title}
          </h1>
          <p className="mt-8 max-w-2xl font-display text-xl leading-snug text-ink-soft sm:text-2xl">
            {project.fullDescription}
          </p>
          {(project.repositoryUrl || project.demoUrl) && (
            <ul className="mt-8 flex flex-wrap gap-8" role="list">
              {project.repositoryUrl && (
                <li>
                  <a href={project.repositoryUrl} target="_blank" rel="noopener noreferrer" className="focus-ring link">
                    {pt ? "Código no GitHub" : "Code on GitHub"} ↗
                  </a>
                </li>
              )}
              {project.demoUrl && (
                <li>
                  <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="focus-ring link">
                    {pt ? "Ver demonstração" : "Live demo"} ↗
                  </a>
                </li>
              )}
            </ul>
          )}
        </div>
      </header>

      <div className="mt-20 grid gap-14 border-t border-ink pt-10 md:grid-cols-12 md:gap-8">
        <aside className="space-y-10 md:col-span-4 lg:col-span-3">
          <div>
            <h2 className="kicker mb-3 font-mono">{pt ? "Tecnologias" : "Stack"}</h2>
            <ul className="space-y-1" role="list">
              {project.technologies.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </div>
          {project.highlights.length > 0 && (
            <div>
              <h2 className="kicker mb-3 font-mono">{pt ? "Destaques" : "Highlights"}</h2>
              <dl className="space-y-3">
                {project.highlights.map((h) => (
                  <div key={h.label}>
                    <dt className="font-display text-ink-soft">{h.label}</dt>
                    <dd>{h.description}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </aside>

        <div className="space-y-14 md:col-span-8 lg:col-span-8 lg:col-start-5">
          {blocks.map((b) => (
            <section key={b.title}>
              <h2 className="text-2xl font-semibold tracking-tight">{b.title}</h2>
              <p className="mt-4 max-w-prose leading-relaxed text-ink-soft">{b.body}</p>
            </section>
          ))}

          {lists.map((l) => (
            <section key={l.title}>
              <h2 className="text-2xl font-semibold tracking-tight">{l.title}</h2>
              <ol className="mt-5 max-w-prose space-y-4" role="list">
                {l.items.map((item, i) => (
                  <li key={item} className="grid grid-cols-[2rem_1fr] leading-relaxed">
                    <span className="font-mono text-xs leading-7 text-ink-faint">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </section>
          ))}

          <section className="border-l-2 border-accent pl-6">
            <h2 className="kicker mb-4 font-mono">{pt ? "Resultados" : "Results"}</h2>
            <ul className="space-y-3 font-display text-xl leading-snug" role="list">
              {project.results.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </article>
  );
}
