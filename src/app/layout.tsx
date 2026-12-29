import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { PreloaderProvider } from "@/components/PreloaderContext";
import { Navbar } from "@/components/Navbar";

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter-tight",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nikhil Raut — Graphic Designer & Web Designer",
  description:
    "Design in Motion. Portfolio of Nikhil Raut, a graphic and web designer crafting meaningful visuals, brand identities, and digital experiences.",
  keywords: [
    "Nikhil Raut",
    "Graphic Designer",
    "Web Designer",
    "Brand Identity",
    "UI/UX Design",
    "Portfolio",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={interTight.variable}>
      <body className="min-h-screen bg-[#F7F7F5] font-sans text-[#17181C] antialiased">
        <PreloaderProvider>
          <SmoothScrollProvider>
            <Navbar />
            {children}
          </SmoothScrollProvider>
        </PreloaderProvider>
      </body>
    </html>
  );
}
