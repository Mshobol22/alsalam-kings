"use client";

import Link from "next/link";
import { useLanguage } from "@/components/language-context";

export function Navbar() {
  const { language, setLanguage } = useLanguage();

  return (
    <header
      className="sticky top-0 z-50 w-full border-b border-border bg-white shadow-sm"
      role="banner"
    >
      <nav
        className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:h-16 sm:px-6 md:px-8"
        aria-label="Main navigation"
      >
        <Link
          href="/"
          className="text-xl font-bold tracking-tight text-primary sm:text-2xl"
        >
          ASKS
        </Link>
        <button
          type="button"
          onClick={() => setLanguage(language === "en" ? "ar" : "en")}
          className="rounded-lg border border-primary/30 bg-white px-4 py-2 text-sm font-medium text-primary transition hover:bg-primary/5 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          aria-label={language === "en" ? "Switch to Arabic" : "Switch to English"}
        >
          {language === "en" ? "العربية" : "English"}
        </button>
      </nav>
    </header>
  );
}
