import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/nav/Sidebar";
import { MobileNav } from "@/components/nav/MobileNav";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const sourceSerif = Source_Serif_4({ subsets: ["latin"], variable: "--font-source-serif", display: "swap" });

export const metadata: Metadata = {
  title: {
    default: "Abler AI Hub",
    template: "%s · Abler AI Hub",
  },
  description: "Become an AI-native investment professional. Abler Nordic's internal AI enablement platform.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${sourceSerif.variable}`}>
      <body className="min-h-screen bg-sand-50">
        <div className="flex min-h-screen flex-col md:flex-row">
          <Sidebar />
          <div className="flex min-w-0 flex-1 flex-col">
            <MobileNav />
            <main className="flex-1 px-4 py-6 md:px-10 md:py-8">
              <div className="mx-auto w-full max-w-6xl">{children}</div>
            </main>
            <footer className="border-t border-ink-100 px-4 py-6 text-xs text-ink-400 md:px-10">
              Abler AI Hub — internal platform for Abler Nordic. Synthetic examples only. No
              confidential investment data is stored in this application.{" "}
              <a href="/responsible-ai" className="underline hover:text-ink-600">
                Responsible AI Center
              </a>
            </footer>
          </div>
        </div>
      </body>
    </html>
  );
}
