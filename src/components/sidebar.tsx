"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Home,
  ClipboardList,
  GraduationCap,
  Images,
  Phone,
  PanelLeftClose,
  PanelLeft,
} from "lucide-react";
import { useLanguage } from "@/components/language-context";
import { translations } from "@/lib/translations";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { key: "nav_home" as const, href: "/", icon: Home },
  { key: "nav_admissions" as const, href: "/#admissions", icon: ClipboardList },
  { key: "nav_academics" as const, href: "/#academics", icon: GraduationCap },
  { key: "nav_gallery" as const, href: "/#gallery", icon: Images },
  { key: "nav_contact" as const, href: "/#contact", icon: Phone },
] as const;

const SIDEBAR_WIDTH_COLLAPSED = "3rem"; // w-12
const SIDEBAR_WIDTH_EXPANDED = "16rem"; // w-64

type SidebarProps = {
  pinned: boolean;
  onPinnedChange: (pinned: boolean) => void;
};

export function Sidebar({ pinned, onPinnedChange }: SidebarProps) {
  const { language } = useLanguage();
  const pathname = usePathname();
  const t = translations[language];
  const [isHovered, setIsHovered] = useState(false);

  const isOpen = pinned || isHovered;
  const isOverlay = isHovered && !pinned; // peek: overlays content, doesn't push

  return (
    <>
      {/* Invisible hover strip when collapsed — makes it easy to trigger peek */}
      {!pinned && (
        <div
          className="fixed inset-y-0 start-0 z-30 hidden w-4 md:block"
          aria-hidden
          onMouseEnter={() => setIsHovered(true)}
        />
      )}
      <aside
        className={cn(
          "fixed inset-y-0 start-0 z-40 hidden flex-col border-e border-border bg-white shadow-lg transition-[width] duration-200 ease-out md:flex",
          isOverlay && "shadow-xl"
        )}
        style={{
          width: isOpen ? SIDEBAR_WIDTH_EXPANDED : SIDEBAR_WIDTH_COLLAPSED,
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        aria-label="Main navigation"
      >
        <div className="flex h-14 min-w-0 items-center justify-between border-b border-border px-3 sm:h-16">
          <Link
            href="/"
            className={cn(
              "flex items-center gap-2 overflow-hidden font-bold tracking-tight text-primary transition-opacity",
              isOpen ? "opacity-100" : "opacity-90"
            )}
          >
            <span className="shrink-0 text-lg sm:text-xl">
              {isOpen ? "ASKS" : "A"}
            </span>
          </Link>
          {isOpen && (
            <button
              type="button"
              onClick={() => onPinnedChange(!pinned)}
              className="shrink-0 rounded-lg p-1.5 text-muted-foreground transition hover:bg-muted hover:text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              aria-label={pinned ? "Collapse sidebar" : "Pin sidebar open"}
            >
              {pinned ? (
                <PanelLeftClose className="h-5 w-5" />
              ) : (
                <PanelLeft className="h-5 w-5" />
              )}
            </button>
          )}
        </div>
        <nav className="flex flex-1 flex-col gap-1 overflow-hidden p-3">
          {NAV_ITEMS.map(({ key, href, icon: Icon }) => {
            const isActive =
              pathname === "/" ? href === "/" : pathname.startsWith(href);
            return (
              <Link
                key={key}
                href={href}
                onClick={() => {
                  if (isHovered && !pinned) onPinnedChange(true);
                }}
                className={cn(
                  "flex min-w-0 items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground hover:bg-muted"
                )}
              >
                <Icon className="h-5 w-5 shrink-0" aria-hidden />
                {isOpen && (
                  <span className="truncate">{t[key]}</span>
                )}
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}

export function SidebarNavContent({
  onLinkClick,
  className,
}: {
  onLinkClick?: () => void;
  className?: string;
}) {
  const { language } = useLanguage();
  const pathname = usePathname();
  const t = translations[language];

  return (
    <nav className={cn("flex flex-col gap-1", className)}>
      {NAV_ITEMS.map(({ key, href, icon: Icon }) => (
        <Link
          key={key}
          href={href}
          onClick={onLinkClick}
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-foreground transition hover:bg-muted"
        >
          <Icon className="h-5 w-5 shrink-0" aria-hidden />
          {t[key]}
        </Link>
      ))}
    </nav>
  );
}
