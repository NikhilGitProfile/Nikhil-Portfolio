import type { Metadata } from "next";
import { WorkGalleryClient } from "@/components/WorkGalleryClient";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "My Work — Nikhil Raut",
  description:
    "Selected branding, web design, print, and motion design projects by Nikhil Raut.",
};

export default function WorkPage() {
  return (
    <main className="min-h-screen bg-[#F7F7F5]">
      <WorkGalleryClient />
      <Footer />
    </main>
  );
}
