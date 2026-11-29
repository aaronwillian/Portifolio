"use client";

import { projects } from "@/data/projects";
import { SECTION_IDS } from "@/lib/constants";
import Section from "@/components/ui/SectionHeading";
import AnimatedSection from "@/components/ui/AnimatedSection";
import ProjectCard from "@/components/ui/ProjectCard";
import { useLanguage } from "@/context/LanguageContext";

export default function ProjectsSection() {
  const { language } = useLanguage();
  const pt = language === "pt";

  // Destaques primeiro, mantendo a ordem original dentro de cada grupo.
  const list = [...projects[language]].sort(
    (a, b) => Number(b.featured) - Number(a.featured)
  );

  return (
    <Section
      id={SECTION_IDS.projects}
      index="04"
      label={pt ? "Projetos" : "Projects"}
      title={pt ? "Trabalhos selecionados." : "Selected work."}
      intro={
        pt
          ? "Cada projeto tem uma página com o problema, minhas decisões técnicas e os resultados."
          : "Each project has its own page with the problem, my technical decisions and the results."
      }
    >
      <div className="border-t border-ink">
        {list.map((project, i) => (
          <AnimatedSection key={project.slug} delay={i * 0.04}>
            <ProjectCard project={project} index={i} language={language} />
          </AnimatedSection>
        ))}
      </div>
    </Section>
  );
}
