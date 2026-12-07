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
 * - Anything unconfirmed (`assumed`) is declared here and listed
 *   by unresolved() in eportfolio.ts, which the Draft box and `pnpm ship-check` both read.
 *
 * NOTE: no "@/" imports and no fs here, so node can load this file in tests.
 */
import { voice } from "./eportfolio-voice.generated.ts";

export type Voiced = { text: string } | { placeholder: string };
export const voiced = (key: string, need: string): Voiced =>
  key in voice ? { text: voice[key] } : { placeholder: need };

export type PortfolioFile = { href: string; format: string };

/** Cover art for the card, from the design mock-ups (src/content/mockup-art.ts). */
export type CoverKind = "hourglass" | "menhir" | "bubbles" | "bulb";

/** The course a piece belongs to. Its accent color is declared once, in `courseAccent`. */
export type Course = "ENC 1101" | "ARH 2051";

/** Which ePortfolio home section lists this piece (requirements 2 and 3). */
export type HomeSection = "assignments" | "colloquy-teaching";

export type Piece = {
  slug: string;
  title: string;
  /** One factual line for the card. Describes the piece, not Iris. */
  summary: string;
  /** Course, instructor, term: facts. */
  meta: string;
  course: Course;
  /** "Reflection essay", "Art review", ... shown after the course on cards and pages. */
  kind: string;
  /** The words on a card's call to action: "Read the essay". */
  cta: string;
  /** ISO date (YYYY-MM-DD), shown as month and year. Left out when Iris hasn't given one. */
  date?: string;
  cover: CoverKind;
  section: HomeSection;
  featured?: boolean;
  /** Full text is in src/content/writing/<slug>.md. Without it the page shows summary and files only. */
  hasText?: boolean;
  /** A wide scene above the text, with a caption (the article mock-up). Without it the card art is used. */
  scene?: { art: "menhirPair"; caption: string; note?: string };
  /** A line from the text, set large after the first section (verbatim from the piece). */
  pullQuote?: string;
  files?: PortfolioFile[];
  /** Not yet confirmed by Iris. Shown on the piece, listed by unresolved(). */
  assumed?: string;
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
    course: "ENC 1101",
    kind: "Reflection essay",
    cta: "Read the essay",
    cover: "hourglass",
    section: "assignments",
    featured: true,
    hasText: true,
    files: [{ href: "/eportfolio/files/Matos_Reflection-Paper-Final.docx", format: "DOCX" }],
  },
  {
    slug: "menhir",
    title: "“Menhir” and “Posthuman Habitats 2”",
    summary: "Two sculptures at the Webber Gallery: one built from stoneware tiles, one woven from strands.",
    meta: "The History of Art II (ARH 2051) · Professor Tyrus Clutter · Fall 2026",
    date: "2026-11-13",
    course: "ARH 2051",
    kind: "Art review",
    cta: "Read the review",
    cover: "menhir",
    scene: {
      art: "menhirPair",
      caption: "Left, the standing stone. Right, the nest.",
      note: "Final text as submitted. Section titles added for reading.",
    },
    pullQuote: "Something was here and made this for a reason.",
    section: "assignments",
    hasText: true,
    // No download: the docx header still reads “[Your Name]”. The full text is on the page.
  },
  {
    slug: "colloquy",
    title: "The First Story Gets In Free",
    summary: "Written notes and questions for a Popular Resource Colloquy on why people believe misinformation.",
    meta: "ENC1101 Honors · Popular Resource Colloquy",
    course: "ENC 1101",
    kind: "Colloquy notes",
    cta: "Read the notes",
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
    course: "ENC 1101",
    kind: "Teaching presentation",
    cta: "See the presentation",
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

/** Course accents, declared once. Full class names so Tailwind can see them. */
export const courseAccent: Record<Course, { name: string; bg: string; text: string }> = {
  "ENC 1101": { name: "Composition", bg: "bg-sky", text: "text-sky" },
  "ARH 2051": { name: "History of Art II", bg: "bg-amber", text: "text-amber" },
};

/** The line under the page title. */
export const writingIntro = "Four pieces from Fall 2026: two essays, colloquy notes, and a teaching presentation.";

/** Pieces that get their own page (not just a placeholder slot). */
export const pagePieces = (): Piece[] => pieces;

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
