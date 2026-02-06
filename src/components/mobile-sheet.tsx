"use client";

import { useEffect } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { SidebarNavContent } from "@/components/sidebar";
import { cn } from "@/lib/utils";

type MobileSheetProps = {
  open: boolean;
  onClose: () => void;
};

export function MobileSheet({ open, onClose }: MobileSheetProps) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) {
      window.addEventListener("keydown", handleEscape);
      return () => window.removeEventListener("keydown", handleEscape);
    }
  }, [open, onClose]);

  return (
    <>
      {/* Backdrop */}
      <div
        role="presentation"
        aria-hidden
        className={cn(
          "fixed inset-0 z-50 bg-black/50 transition-opacity md:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={onClose}
      />
      {/* Drawer — slides from start (left in LTR, right in RTL) */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={cn(
          "fixed inset-y-0 z-50 w-72 max-w-[85vw] border-e border-border bg-white shadow-xl transition-transform duration-300 ease-out md:hidden",
          "start-0",
          open ? "translate-x-0" : "-translate-x-full rtl:translate-x-full"
        )}
      >
        <div className="flex h-14 items-center justify-between border-b border-border px-4 sm:h-16">
          <Link
            href="/"
            onClick={onClose}
            className="text-lg font-bold tracking-tight text-primary"
          >
            ASKS
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-foreground hover:bg-muted focus:outline-none focus:ring-2 focus:ring-primary"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="p-4">
          <SidebarNavContent onLinkClick={onClose} />
        </div>
      </div>
    </>
  );
}
