"use client";

import { personalInfo } from "@/data/personal";
import { SECTION_IDS } from "@/lib/constants";
import Section from "@/components/ui/SectionHeading";
import AnimatedSection from "@/components/ui/AnimatedSection";
import ContactForm from "@/components/ui/ContactForm";
import { useLanguage } from "@/context/LanguageContext";

export default function ContactSection() {
  const { language } = useLanguage();
  const info = personalInfo[language];
  const pt = language === "pt";
  const others = info.socialLinks.filter((l) => l.icon !== "Mail");

  return (
    <Section
      id={SECTION_IDS.contact}
      index="07"
      label={pt ? "Contato" : "Contact"}
      title={pt ? "Vamos conversar." : "Let's talk."}
      intro={
        pt
          ? "Tem uma vaga, um projeto ou uma ideia? O jeito mais rápido de falar comigo é por e-mail."
          : "Have a role, a project or an idea? Email is the fastest way to reach me."
      }
    >
      <AnimatedSection>
        <a
          href={`mailto:${info.email}`}
          className="focus-ring inline-block break-all font-display text-[clamp(1.6rem,4.5vw,3.25rem)] leading-tight tracking-tight underline decoration-accent decoration-2 underline-offset-[0.18em] transition-colors hover:text-accent"
        >
          {info.email}
        </a>
        <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-2" role="list">
          {others.map((link) => (
            <li key={link.name}>
              <a href={link.url} target="_blank" rel="noopener noreferrer" className="focus-ring link">
                {link.name} ↗
              </a>
            </li>
          ))}
        </ul>
      </AnimatedSection>

      <AnimatedSection className="mt-20 border-t border-rule pt-10" delay={0.05}>
        <p className="kicker mb-8">{pt ? "Ou deixe uma mensagem" : "Or leave a message"}</p>
        <ContactForm />
      </AnimatedSection>
    </Section>
  );
}
