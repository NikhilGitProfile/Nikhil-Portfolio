import React from "react";
import Link from "next/link";
import { ArrowLeft, Mail, Sparkles } from "lucide-react";
import { NRLogo } from "./NRLogo";
import { PORTFOLIO_EMAIL } from "@/data/portfolio";

interface ComingSoonPageProps {
  sectionName: string;
  description: string;
}

export function ComingSoonPage({
  sectionName,
  description,
}: ComingSoonPageProps) {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#F7F7F5] px-6 pt-28 pb-16">
      {/* Subtle static ambient accents */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#FFC914]/25 md:blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#17181C]/8 md:blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center rounded-[36px] border border-black/8 bg-white p-10 text-center shadow-[0_24px_60px_rgba(23,24,28,0.07)] sm:p-14">
        <NRLogo className="mb-6 h-12 w-12" variant="yellow" />

        <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#17181C] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#FFC914]">
          <Sparkles className="h-3.5 w-3.5" />
          <span>{sectionName}</span>
        </div>

        <h1 className="text-5xl font-bold tracking-[-0.04em] text-[#17181C] sm:text-6xl">
          Coming soon
        </h1>

        <p className="mt-4 max-w-md text-base leading-relaxed text-[#6E717A] sm:text-lg">
          {description}
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#17181C] px-6 py-3 text-sm font-semibold text-white transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
          <a
            href={`mailto:${PORTFOLIO_EMAIL}`}
            className="inline-flex items-center gap-2 rounded-full bg-[#FFC914] px-6 py-3 text-sm font-semibold text-[#17181C] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
          >
            <Mail className="h-4 w-4" />
            <span>{PORTFOLIO_EMAIL}</span>
          </a>
        </div>
      </div>
    </main>
  );
}
