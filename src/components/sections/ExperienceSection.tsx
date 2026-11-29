"use client";

import { experiences } from "@/data/experiences";
import { SECTION_IDS } from "@/lib/constants";
import Section from "@/components/ui/SectionHeading";
import AnimatedSection from "@/components/ui/AnimatedSection";
import TimelineItem from "@/components/ui/TimelineItem";
import { useLanguage } from "@/context/LanguageContext";

export default function ExperienceSection() {
  const { language } = useLanguage();
  const expList = experiences[language];
  const pt = language === "pt";

  return (
    <Section
      id={SECTION_IDS.experience}
      index="03"
      label={pt ? "Experiência" : "Experience"}
      title={pt ? "Onde trabalhei e o que entreguei." : "Where I worked and what I delivered."}
    >
      <div>
        {expList.map((exp, i) => (
          <AnimatedSection key={exp.id} delay={i * 0.05}>
            <TimelineItem experience={exp} language={language} />
          </AnimatedSection>
        ))}
      </div>
    </Section>
  );
}
