"use client";

import { aboutInfo } from "@/data/personal";
import { SECTION_IDS } from "@/lib/constants";
import Section from "@/components/ui/SectionHeading";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { useLanguage } from "@/context/LanguageContext";

export default function AboutSection() {
  const { language } = useLanguage();
  const info = aboutInfo[language];
  const pt = language === "pt";

  const [lead, ...paragraphs] = info.summary;

  const lists = [
    { title: pt ? "Especialidades" : "Specialties", items: info.specializations },
    { title: pt ? "Como trabalho" : "How I work", items: info.workStyle },
    { title: pt ? "Interesses" : "Interests", items: info.interests },
  ];

  return (
    <Section
      id={SECTION_IDS.about}
      index="01"
      label={pt ? "Sobre" : "About"}
      title={pt ? "Transformo rotina operacional em código que roda sozinho." : "I turn operational routine into code that runs on its own."}
    >
      <AnimatedSection>
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <p className="font-display text-2xl font-medium leading-snug tracking-tight lg:col-span-7 lg:text-[1.75rem]">
            {lead}
          </p>
          <div className="space-y-5 lg:col-span-5">
            {paragraphs.map((p) => (
              <p key={p} className="leading-relaxed text-ink-soft">
                {p}
              </p>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <div className="mt-16 grid gap-10 border-t border-rule pt-8 sm:grid-cols-3">
        {lists.map((list, i) => (
          <AnimatedSection key={list.title} delay={i * 0.05}>
            <h3 className="kicker mb-4 font-mono">{list.title}</h3>
            <ul className="space-y-2 text-[0.95rem] leading-snug" role="list">
              {list.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </AnimatedSection>
        ))}
      </div>
    </Section>
  );
}
