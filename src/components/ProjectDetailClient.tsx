"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import type { WorkProject } from "@/data/projects";
import { WorkImage } from "./WorkImage";

gsap.registerPlugin(ScrollTrigger);

interface ProjectDetailClientProps {
  project: WorkProject;
  nextProject: WorkProject;
}

export function ProjectDetailClient({
  project,
  nextProject,
}: ProjectDetailClientProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set("[data-detail-load], [data-detail-scroll]", {
          opacity: 1,
          y: 0,
          clearProps: "transform",
        });
        return;
      }

      gsap.fromTo(
        "[data-detail-load]",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
        }
      );

      gsap.utils.toArray<HTMLElement>("[data-detail-scroll]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.68,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          }
        );
      });
    }, root);

    return () => ctx.revert();
  }, [project.slug]);

  return (
    <div ref={rootRef} className="mx-auto max-w-6xl px-6 pt-32 pb-20 sm:pt-36 sm:pb-28">
      {/* Back Link */}
      <div data-detail-load>
        <Link
          href="/work"
          className="group inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-semibold text-[#17181C] shadow-[0_6px_18px_rgba(23,24,28,0.04)] transition-transform duration-200 hover:-translate-x-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC914]"
        >
          <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
          <span>Back to My Work</span>
        </Link>
      </div>

      {/* Header */}
      <header className="mt-8 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <div className="max-w-3xl">
          <div data-detail-load className="mb-5 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-black/8 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#17181C]">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: project.accent }}
              />
              {project.category}
            </span>
            <span className="rounded-full bg-[#17181C]/8 px-3.5 py-1.5 text-xs font-semibold text-[#17181C]">
              {project.year}
            </span>
            {project.isSample && (
              <span className="rounded-full bg-[#17181C] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#FFC914]">
                Sample
              </span>
            )}
          </div>

          <h1
            data-detail-load
            className="text-[clamp(2.6rem,6.4vw,5rem)] font-bold leading-[0.98] tracking-[-0.042em] text-[#17181C]"
          >
            {project.title}
          </h1>

          <p
            data-detail-load
            className="mt-4 max-w-2xl text-lg leading-relaxed text-[#6E717A] sm:text-xl"
          >
            {project.summary}
          </p>
        </div>

        <div data-detail-load className="shrink-0">
          <Link
            href={`/contact?project=${project.slug}`}
            className="group inline-flex items-center gap-2.5 rounded-full bg-[#FFC914] px-7 py-4 text-sm font-bold text-[#17181C] shadow-[0_12px_28px_rgba(255,201,20,0.34)] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] sm:text-base focus:outline-none focus-visible:ring-2 focus-visible:ring-[#17181C]"
          >
            <span>I want something like this</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </header>

      {/* Large Hero Image */}
      <div data-detail-load className="mt-10 sm:mt-12">
        <WorkImage
          src={project.coverImage}
          alt={project.coverAlt}
          accent={project.accent}
          fallbackLabel={project.title}
          priority={true}
          className="aspect-[16/10] w-full rounded-[32px] border border-black/8 shadow-[0_24px_60px_rgba(23,24,28,0.09)]"
        />
      </div>

      {/* Overview / Deliverables / Tools */}
      <section
        data-detail-scroll
        aria-label="Project overview"
        className="mt-16 grid grid-cols-1 gap-10 lg:mt-20 lg:grid-cols-12"
      >
        <div className="lg:col-span-7">
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8E919A]">
            Overview
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[#17181C] sm:text-[21px] sm:leading-[1.55]">
            {project.overview}
          </p>
        </div>

        <div className="space-y-8 rounded-[28px] border border-black/8 bg-white p-7 shadow-[0_14px_36px_rgba(23,24,28,0.05)] lg:col-span-5">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8E919A]">
              What Was Done
            </h2>
            <ul className="mt-4 space-y-3">
              {project.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[15px] font-medium text-[#17181C]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FFC914]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-black/8 pt-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8E919A]">
              Tools Used
            </h2>
            <div className="mt-3.5 flex flex-wrap gap-2">
              {project.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full bg-[#F7F7F5] px-4 py-1.5 text-xs font-semibold text-[#17181C] border border-black/6"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section data-detail-scroll aria-label="Project gallery" className="mt-16 lg:mt-20">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8E919A]">
            Gallery
          </h2>
          <span className="text-xs font-semibold text-[#8E919A]">
            {project.gallery.length} frames
          </span>
        </div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {project.gallery.map((item, idx) => (
            <figure
              key={`${project.slug}-g-${idx}`}
              className="group overflow-hidden rounded-[28px] border border-black/8 bg-white shadow-[0_14px_36px_rgba(23,24,28,0.06)]"
            >
              <WorkImage
                src={item.src}
                alt={item.alt}
                accent={project.accent}
                fallbackLabel={project.title}
                className="aspect-[4/3] w-full"
                imgClassName={`${item.imgClassName ?? ""} group-hover:scale-[1.05]`}
              />
              {item.caption && (
                <figcaption className="px-6 py-4 text-sm text-[#6E717A]">
                  {item.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section
        data-detail-scroll
        className="mt-16 rounded-[32px] bg-[#FFC914] p-8 sm:p-12 flex flex-col gap-6 md:flex-row md:items-center md:justify-between shadow-[0_20px_50px_rgba(255,201,20,0.28)]"
      >
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#17181C]/70">
            Start a project
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-[-0.035em] text-[#17181C] sm:text-4xl">
            Like the direction of {project.title}?
          </h2>
        </div>

        <Link
          href={`/contact?project=${project.slug}`}
          className="group inline-flex w-fit items-center gap-2.5 rounded-full bg-[#17181C] px-7 py-4 text-sm font-bold text-white transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] sm:text-base focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <span>I want something like this</span>
          <ArrowRight className="h-4 w-4 text-[#FFC914] transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </section>

      {/* Next Project Card */}
      <section data-detail-scroll aria-label="Next project" className="mt-16 lg:mt-20">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#8E919A]">
          Next Project
        </p>

        <Link
          href={`/work/${nextProject.slug}`}
          className="group flex flex-col overflow-hidden rounded-[32px] border border-black/8 bg-white shadow-[0_18px_48px_rgba(23,24,28,0.07)] transition-transform duration-300 ease-out hover:-translate-y-1.5 sm:flex-row sm:items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC914]"
        >
          <WorkImage
            src={nextProject.coverImage}
            alt={nextProject.coverAlt}
            accent={nextProject.accent}
            fallbackLabel={nextProject.title}
            className="aspect-[4/3] w-full sm:w-[300px] sm:shrink-0"
            imgClassName="group-hover:scale-[1.06]"
          />

          <div className="flex flex-1 items-center justify-between gap-6 p-7 sm:p-10">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F7F5] px-3 py-1 text-xs font-semibold text-[#17181C]">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: nextProject.accent }}
                />
                {nextProject.category}
              </span>
              <h3 className="mt-3 text-3xl font-bold tracking-[-0.035em] text-[#17181C] sm:text-4xl">
                {nextProject.title}
              </h3>
              <p className="mt-1.5 text-sm text-[#6E717A] sm:text-base">
                {nextProject.summary}
              </p>
            </div>

            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#17181C] text-white transition-transform duration-300 ease-out group-hover:scale-105 group-hover:bg-[#FFC914] group-hover:text-[#17181C]">
              <ArrowRight className="h-6 w-6 transition-transform duration-200 group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
      </section>
    </div>
  );
}
