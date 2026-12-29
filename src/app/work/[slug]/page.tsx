import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  WORK_PROJECTS,
  getNextProject,
  getProjectBySlug,
} from "@/data/projects";
import { ProjectDetailClient } from "@/components/ProjectDetailClient";
import { Footer } from "@/components/Footer";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return WORK_PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found — Nikhil Raut" };
  return {
    title: `${project.title} — Nikhil Raut`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const nextProject = getNextProject(project.slug);

  return (
    <main className="min-h-screen bg-[#F7F7F5]">
      <ProjectDetailClient project={project} nextProject={nextProject} />
      <Footer />
    </main>
  );
}
