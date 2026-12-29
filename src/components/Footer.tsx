"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { NRLogo } from "./NRLogo";
import { NAV_LINKS, PORTFOLIO_EMAIL } from "@/data/portfolio";

export function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PORTFOLIO_EMAIL}`;
    }
  };

  return (
    <footer className="bg-[#F7F7F5] pt-6">
      <div className="rounded-t-[40px] sm:rounded-t-[56px] bg-[#17181C] px-6 py-16 text-white sm:px-12 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <NRLogo className="h-11 w-11" variant="yellow" />
                <div>
                  <p className="text-base font-bold tracking-tight text-white">
                    Nikhil Raut
                  </p>
                  <p className="text-xs font-medium text-white/60">
                    Graphic Designer &amp; Web Designer
                  </p>
                </div>
              </div>

              <h2 className="max-w-xl text-[clamp(2rem,4.6vw,3.6rem)] font-bold leading-[1.03] tracking-[-0.04em]">
                Ready to bring your next{" "}
                <span className="text-[#FFC914]">idea to life?</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PORTFOLIO_EMAIL}`}
                className="group inline-flex items-center gap-2 rounded-full bg-[#FFC914] px-6 py-3.5 text-sm font-bold text-[#17181C] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
              >
                <Mail className="h-4 w-4" />
                <span>{PORTFOLIO_EMAIL}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-5 py-3.5 text-sm font-semibold text-white transition-transform duration-200 hover:scale-[1.03] hover:bg-white/14 active:scale-[0.98]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#FFC914]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Copy email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-white/12 pt-8 sm:flex-row sm:items-center">
            <nav aria-label="Footer navigation" className="flex flex-wrap gap-5">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-white/65 transition-opacity duration-200 hover:opacity-100 hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <p className="text-xs font-medium text-white/45">
              © {new Date().getFullYear()} Nikhil Raut. Design in Motion.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
