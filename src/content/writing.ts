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
export type CoverKind = "clock" | "menhir" | "bubbles" | "bulb" | "moon" | "lighthouse" | "cabin";

/** Which ePortfolio home section lists this piece (requirements 2 and 3). */
export type HomeSection = "assignments" | "colloquy-teaching";

export type Piece = {
  slug: string;
  title: string;
  /** One factual line for the card. Describes the piece, not Iris. */
  summary: string;
  /** Course, instructor, term: facts. */
  meta: string;
  /** ISO date (YYYY-MM-DD), shown as month and year. Omitted only while the piece is `awaiting`. */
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
  /** The per-piece reflection (requirement 4). From the voice file `reflection-<slug>`. */
  reflection: Voiced;
};

const reflection = (slug: string, what: string): Voiced =>
  voiced(`reflection-${slug}`, `Reflection on ${what}, in Iris's voice.`);

const draftNote =
  "Draft: slides 3 and 15 carry DRAFT tags until Iris approves her own words and gives the name and date. Do not publish until Maquette marks the files final.";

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
    assumed: "Two Reflection Paper files exist; the download is the newer one. Iris to confirm it is the final.",
    reflection: reflection("time-aplenty", "“Time Aplenty”"),
  },
  {
    slug: "policy-argument",
    title: "Policy Argument Paper",
    summary: "ENC1101 Honors policy argument, final draft.",
    meta: "ENC1101 Honors · Professor Melissa Schuck · Final draft",
    tags: ["ENC1101", "Essay"],
    cover: "lighthouse",
    section: "assignments",
    awaiting: "File not found yet. Iris to supply the final draft.",
    reflection: reflection("policy-argument", "the Policy Argument Paper"),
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
    files: [{ href: "/eportfolio/files/Matos_Art-Review_Menhir-and-Posthuman-Habitats-2.docx", format: "DOCX" }],
    assumed:
      "Iris to confirm this is the right non-ENC1101 work and that it is final. The downloadable file's header still reads “[Your Name]”.",
    reflection: reflection("menhir", "the Art Review"),
  },
  {
    slug: "colloquy",
    title: "The First Story Gets In Free",
    summary: "Written notes and questions for a Popular Resource Colloquy on why people believe misinformation.",
    meta: "ENC1101 Honors · Popular Resource Colloquy",
    date: "2026-10-26",
    tags: ["ENC1101", "Colloquy"],
    cover: "bubbles",
    section: "colloquy-teaching",
    hasText: true,
    files: [{ href: "/eportfolio/files/Matos_Colloquy_The-First-Story-Gets-In-Free.pdf", format: "PDF" }],
    assumed: "Colloquy version 6 (newest). Iris to confirm it is the final, and whether slides or a handout exist.",
    reflection: reflection("colloquy", "the colloquy"),
  },
  {
    slug: "teaching-presentation",
    title: "From Imagination to Reality",
    summary: "An Honors teaching presentation on rapid prototyping: slides, a lecture outline and a class activity.",
    meta: "ENC1101 Honors · Teaching Presentation · “the art of rapid prototyping”",
    date: "2026-12-01",
    tags: ["ENC1101", "Presentation"],
    cover: "bulb",
    section: "colloquy-teaching",
    files: [
      { href: "/eportfolio/files/From-Imagination-to-Reality_slides.pdf", format: "Slides PDF" },
      { href: "/eportfolio/files/From-Imagination-to-Reality_slides.pptx", format: "Slides PPTX" },
      { href: "/eportfolio/files/From-Imagination-to-Reality_lecture-outline.pdf", format: "Outline PDF" },
      { href: "/eportfolio/files/From-Imagination-to-Reality_lecture-outline.docx", format: "Outline DOCX" },
      { href: "/eportfolio/files/From-Imagination-to-Reality_activity-instructions.pdf", format: "Activity PDF" },
      { href: "/eportfolio/files/From-Imagination-to-Reality_activity-instructions.docx", format: "Activity DOCX" },
    ],
    assumed: draftNote,
    reflection: reflection("teaching-presentation", "the Teaching Presentation"),
  },
  // ---- Samples: made up, to show a fuller grid. Never ship. ----
  {
    slug: "sample-quiet-tuesday",
    title: "Sample: Notes From a Quiet Tuesday",
    summary: "A short personal essay about noticing small things. (Made-up sample.)",
    meta: "Sample · not a real piece",
    date: "2026-09-15",
    tags: ["Essay", "Reflection"],
    cover: "moon",
    section: "assignments",
    hasText: true,
    sample: true,
    reflection: reflection("sample-quiet-tuesday", "a sample piece"),
  },
  {
    slug: "sample-robots-that-wait",
    title: "Sample: Designing Robots That Wait",
    summary: "A short paper on how long a robot should pause before it speaks. (Made-up sample.)",
    meta: "Sample · not a real piece",
    date: "2026-10-05",
    tags: ["Psychology", "HCI", "Essay"],
    cover: "lighthouse",
    section: "assignments",
    hasText: true,
    sample: true,
    reflection: reflection("sample-robots-that-wait", "a sample piece"),
  },
  {
    slug: "sample-gallery-notes",
    title: "Sample: Field Notes From a Gallery",
    summary: "Short notes written standing in front of one painting. (Made-up sample.)",
    meta: "Sample · not a real piece",
    date: "2026-10-20",
    tags: ["Art History", "Reflection"],
    cover: "cabin",
    section: "assignments",
    hasText: true,
    sample: true,
    reflection: reflection("sample-gallery-notes", "a sample piece"),
  },
];

/** Dates come from file timestamps and headers, not from Iris. One flag for all of them. */
export const datesAssumed =
  "Dates on the cards come from file dates and paper headers (month precision). Iris to confirm, especially the colloquy and the presentation.";

/** Tag chips use these accents (full class names so Tailwind can see them). */
export const tagAccent: Record<string, string> = {
  ENC1101: "border-surf/60 text-surf",
  "Art History": "border-sandstone/70 text-sandstone",
  Reflection: "border-peach/60 text-peach",
  Essay: "border-mist/40 text-mist/80",
  Colloquy: "border-moss text-mist/85",
  Presentation: "border-shell/60 text-shell",
  Psychology: "border-ocean/90 text-surf/80",
  HCI: "border-ocean/90 text-surf/80",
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
