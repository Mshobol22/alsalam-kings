"use client";

import { useState, type ReactNode } from "react";
import { LanguageProvider } from "@/components/language-context";
import { MobileSheet } from "@/components/mobile-sheet";
import { Sidebar } from "@/components/sidebar";
import { TopBar } from "@/components/top-bar";
import { cn } from "@/lib/utils";

export function ClientLayout({ children }: { children: ReactNode }) {
  const [sheetOpen, setSheetOpen] = useState(false);
  const [sidebarPinned, setSidebarPinned] = useState(false);

  return (
    <LanguageProvider>
      <Sidebar pinned={sidebarPinned} onPinnedChange={setSidebarPinned} />
      <MobileSheet open={sheetOpen} onClose={() => setSheetOpen(false)} />
      {/* Main content: margin matches sidebar (collapsed 3rem, pinned 16rem) */}
      <div
        className={cn(
          "min-h-screen transition-[margin-inline-start] duration-200 ease-out md:ms-12",
          sidebarPinned && "md:ms-64"
        )}
      >
        <TopBar onMenuClick={() => setSheetOpen(true)} />
        {children}
      </div>
    </LanguageProvider>
  );
}
