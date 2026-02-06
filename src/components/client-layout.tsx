"use client";

import { LanguageProvider } from "@/components/language-context";
import { Navbar } from "@/components/navbar";
import type { ReactNode } from "react";

export function ClientLayout({ children }: { children: ReactNode }) {
  return (
    <LanguageProvider>
      <Navbar />
      {children}
    </LanguageProvider>
  );
}
