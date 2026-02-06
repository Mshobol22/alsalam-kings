import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ClientLayout } from "@/components/client-layout";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Al Salam Kings Schools | ASKS — Khartoum, Sudan",
  description:
    "Empowering Sudan's future leaders. British & Sudanese curriculum, Islamic ethos, from Kindergarten to Secondary excellence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
