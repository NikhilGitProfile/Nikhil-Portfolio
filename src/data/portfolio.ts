export interface ProjectCardData {
  id: string;
  title: string;
  category: string;
  year: string;
  image: string;
  accent: string;
  alt: string;
  showOnMobile: boolean;
}

export const PORTFOLIO_EMAIL = "rautn3653@gmail.com";

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "My Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
] as const;

export const PROJECT_CARDS: ProjectCardData[] = [
  {
    id: "solis-identity",
    title: "Solis Identity",
    category: "Brand Design",
    year: "2026",
    image: "/images/card-01-brand-poster.jpg",
    accent: "#FFC914",
    alt: "Solis bold geometric brand identity poster mockup",
    showOnMobile: true,
  },
  {
    id: "kroma-editorial",
    title: "Kroma Monograph",
    category: "Editorial",
    year: "2026",
    image: "/images/card-02-editorial-book.jpg",
    accent: "#FF6B57",
    alt: "Kroma open art book and color swatch editorial layout",
    showOnMobile: true,
  },
  {
    id: "verve-packaging",
    title: "Verve Botanics",
    category: "Packaging",
    year: "2025",
    image: "/images/card-03-packaging.jpg",
    accent: "#2D9B78",
    alt: "Verve minimalist ceramic and paper packaging box system",
    showOnMobile: true,
  },
  {
    id: "pulse-mobile",
    title: "Pulse Studio App",
    category: "UI / UX Design",
    year: "2026",
    image: "/images/card-04-mobile-ui.jpg",
    accent: "#6366F1",
    alt: "Pulse dark-mode mobile creative app interface showcase",
    showOnMobile: true,
  },
  {
    id: "novaa-web",
    title: "Novaa Landing",
    category: "Web Design",
    year: "2026",
    image: "/images/card-05-web-design.jpg",
    accent: "#F97316",
    alt: "Novaa creative portfolio landing page browser showcase",
    showOnMobile: true,
  },
  {
    id: "bauhaus-expo",
    title: "Form & Rhythm",
    category: "Exhibition Print",
    year: "2025",
    image: "/images/card-06-bauhaus-print.jpg",
    accent: "#166534",
    alt: "Form and Rhythm contemporary Bauhaus exhibition print",
    showOnMobile: false,
  },
  {
    id: "orbit-vinyl",
    title: "Orbit Sessions",
    category: "Art Direction",
    year: "2025",
    image: "/images/card-07-album-cover.jpg",
    accent: "#3B82F6",
    alt: "Orbit Sessions 3D sculptural vinyl album artwork",
    showOnMobile: false,
  },
  {
    id: "kinetic-reel",
    title: "Kinetic Study 08",
    category: "Motion Design",
    year: "2026",
    image: "/images/card-08-motion-frame.jpg",
    accent: "#06B6D4",
    alt: "Kinetic Study translucent glass ribbons motion frame",
    showOnMobile: false,
  },
];

export const PROCESS_NOTES = [
  {
    step: "01",
    title: "Understand",
    description:
      "Every strong design starts with listening — uncovering goals, audience, context, and what genuinely makes the brand stand apart.",
    bg: "#FFC914",
    ink: "#17181C",
    badgeBg: "#17181C",
    badgeInk: "#FFC914",
    rotate: -4,
    offsetY: 0,
  },
  {
    step: "02",
    title: "Sketch",
    description:
      "Rapid explorations on paper and frames. Testing structure, hierarchy, typography, and bold directions before polishing a single pixel.",
    bg: "#FFFFFF",
    ink: "#17181C",
    badgeBg: "#FFC914",
    badgeInk: "#17181C",
    rotate: 2.5,
    offsetY: 28,
  },
  {
    step: "03",
    title: "Design",
    description:
      "Crafting sharp visual systems, cohesive components, responsive web layouts, and intentional motion built around clarity and character.",
    bg: "#17181C",
    ink: "#FFFFFF",
    badgeBg: "#FFC914",
    badgeInk: "#17181C",
    rotate: -2,
    offsetY: 8,
  },
  {
    step: "04",
    title: "Deliver",
    description:
      "Polished handoff, production-ready assets, responsive QA, and launch support so the work performs seamlessly in the real world.",
    bg: "#FFF3BF",
    ink: "#17181C",
    badgeBg: "#17181C",
    badgeInk: "#FFFFFF",
    rotate: 3.5,
    offsetY: 36,
  },
] as const;

export const NARRATIVE_TEXT =
  "Crafting meaningful visuals. Nikhil Raut is a graphic and web designer who brings brands, stories and ideas to life through art, design and technology.";

export const NARRATIVE_STICKERS = [
  { id: "s1", label: "Brand Identity", bg: "#FFC914", ink: "#17181C", top: "24%", left: "14%", rotate: -6, depth: 0.55, mobile: true },
  { id: "s2", label: "Web Design", bg: "#FFFFFF", ink: "#17181C", top: "71%", left: "20%", rotate: 4, depth: 0.85, mobile: true },
  { id: "s3", label: "UI Systems", bg: "#3B82F6", ink: "#FFFFFF", top: "25%", left: "38%", rotate: 5, depth: 0.65, mobile: false },
  { id: "s4", label: "Typography", bg: "#FF6B57", ink: "#FFFFFF", top: "72%", left: "46%", rotate: -4, depth: 0.9, mobile: true },
  { id: "s5", label: "Motion", bg: "#FFC914", ink: "#17181C", top: "23%", left: "62%", rotate: -5, depth: 0.6, mobile: false },
  { id: "s6", label: "Art Direction", bg: "#262830", ink: "#FFFFFF", top: "70%", left: "68%", rotate: 4, depth: 0.8, mobile: false },
  { id: "s7", label: "Visual Stories", bg: "#FFFFFF", ink: "#17181C", top: "26%", left: "79%", rotate: 6, depth: 0.5, mobile: false },
  { id: "s8", label: "NR ©26", bg: "#2D9B78", ink: "#FFFFFF", top: "72%", left: "82%", rotate: -4, depth: 0.75, mobile: false },
] as const;
