"use client";

import { useEffect } from "react";
import { NAV_ITEMS } from "@/lib/constants";
import { personalInfo } from "@/data/personal";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { useLanguage } from "@/context/LanguageContext";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const { language } = useLanguage();
  const info = personalInfo[language];

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-paper transition-opacity duration-200 lg:hidden ${
        isOpen ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
      aria-hidden={!isOpen}
    >
      <nav className="page pb-10 pt-6" aria-label="Menu mobile">
        <ol className="border-t border-ink" role="list">
          {NAV_ITEMS[language].map((item, i) => (
            <li key={item.href} className="border-b border-rule">
              <a
                href={item.href}
                onClick={onClose}
                tabIndex={isOpen ? 0 : -1}
                className="focus-ring flex items-baseline gap-4 py-4 font-display text-3xl tracking-tight transition-colors hover:text-accent"
              >
                <span className="font-mono text-xs text-ink-faint">
                  {String(i).padStart(2, "0")}
                </span>
                {item.label}
              </a>
            </li>
          ))}
        </ol>

        <div className="mt-8 flex items-center justify-between text-sm">
          <a href={info.resumeUrl} className="link" tabIndex={isOpen ? 0 : -1}>
            {language === "pt" ? "Baixar currículo (PDF)" : "Download résumé (PDF)"}
          </a>
          <ThemeToggle />
        </div>
      </nav>
    </div>
  );
}
