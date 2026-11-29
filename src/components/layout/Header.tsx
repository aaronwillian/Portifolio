"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { NAV_ITEMS } from "@/lib/constants";
import { personalInfo } from "@/data/personal";
import ThemeToggle from "@/components/ui/ThemeToggle";
import LanguageToggle from "@/components/ui/LanguageToggle";
import MobileMenu from "./MobileMenu";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/context/LanguageContext";

export default function Header() {
  const { language } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  // "Início" não precisa aparecer: o nome já leva ao topo.
  const navItems = NAV_ITEMS[language].filter((item) => item.href !== "#inicio");

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300 print:hidden",
        isScrolled ? "border-b border-rule bg-paper/95 backdrop-blur-sm" : "bg-transparent"
      )}
    >
      <nav
        className="page flex h-16 items-center justify-between"
        aria-label={language === "pt" ? "Navegação principal" : "Main navigation"}
      >
        <Link
          href="/"
          className="focus-ring font-display text-lg font-semibold tracking-tight transition-colors hover:text-accent"
        >
          {personalInfo[language].name}
        </Link>

        <ul className="hidden items-center gap-7 lg:flex" role="list">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="focus-ring text-sm text-ink-soft transition-colors hover:text-accent"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-5">
          <LanguageToggle />
          <span className="hidden sm:inline">
            <ThemeToggle />
          </span>
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="focus-ring text-sm text-ink lg:hidden"
            aria-label={isMobileMenuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen
              ? language === "pt"
                ? "Fechar"
                : "Close"
              : "Menu"}
          </button>
        </div>
      </nav>

      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
    </header>
  );
}
