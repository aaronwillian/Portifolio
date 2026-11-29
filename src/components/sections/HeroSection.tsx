"use client";

import Image from "next/image";
import { personalInfo } from "@/data/personal";
import { SECTION_IDS } from "@/lib/constants";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { useLanguage } from "@/context/LanguageContext";

export default function HeroSection() {
  const { language } = useLanguage();
  const info = personalInfo[language];
  const pt = language === "pt";
  const [firstName, ...rest] = info.name.split(" ");

  return (
    <section
      id={SECTION_IDS.hero}
      className="page pb-16 pt-28 md:pb-24 md:pt-36"
      aria-label={pt ? "Apresentação" : "Introduction"}
    >
      <AnimatedSection>
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-rule pb-4">
          <p className="kicker">{pt ? "Portfólio" : "Portfolio"} · {info.location}</p>
          {info.availableForWork && (
            <p className="kicker">
              <span className="text-accent">●</span>{" "}
              {pt ? "Aberto a novas oportunidades" : "Open to new opportunities"}
            </p>
          )}
        </div>
      </AnimatedSection>

      <AnimatedSection delay={0.05}>
        <h1 className="mt-10 text-[clamp(3.75rem,12.5vw,12rem)] font-bold leading-[0.85] tracking-[-0.055em]">
          {firstName}
          <br />
          {rest.join(" ")}
          <span className="text-accent">.</span>
        </h1>
      </AnimatedSection>

      <div className="mt-14 grid gap-12 md:mt-20 md:grid-cols-12 md:items-end md:gap-12">
        <AnimatedSection className="md:col-span-7 lg:col-span-7" delay={0.1}>
          <p className="font-display text-2xl font-medium leading-snug tracking-tight sm:text-[2rem]">
            {info.title}.{" "}
            <span className="text-ink-soft">{info.subtitle}.</span>
          </p>
          <p className="mt-6 max-w-prose leading-relaxed text-ink-soft">{info.bio}</p>

          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-[0.95rem]" role="list">
            <li>
              <a href={`#${SECTION_IDS.projects}`} className="focus-ring link font-medium">
                {pt ? "Ver projetos" : "See projects"} →
              </a>
            </li>
            <li>
              <a href={info.resumeUrl} className="focus-ring link">
                {pt ? "Currículo (PDF)" : "Résumé (PDF)"}
              </a>
            </li>
            <li>
              <a href={`mailto:${info.email}`} className="focus-ring link">
                {info.email}
              </a>
            </li>
          </ul>
        </AnimatedSection>

        <AnimatedSection className="md:col-span-5 lg:col-span-4 lg:col-start-9" delay={0.15}>
          <figure>
            <div className="relative aspect-[4/5] w-full max-w-[360px] overflow-hidden bg-paper-deep md:ml-auto">
              <Image
                src="/profile.jpeg"
                alt={info.name}
                fill
                className="object-cover object-top grayscale transition duration-500 hover:grayscale-0"
                sizes="(max-width: 768px) 360px, 30vw"
                priority
              />
            </div>
            <figcaption className="mt-3 font-mono md:text-right text-[0.7rem] uppercase tracking-[0.14em] text-ink-faint">
              {info.name}, {new Date().getFullYear()}
            </figcaption>
          </figure>
        </AnimatedSection>
      </div>
    </section>
  );
}
