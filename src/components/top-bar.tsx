"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { useLanguage } from "@/components/language-context";
import { translations } from "@/lib/translations";
import { cn } from "@/lib/utils";

type TopBarProps = {
  onMenuClick: () => void;
};

export function TopBar({ onMenuClick }: TopBarProps) {
  const { language, setLanguage } = useLanguage();
  const t = translations[language];

  return (
    <header
      className="sticky top-0 z-30 flex h-14 w-full items-center justify-between border-b border-border bg-white/95 px-4 shadow-sm backdrop-blur sm:h-16 sm:px-6 md:px-8"
      role="banner"
    >
      {/* Left: Hamburger (mobile only) + Logo (visible when sidebar hidden) */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="rounded-lg p-2 text-foreground hover:bg-muted focus:outline-none focus:ring-2 focus:ring-primary md:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-6 w-6" />
        </button>
        <Link
          href="/"
          className="text-xl font-bold tracking-tight text-primary sm:text-2xl md:hidden"
        >
          ASKS
        </Link>
      </div>

      {/* Right: Language Toggle + Login */}
      <div className="flex items-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={() => setLanguage(language === "en" ? "ar" : "en")}
          className="rounded-lg border border-primary/30 bg-white px-3 py-2 text-sm font-medium text-primary transition hover:bg-primary/5 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 sm:px-4"
          aria-label={language === "en" ? "Switch to Arabic" : "Switch to English"}
        >
          {language === "en" ? t.lang_switch_ar : t.lang_switch_en}
        </button>
        <Link
          href="#login"
          className={cn(
            "inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-sm transition hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 sm:px-5"
          )}
        >
          {t.login}
        </Link>
      </div>
    </header>
  );
}
