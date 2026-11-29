"use client";

import { skillCategories } from "@/data/skills";
import { SECTION_IDS } from "@/lib/constants";
import Section from "@/components/ui/SectionHeading";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { useLanguage } from "@/context/LanguageContext";

export default function SkillsSection() {
  const { language } = useLanguage();
  const categories = skillCategories[language];
  const pt = language === "pt";

  return (
    <Section
      id={SECTION_IDS.skills}
      index="02"
      label={pt ? "Competências" : "Skills"}
      title={pt ? "Ferramentas do ofício." : "Tools of the trade."}
    >
      <dl className="border-t border-rule">
        {categories.map((category, i) => (
          <AnimatedSection key={category.name} delay={i * 0.03}>
            <div className="grid gap-2 border-b border-rule py-5 sm:grid-cols-3 sm:gap-8">
              <dt className="font-serif text-lg italic text-ink-soft">{category.name}</dt>
              <dd className="leading-relaxed sm:col-span-2">
                {category.skills.join(", ")}.
              </dd>
            </div>
          </AnimatedSection>
        ))}
      </dl>
    </Section>
  );
}
