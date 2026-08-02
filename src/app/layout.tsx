import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Antview Technologies | World-Class Software Engineering",
  description: "Antview Technologies is an elite software engineering company capable of delivering multi-million dollar digital products.",
  keywords: ["Software Engineering", "AI", "Cloud", "Next.js", "Enterprise"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${geistSans.variable} ${geistMono.variable} antialiased selection:bg-brand-electric/30 selection:text-white scroll-smooth`}>
      <body className="min-h-screen bg-[#050505] text-foreground noise-bg overflow-x-hidden flex flex-col font-sans">
        {children}
      </body>
    </html>
  );
}
