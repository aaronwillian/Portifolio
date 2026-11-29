"use client";

import { personalInfo } from "@/data/personal";
import { getYear } from "@/lib/utils";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { language } = useLanguage();
  const info = personalInfo[language];

  return (
    <footer className="page pb-10 print:hidden">
      <div className="flex flex-col gap-4 border-t border-rule pt-6 text-sm text-ink-faint sm:flex-row sm:items-baseline sm:justify-between">
        <p>
          © {getYear()} {info.name}. {info.location}.
        </p>
        <ul className="flex gap-6" role="list">
          {info.socialLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.url}
                target={link.icon !== "Mail" ? "_blank" : undefined}
                rel={link.icon !== "Mail" ? "noopener noreferrer" : undefined}
                className="focus-ring transition-colors hover:text-accent"
              >
                {link.name}
              </a>
            </li>
          ))}
          <li>
            <a href="#inicio" className="focus-ring transition-colors hover:text-accent">
              {language === "pt" ? "Topo ↑" : "Top ↑"}
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
