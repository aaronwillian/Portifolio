"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function LanguageToggle() {
  const { language, toggleLanguage } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      className="focus-ring font-mono text-xs uppercase tracking-[0.14em] text-ink-soft transition-colors hover:text-accent"
      aria-label={language === "pt" ? "Switch to English" : "Mudar para Português"}
    >
      <span className={language === "pt" ? "text-ink" : ""}>PT</span>
      <span className="mx-1 text-ink-faint">/</span>
      <span className={language === "en" ? "text-ink" : ""}>EN</span>
    </button>
  );
}
