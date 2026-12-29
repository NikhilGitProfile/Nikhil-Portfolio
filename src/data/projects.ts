export type ProjectCategory =
  | "Branding"
  | "Web Design"
  | "Print"
  | "Social & Motion";

export const WORK_CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "Branding",
  "Web Design",
  "Print",
  "Social & Motion",
];

export interface ProjectGalleryItem {
  src: string;
  alt: string;
  caption?: string;
  imgClassName?: string;
}

export interface WorkProject {
  slug: string;
  title: string;
  category: ProjectCategory;
  year: string;
  isSample: boolean;
  coverImage: string;
  coverAlt: string;
  accent: string;
  summary: string;
  overview: string;
  deliverables: string[];
  tools: string[];
  gallery: ProjectGalleryItem[];
}

/**
 * Single source of truth for all portfolio projects shown on /work and /work/[slug].
 * To add or replace with real projects later, simply edit this array.
 */
export const WORK_PROJECTS: WorkProject[] = [
  {
    slug: "solis-identity",
    title: "Solis Identity",
    category: "Branding",
    year: "2026",
    isSample: true,
    coverImage: "/images/work/solis-stationery.jpg",
    coverAlt: "Solis Identity minimalist stationery set with yellow and cobalt accents",
    accent: "#FFC914",
    summary: "Modular geometric brand system and tactile stationery suite.",
    overview:
      "Solis needed a confident, playful identity that reads cleanly across print posters, business collateral, and digital touchpoints. Built on bold primary geometry and tight grotesque typography, the visual system balances warmth with Swiss precision.",
    deliverables: [
      "Primary logo mark & monogram system",
      "Color palette & typographic hierarchy",
      "Print poster & stationery templates",
      "Brand usage guidelines PDF",
    ],
    tools: ["Illustrator", "Figma", "InDesign", "Photoshop"],
    gallery: [
      {
        src: "/images/card-01-brand-poster.jpg",
        alt: "Solis geometric brand poster composition",
        caption: "Launch poster exploration exploring primary geometric balance.",
      },
      {
        src: "/images/work/solis-stationery.jpg",
        alt: "Solis stationery flat-lay mockup",
        caption: "Tactile print collateral with uncoated cream stock and yellow accents.",
      },
    ],
  },
  {
    slug: "verve-botanics",
    title: "Verve Botanics",
    category: "Branding",
    year: "2025",
    isSample: true,
    coverImage: "/images/card-03-packaging.jpg",
    coverAlt: "Verve Botanics matte ceramic bottles and yellow-accent packaging boxes",
    accent: "#2D9B78",
    summary: "Calm ceramic vessels and color-blocked packaging system.",
    overview:
      "Verve Botanics wanted shelf-ready packaging that feels architectural yet approachable. Using matte uncoated paperboard, crisp black bands, and a single warm yellow cap accent, each SKU connects into one unmistakable product family.",
    deliverables: [
      "Packaging visual architecture",
      "Bottle, jar & outer carton dielines",
      "Color-blocking system across SKUs",
      "Art direction for studio product shots",
    ],
    tools: ["Illustrator", "Photoshop", "Figma", "Dimension"],
    gallery: [
      {
        src: "/images/card-03-packaging.jpg",
        alt: "Verve ceramic bottle and paperboard box on stone plinth",
        caption: "Primary hero bottle pairing matte ceramic with mustard yellow cap.",
        imgClassName: "object-top",
      },
      {
        src: "/images/card-03-packaging.jpg",
        alt: "Macro detail of Verve jar and textured stone pedestal",
        caption: "Detail study highlighting uncoated grain, black banding, and stoneware finish.",
        imgClassName: "object-bottom scale-[1.28]",
      },
    ],
  },
  {
    slug: "novaa-landing",
    title: "Novaa Landing",
    category: "Web Design",
    year: "2026",
    isSample: true,
    coverImage: "/images/card-05-web-design.jpg",
    coverAlt: "Novaa portfolio website displayed inside an angled glass browser frame",
    accent: "#F97316",
    summary: "Bold creative agency web experience built for clarity and speed.",
    overview:
      "Designed as a fast, editorial-first digital flagship, Novaa pairs strong charcoal hero framing with crisp off-white rounded cards and high-contrast yellow CTAs. Every block guides visitors smoothly from headline to selected work.",
    deliverables: [
      "Responsive desktop & mobile UI design",
      "Component library & design tokens",
      "Interactive hover & scroll choreography spec",
      "Developer-ready Figma handoff",
    ],
    tools: ["Figma", "Next.js", "Tailwind CSS", "GSAP"],
    gallery: [
      {
        src: "/images/card-05-web-design.jpg",
        alt: "Novaa angled browser landing page hero section",
        caption: "Hero band framing with high-contrast CTA and balanced visual weight.",
        imgClassName: "object-top",
      },
      {
        src: "/images/card-05-web-design.jpg",
        alt: "Novaa card grid close-up view",
        caption: "Detail crop showcasing rounded content cards and clean grid spacing.",
        imgClassName: "object-bottom scale-[1.22]",
      },
    ],
  },
  {
    slug: "pulse-studio-app",
    title: "Pulse Studio App",
    category: "Web Design",
    year: "2026",
    isSample: true,
    coverImage: "/images/card-04-mobile-ui.jpg",
    coverAlt: "Pulse dark-mode mobile creative app UI showcase",
    accent: "#6366F1",
    summary: "Dark-mode creative workflow interface with crisp yellow focus cues.",
    overview:
      "Pulse helps small creative teams track milestones without visual clutter. The dark charcoal canvas reduces glare during late studio sessions, while surgical marigold accents highlight active tasks, progress rings, and primary actions.",
    deliverables: [
      "Information architecture & user flows",
      "Dark-mode UI kit & icon set",
      "Data visualization ring components",
      "Clickable mobile prototype",
    ],
    tools: ["Figma", "After Effects", "Framer", "Illustrator"],
    gallery: [
      {
        src: "/images/card-04-mobile-ui.jpg",
        alt: "Pulse dark-mode mobile UI dashboard view",
        caption: "Dashboard overview highlighting modular glass cards and progress.",
        imgClassName: "object-center",
      },
      {
        src: "/images/card-04-mobile-ui.jpg",
        alt: "Close-up of Pulse yellow highlight cards and toggles",
        caption: "Component zoom illustrating focus rings, contrast, and tactile states.",
        imgClassName: "object-[60%_48%] scale-[1.35]",
      },
    ],
  },
  {
    slug: "kroma-monograph",
    title: "Kroma Monograph",
    category: "Print",
    year: "2026",
    isSample: true,
    coverImage: "/images/card-02-editorial-book.jpg",
    coverAlt: "Kroma Monograph editorial open book spread and color swatch cards",
    accent: "#FF6B57",
    summary: "Swiss-grid art book and tactile color swatch companion deck.",
    overview:
      "Kroma Monograph celebrates modular form through generous margins, uncoated matte paper, and vivid geometric plate pairings. Designed as a collector's study guide, it includes detachable swatch cards calibrated to the book's core palette.",
    deliverables: [
      "Grid system & editorial layout direction",
      "48-page spread pacing & typography",
      "Companion color swatch card set",
      "Print-ready CMYK prepress package",
    ],
    tools: ["InDesign", "Illustrator", "Photoshop"],
    gallery: [
      {
        src: "/images/card-02-editorial-book.jpg",
        alt: "Overhead view of open Kroma book and four swatch cards",
        caption: "Full layout paired with the four-card uncoated swatch deck.",
        imgClassName: "object-top",
      },
      {
        src: "/images/card-02-editorial-book.jpg",
        alt: "Close-up of Kroma geometric modular plates",
        caption: "Detail view showing crisp margins, grid discipline, and paper texture.",
        imgClassName: "object-bottom scale-[1.24]",
      },
    ],
  },
  {
    slug: "form-and-rhythm",
    title: "Form & Rhythm",
    category: "Print",
    year: "2025",
    isSample: true,
    coverImage: "/images/card-06-bauhaus-print.jpg",
    coverAlt: "Form and Rhythm Bauhaus exhibition poster print",
    accent: "#166534",
    summary: "Contemporary exhibition poster series inspired by Bauhaus rhythm.",
    overview:
      "Created for a visual culture exhibition, Form & Rhythm translates musical tempo into overlapping semicircles, arches, and halftone grain. Each print works independently or side by side as a continuous geometric frieze.",
    deliverables: [
      "Three-poster exhibition series",
      "Custom geometric pattern language",
      "Halftone print texture treatments",
      "Large-format gallery signage specs",
    ],
    tools: ["Illustrator", "Photoshop", "InDesign"],
    gallery: [
      {
        src: "/images/card-06-bauhaus-print.jpg",
        alt: "Full Bauhaus exhibition artwork in emerald, yellow, and charcoal",
        caption: "Primary exhibition plate with bold overlapping curves and grain.",
        imgClassName: "object-top",
      },
      {
        src: "/images/card-06-bauhaus-print.jpg",
        alt: "Close-up crop of Bauhaus print texture and arches",
        caption: "Print detail highlighting tactile paper grain and line rhythm.",
        imgClassName: "object-bottom scale-[1.3]",
      },
    ],
  },
  {
    slug: "orbit-sessions",
    title: "Orbit Sessions",
    category: "Social & Motion",
    year: "2025",
    isSample: true,
    coverImage: "/images/card-07-album-cover.jpg",
    coverAlt: "Orbit Sessions sculptural interlocking spheres and ribbons artwork",
    accent: "#3B82F6",
    summary: "Sculptural album art direction and cohesive social launch kit.",
    overview:
      "Orbit Sessions needed a bright, collectible visual identity that pops instantly in crowded music feeds and looks just as iconic in print. Interlocking glossy spheres and curved ribbons create a playful sense of sound in motion.",
    deliverables: [
      "Hero key visual & album artwork",
      "Social carousel & story templates",
      "Animated teaser loop frames",
      "Spotify canvas & promo banners",
    ],
    tools: ["Blender", "Photoshop", "After Effects", "Illustrator"],
    gallery: [
      {
        src: "/images/card-07-album-cover.jpg",
        alt: "Orbit Sessions sculptural interlocking spheres and ribbons",
        caption: "Main key visual combining matte cream and glossy yellow/cobalt arcs.",
      },
      {
        src: "/images/card-07-album-cover.jpg",
        alt: "Macro detail of glossy interlocking spheres in Orbit Sessions",
        caption: "Surface finish study showing soft specular bounce and color harmony.",
        imgClassName: "object-center scale-[1.4]",
      },
    ],
  },
  {
    slug: "kinetic-study-08",
    title: "Kinetic Study 08",
    category: "Social & Motion",
    year: "2026",
    isSample: true,
    coverImage: "/images/card-08-motion-frame.jpg",
    coverAlt: "Kinetic Study 08 frosted glass ribbons and yellow geometric discs",
    accent: "#06B6D4",
    summary: "Frozen-motion glass ribbon frames built for reels and title cards.",
    overview:
      "An exploration in crisp motion aesthetics combining translucent frosted arcs, floating discs, and punchy sunshine yellow accents over deep charcoal. Built as a reusable visual kit for title sequences, event stingers, and social reels.",
    deliverables: [
      "Motion style frames & art direction",
      "Lighting & material look-development",
      "Title-card & lower-third templates",
      "Vertical reel adaptation package",
    ],
    tools: ["Blender", "After Effects", "Figma", "Photoshop"],
    gallery: [
      {
        src: "/images/card-08-motion-frame.jpg",
        alt: "Layered frosted glass ribbons and yellow geometric discs",
        caption: "Hero style frame balancing cool cyan transparency with warm yellow.",
      },
      {
        src: "/images/card-08-motion-frame.jpg",
        alt: "Detail study of frosted glass ribbon highlights",
        caption: "Material close-up highlighting edge refractions and depth separation.",
        imgClassName: "object-[50%_45%] scale-[1.35]",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): WorkProject | undefined {
  return WORK_PROJECTS.find((p) => p.slug === slug);
}

export function getNextProject(slug: string): WorkProject {
  const index = WORK_PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) return WORK_PROJECTS[0];
  return WORK_PROJECTS[(index + 1) % WORK_PROJECTS.length];
}
