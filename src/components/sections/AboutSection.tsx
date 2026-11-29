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
        <div className="max-w-prose space-y-5">
          <p className="text-lg leading-relaxed first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-[4.2rem] first-letter:leading-[0.8] first-letter:text-accent">
            {lead}
          </p>
          {paragraphs.map((p) => (
            <p key={p} className="leading-relaxed text-ink-soft">
              {p}
            </p>
          ))}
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
