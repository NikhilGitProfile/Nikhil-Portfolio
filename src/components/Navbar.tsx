"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NRLogo } from "./NRLogo";
import { NAV_LINKS } from "@/data/portfolio";
import { usePreloader } from "./PreloaderContext";

export function Navbar() {
  const pathname = usePathname();
  const { phase, contentReady } = usePreloader();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isHiddenDuringPreloader = pathname === "/" && phase === "playing";

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 sm:pt-5 pointer-events-none">
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full px-3 py-2 sm:px-4 transition-[transform,opacity] duration-500 ease-out border ${
          isHiddenDuringPreloader
            ? "pointer-events-none opacity-0 -translate-y-8"
            : "pointer-events-auto opacity-100 translate-y-0"
        } ${
          scrolled
            ? "bg-white/95 md:bg-white/75 md:backdrop-blur-md border-black/10 shadow-[0_12px_36px_rgba(23,24,28,0.09)]"
            : "bg-white/92 md:bg-white/62 md:backdrop-blur-md border-black/8 shadow-[0_8px_28px_rgba(23,24,28,0.05)]"
        }`}
      >
        {/* NR Logo */}
        <Link
          href="/"
          prefetch={contentReady ? undefined : false}
          className="group flex items-center gap-2.5 rounded-full pr-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC914]"
          aria-label="Nikhil Raut — Home"
        >
          <span className="transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3">
            <NRLogo className="h-9 w-9 sm:h-10 sm:w-10" variant="dark" />
          </span>
          <span className="hidden sm:inline text-sm font-bold tracking-tight text-[#17181C]">
            Nikhil Raut
          </span>
        </Link>

        {/* Desktop Links */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname?.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                prefetch={contentReady ? undefined : false}
                className={`relative rounded-full px-4 py-2 text-sm font-medium tracking-[-0.01em] transition-[transform,opacity] duration-200 hover:-translate-y-0.5 ${
                  active
                    ? "bg-[#17181C] text-white"
                    : "text-[#17181C]/75 hover:bg-black/5 hover:text-[#17181C]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right CTA & Mobile Menu Toggle */}
        <div className="flex items-center gap-2">
          <Link
            href="/work"
            prefetch={contentReady ? undefined : false}
            className="group hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#FFC914] px-5 py-2.5 text-sm font-semibold text-[#17181C] shadow-[0_4px_14px_rgba(255,201,20,0.35)] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
          >
            <span>View My Work</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-full bg-[#17181C] text-white transition-transform duration-200 active:scale-95"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Panel (no heavy blur on mobile) */}
      <div
        className={`md:hidden mx-auto mt-2 max-w-6xl rounded-3xl border border-black/10 bg-white p-4 shadow-[0_18px_40px_rgba(23,24,28,0.12)] transition-[transform,opacity] duration-300 origin-top ${
          menuOpen
            ? "pointer-events-auto opacity-100 translate-y-0 scale-100"
            : "pointer-events-none opacity-0 -translate-y-2 scale-[0.97]"
        }`}
        aria-hidden={!menuOpen}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname?.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                prefetch={contentReady ? undefined : false}
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => setMenuOpen(false)}
                className={`rounded-2xl px-4 py-3 text-base font-semibold tracking-tight transition-transform duration-150 active:scale-[0.99] ${
                  active
                    ? "bg-[#17181C] text-white"
                    : "text-[#17181C] hover:bg-[#F7F7F5]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/work"
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => setMenuOpen(false)}
            className="mt-2 flex items-center justify-center gap-2 rounded-full bg-[#FFC914] px-5 py-3 text-base font-semibold text-[#17181C]"
          >
            View My Work
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </nav>
      </div>
    </header>
  );
}
