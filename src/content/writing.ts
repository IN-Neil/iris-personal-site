/**
 * Everything Iris has written or presented, in one list. The /writing grid, every
 * /writing/[slug] page, and the ePortfolio home sections ("Major assignments",
 * "Colloquy & Teaching Presentation") are all derived from this one list, so a piece is
 * declared once.
 *
 * Rules (tests/eportfolio.test.mjs checks them):
 * - Full text lives in src/content/writing/<slug>.md, copied verbatim by
 *   02-eportfolio/tools/sync-writing.mjs. Never edit those files by hand.
 * - Words that explain Iris (each piece's Reflection) come ONLY from the generated voice file.
 * - Anything unconfirmed (`assumed`, `awaiting`, `sample`, dates) is declared here and listed
 *   by unresolved() in eportfolio.ts, which the Draft box and `pnpm ship-check` both read.
 *
 * NOTE: no "@/" imports and no fs here, so node can load this file in tests.
 */
import { voice } from "./eportfolio-voice.generated.ts";

export type Voiced = { text: string } | { placeholder: string };
export const voiced = (key: string, need: string): Voiced =>
  key in voice ? { text: voice[key] } : { placeholder: need };

export type PortfolioFile = { href: string; format: string };

/** Which cover art a card gets. Drawn in the palette, in src/components/writing/Cover.tsx. */
export type CoverKind = "clock" | "menhir" | "bubbles" | "bulb" | "moon" | "lighthouse" | "cabin" | "boat";

/** Which ePortfolio home section lists this piece (requirements 2 and 3). */
export type HomeSection = "assignments" | "colloquy-teaching";

export type Piece = {
  slug: string;
  title: string;
  /** One factual line for the card. Describes the piece, not Iris. */
  summary: string;
  /** Course, instructor, term: facts. */
  meta: string;
  /** ISO date (YYYY-MM-DD), shown as month and year. Left out when Iris hasn't given one. */
  date?: string;
  tags: string[];
  cover: CoverKind;
  section: HomeSection;
  featured?: boolean;
  /** Full text is in src/content/writing/<slug>.md. Without it the page shows summary and files only. */
  hasText?: boolean;
  files?: PortfolioFile[];
  /** Why there is nothing to open yet. A piece with `awaiting` gets a placeholder card, no page. */
  awaiting?: string;
  /** Not yet confirmed by Iris. Shown on the piece, listed by unresolved(). */
  assumed?: string;
  /** Made-up content, so Iris can see a fuller grid. Fails `pnpm ship-check` while any exists. */
  sample?: true;
};

/**
 * Optional per-piece reflection: shown on the piece's page only once Iris has approved the
 * text (voice file `reflection-<slug>`). Not required to ship; the section annotations are.
 */
export const reflectionFor = (slug: string): { text: string } | undefined =>
  `reflection-${slug}` in voice ? { text: voice[`reflection-${slug}`] } : undefined;

export const pieces: Piece[] = [
  {
    slug: "time-aplenty",
    title: "Time Aplenty",
    summary: "A reflection essay on time management, ADHD and executive function, built from research and from daily life.",
    meta: "ENC1101 Honors · Professor Melissa Schuck · Reflection Paper, final draft",
    date: "2026-11-01",
    tags: ["ENC1101", "Reflection", "Essay"],
    cover: "clock",
    section: "assignments",
    featured: true,
    hasText: true,
    files: [{ href: "/eportfolio/files/Matos_Reflection-Paper-Final.docx", format: "DOCX" }],
  },
  {
    slug: "menhir",
    title: "“Menhir” and “Posthuman Habitats 2”",
    summary: "An art review of two sculptures at the Webber Gallery, one of stoneware tiles and one of woven strands.",
    meta: "The History of Art II (ARH 2051) · Professor Tyrus Clutter · Fall 2026",
    date: "2026-11-13",
    tags: ["Art History", "Essay"],
    cover: "menhir",
    section: "assignments",
    hasText: true,
    // No download: the docx header still reads “[Your Name]”. The full text is on the page.
  },
  {
    slug: "colloquy",
    title: "The First Story Gets In Free",
    summary: "Written notes and questions for a Popular Resource Colloquy on why people believe misinformation.",
    meta: "ENC1101 Honors · Popular Resource Colloquy",
    tags: ["ENC1101", "Colloquy"],
    cover: "bubbles",
    section: "colloquy-teaching",
    hasText: true,
    files: [{ href: "/eportfolio/files/Matos_Colloquy_The-First-Story-Gets-In-Free.pdf", format: "PDF" }],
  },
  {
    slug: "teaching-presentation",
    title: "From Imagination to Reality",
    summary: "An Honors teaching presentation on rapid prototyping: slides, a lecture outline and a class activity.",
    meta: "ENC1101 Honors · Teaching Presentation · “the art of rapid prototyping”",
    tags: ["ENC1101", "Presentation"],
    cover: "bulb",
    section: "colloquy-teaching",
    files: [
      { href: "/eportfolio/files/From-Imagination-to-Reality_slides.pdf", format: "Slides PDF" },
      { href: "/eportfolio/files/From-Imagination-to-Reality_slides.pptx", format: "Slides PPTX" },
      { href: "/eportfolio/files/outline-for-schuck.pdf", format: "Outline PDF" },
      { href: "/eportfolio/files/activity-for-schuck.pdf", format: "Activity PDF" },
    ],
  },
];

/** Tag chips use these accents (full class names so Tailwind can see them). */
export const tagAccent: Record<string, string> = {
  ENC1101: "border-surf/60 text-surf",
  "Art History": "border-sandstone/70 text-sandstone",
  Reflection: "border-peach/60 text-peach",
  Essay: "border-mist/40 text-mist/80",
  Colloquy: "border-moss text-mist/85",
  Presentation: "border-shell/60 text-shell",
};
export const tagFallback = "border-mist/40 text-mist/80";

const tagOrder = Object.keys(tagAccent);

/** Every tag in use, known tags first in the order above, then the rest alphabetically. */
export function allTags(list: Piece[] = pieces): string[] {
  const used = [...new Set(list.flatMap((p) => p.tags))];
  const rank = (t: string) => (tagOrder.includes(t) ? tagOrder.indexOf(t) : tagOrder.length);
  return used.sort((a, b) => rank(a) - rank(b) || a.localeCompare(b));
}

/** Pieces that get their own page (not just a placeholder slot). */
export const pagePieces = (): Piece[] => pieces.filter((p) => !p.awaiting);

export const bySlug = (slug: string): Piece | undefined => pieces.find((p) => p.slug === slug);

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
/** "2026-11-13" → "November 2026". Plain string work, no timezones. */
export function monthYear(iso: string): string {
  const [y, m] = iso.split("-");
  return `${MONTHS[Number(m) - 1]} ${y}`;
}

/** Newest first. */
export const newestFirst = (list: Piece[]): Piece[] =>
  [...list].sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
