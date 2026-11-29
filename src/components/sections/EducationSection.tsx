"use client";

import { educationList, certifications, complementaryCourses } from "@/data/education";
import { SECTION_IDS } from "@/lib/constants";
import Section from "@/components/ui/SectionHeading";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { useLanguage } from "@/context/LanguageContext";
import type { Education } from "@/types";

function Row({ item }: { item: Education }) {
  return (
    <div className="grid gap-2 border-b border-rule py-6 md:grid-cols-12 md:gap-8">
      <p className="font-mono text-sm text-ink-soft md:col-span-3">{item.period}</p>
      <div className="md:col-span-9">
        <h3 className="text-2xl font-normal leading-tight tracking-tight">
          {item.url ? (
            <a href={item.url} target="_blank" rel="noopener noreferrer" className="focus-ring link">
              {item.course}
            </a>
          ) : (
            item.course
          )}
        </h3>
        <p className="mt-1 italic text-ink-soft">{item.institution}</p>
        {item.description && (
          <p className="mt-3 max-w-prose leading-relaxed text-ink-soft">{item.description}</p>
        )}
      </div>
    </div>
  );
}

export default function EducationSection() {
  const { language } = useLanguage();
  const pt = language === "pt";

  const groups = [
    { title: pt ? "Graduação" : "Degree", items: educationList[language] },
    { title: pt ? "Certificações" : "Certifications", items: certifications[language] as Education[] },
    { title: pt ? "Cursos" : "Courses", items: complementaryCourses[language] as Education[] },
  ].filter((g) => g.items.length > 0);

  return (
    <Section
      id={SECTION_IDS.education}
      index="06"
      label={pt ? "Formação" : "Education"}
      title={pt ? "Formação." : "Education."}
    >
      {groups.map((group) => (
        <AnimatedSection key={group.title} className="mb-12 last:mb-0">
          {groups.length > 1 && <h3 className="kicker mb-2">{group.title}</h3>}
          <div className="border-t border-ink">
            {group.items.map((item) => (
              <Row key={item.id} item={item} />
            ))}
          </div>
        </AnimatedSection>
      ))}
    </Section>
  );
}
