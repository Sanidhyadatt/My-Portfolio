import type { Metadata } from "next";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";
import CustomCursor from "@/components/CustomCursor";
import SprinkleBackground from "@/components/SprinkleBackground";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: "Sanidhya Datt | AI Engineer & Agentic Systems Architect",
  description: "Portfolio of Sanidhya Datt, AI Engineer specializing in autonomous multi-agent systems, machine learning pipelines, and technical storytelling.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn("h-full antialiased dark", "font-sans", geist.variable)}
    >
      <body className="min-h-full flex flex-col bg-bg text-fg">
        <CustomCursor />
        <SprinkleBackground />
        <LenisProvider>
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
