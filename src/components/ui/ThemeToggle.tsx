"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const { language } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const isDark = mounted && resolvedTheme === "dark";
  const label =
    language === "pt" ? (isDark ? "Claro" : "Escuro") : isDark ? "Light" : "Dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="focus-ring link text-sm text-ink-soft no-underline"
      aria-label={
        language === "pt"
          ? isDark
            ? "Ativar tema claro"
            : "Ativar tema escuro"
          : isDark
            ? "Switch to light theme"
            : "Switch to dark theme"
      }
    >
      {mounted ? label : " "}
    </button>
  );
}
