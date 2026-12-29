"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { WorkProject } from "@/data/projects";
import { WorkImage } from "./WorkImage";

interface WorkProjectCardProps {
  project: WorkProject;
  priority?: boolean;
}

/**
 * Rounded 2-column project card for /work.
 * Uses separate sibling links (never nested <a> inside <a>) for valid HTML & accessibility.
 */
export function WorkProjectCard({ project, priority = false }: WorkProjectCardProps) {
  return (
    <article
      data-flip-card={project.slug}
      className="group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-black/8 bg-white shadow-[0_14px_40px_rgba(23,24,28,0.06)] transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_24px_56px_rgba(23,24,28,0.12)] will-change-transform"
    >
      {/* Clickable Cover Image */}
      <Link
        href={`/work/${project.slug}`}
        className="relative block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC914] focus-visible:ring-inset"
        aria-label={`View project: ${project.title}`}
      >
        <WorkImage
          src={project.coverImage}
          alt={project.coverAlt}
          accent={project.accent}
          fallbackLabel={project.title}
          priority={priority}
          className="aspect-[4/3] w-full"
          imgClassName="group-hover:scale-[1.06]"
        />

        {/* Subtle corner badges */}
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-1 text-xs font-semibold text-[#17181C] shadow-sm">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: project.accent }}
            />
            {project.category}
          </span>

          {project.isSample && (
            <span className="rounded-full bg-[#17181C]/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#FFC914] shadow-sm">
              Sample
            </span>
          )}
        </div>
      </Link>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <div className="flex items-start justify-between gap-4">
            <Link
              href={`/work/${project.slug}`}
              className="group/title focus:outline-none focus-visible:underline"
            >
              <h2 className="text-2xl font-bold tracking-[-0.03em] text-[#17181C] transition-opacity duration-200 group-hover/title:opacity-75 sm:text-[26px]">
                {project.title}
              </h2>
            </Link>
            <span className="shrink-0 pt-1 text-xs font-semibold tracking-[0.06em] text-[#8E919A]">
              {project.year}
            </span>
          </div>

          <p className="mt-2.5 text-[15px] leading-relaxed text-[#6E717A]">
            {project.summary}
          </p>
        </div>

        {/* Action Row: "I want something like this" slides slightly on card hover */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-black/6 pt-5">
          <Link
            href={`/contact?project=${project.slug}`}
            className="group/cta inline-flex items-center gap-2 rounded-full bg-[#17181C] px-4 py-2.5 text-xs font-semibold text-white transition-transform duration-300 ease-out group-hover:translate-x-1 hover:scale-[1.03] active:scale-[0.97] sm:px-5 sm:text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC914]"
          >
            <span>I want something like this</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#FFC914] transition-transform duration-200 group-hover/cta:translate-x-0.5" />
          </Link>

          <Link
            href={`/work/${project.slug}`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-[#F7F7F5] text-[#17181C] transition-transform duration-300 ease-out group-hover:scale-105 group-hover:bg-[#FFC914] group-hover:border-[#FFC914] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC914]"
            aria-label={`Open ${project.title} case study`}
          >
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
