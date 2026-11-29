"use client";

import { architectureItems } from "@/data/architecture";
import { SECTION_IDS } from "@/lib/constants";
import Section from "@/components/ui/SectionHeading";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { useLanguage } from "@/context/LanguageContext";

export default function ArchitectureSection() {
  const { language } = useLanguage();
  const items = architectureItems[language];
  const pt = language === "pt";

  return (
    <Section
      id={SECTION_IDS.architecture}
      index="05"
      label={pt ? "Método" : "Method"}
      title={pt ? "Princípios que sigo no back-end." : "Principles I follow on the back end."}
    >
      <ol className="grid gap-x-10 gap-y-12 sm:grid-cols-2" role="list">
        {items.map((item, i) => (
          <AnimatedSection key={item.title} delay={(i % 2) * 0.05}>
            <li className="border-t border-rule pt-5">
              <p className="font-mono text-xs text-accent">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">{item.description}</p>
              <p className="mt-4 font-mono text-xs leading-relaxed text-ink-faint">
                {item.details.join(" · ")}
              </p>
            </li>
          </AnimatedSection>
        ))}
      </ol>
    </Section>
  );
}
