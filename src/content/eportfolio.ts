/**
 * The ePortfolio's structure: identity (requirement 1), the home sections and their
 * annotations (requirement 4), navigation, and the list of what is still unconfirmed.
 * The pieces themselves (papers, colloquy, presentation) live in writing.ts.
 *
 * - Words that explain Iris (bio, annotations) come ONLY from the generated voice file,
 *   filled by 02-eportfolio/tools/sync-voice.mjs from text Iris approved. Until then
 *   the page shows a marked placeholder.
 * - Anything unconfirmed is declared once, on the thing itself, and unresolved() derives
 *   the list. The Draft box and `pnpm ship-check` both read it; nothing keeps a second copy.
 *
 * NOTE: no "@/" imports here, so node can load this file in tests.
 */
import {
  datesAssumed,
  newestFirst,
  pieces,
  voiced,
  type HomeSection,
  type Piece,
  type Voiced,
} from "./writing.ts";

export type { Piece, Voiced };

export type Section = {
  id: "home" | HomeSection;
  label: string;
  heading: string;
  /** The reflective annotation for this section (requirement 4). */
  annotation: Voiced;
};

export type Name = { display: string; assumed?: string };
export type Photo = { src: string; alt: string } | { placeholder: string };

/** Home (requirement 1). */
export const identity: { name: Name; photo: Photo; bio: Voiced; course: string } = {
  name: {
    display: "Gerairis (Iris) Matos",
    assumed: "Taken from the header of the Reflection Paper. Iris to confirm the exact full name and preferred first name.",
  },
  photo: { placeholder: "Professional photo from Iris (JPG/PNG), saved as public/eportfolio/photo.jpg and set here." },
  bio: voiced("bio", "3 to 5 sentence bio in Iris's voice: field of study, career interests, strengths."),
  course: "ENC1101 Honors ePortfolio · Fall 2026",
};

export const sections: Section[] = [
  {
    id: "home",
    label: "Home",
    heading: "Hello",
    annotation: voiced("annotation-home", "Short reflective note introducing the portfolio, in Iris's voice."),
  },
  {
    id: "assignments",
    label: "Major assignments",
    heading: "Major assignments",
    annotation: voiced(
      "annotation-major-assignments",
      "Reflective annotation: what Iris learned from this collection, in Iris's voice.",
    ),
  },
  {
    id: "colloquy-teaching",
    label: "Colloquy & Teaching Presentation",
    heading: "Colloquy and Teaching Presentation",
    annotation: voiced(
      "annotation-colloquy-teaching",
      "Reflective annotation: what Iris learned from these two, in Iris's voice.",
    ),
  },
];

/** The /writing page is a page too, so it needs its own annotation (requirement 4). */
export const writingAnnotation: Voiced = voiced(
  "annotation-writing",
  "Reflective annotation for the Writing page: what Iris learned from writing and presenting all of this, in Iris's voice.",
);

/** Home-section rows come from the one list of pieces, newest first. Samples never appear on the home page. */
export const itemsFor = (id: Section["id"]): Piece[] =>
  newestFirst(pieces.filter((p) => p.section === id && !p.sample));

/** Site navigation, declared once. Anchors work from every page. */
export const nav = [
  { label: "Home", href: "/" },
  { label: "Writing", href: "/writing" },
  { label: "Major assignments", href: "/#assignments" },
  { label: "Colloquy & Teaching", href: "/#colloquy-teaching" },
  { label: "The journey →", href: "/journey" },
] as const;

/** The paper-boat journey, now a separate route. */
export const journey = { href: "/journey", label: "Take the paper boat journey" };

export type Unresolved = { where: string; what: string };

/** Everything still unconfirmed, derived from the declarations. Empty means ready to ship. */
export function unresolved(): Unresolved[] {
  const out: Unresolved[] = [];
  if (identity.name.assumed) out.push({ where: "Home · name", what: identity.name.assumed });
  if ("placeholder" in identity.photo) out.push({ where: "Home · photo", what: identity.photo.placeholder });
  if ("placeholder" in identity.bio) out.push({ where: "Home · bio", what: identity.bio.placeholder });
  for (const section of sections) {
    if ("placeholder" in section.annotation) out.push({ where: `${section.label} · annotation`, what: section.annotation.placeholder });
  }
  if ("placeholder" in writingAnnotation) out.push({ where: "Writing · annotation", what: writingAnnotation.placeholder });
  out.push({ where: "Writing · dates", what: datesAssumed });
  for (const piece of pieces) {
    if (piece.sample) out.push({ where: `Writing · ${piece.title}`, what: "SAMPLE piece with made-up content. Remove it before shipping." });
    if (piece.awaiting) out.push({ where: `Writing · ${piece.title}`, what: piece.awaiting });
    if (piece.assumed) out.push({ where: `Writing · ${piece.title}`, what: piece.assumed });
    if (!piece.awaiting && !piece.sample && "placeholder" in piece.reflection) {
      out.push({ where: `Writing · ${piece.title} · reflection`, what: piece.reflection.placeholder });
    }
  }
  return out;
}

/** Structural invariants, checked in tests/eportfolio.test.mjs. Returns problems; empty is good. */
export function invariantProblems(): string[] {
  const problems: string[] = [];
  const slugs = new Set<string>();
  const homeIds = new Set(sections.map((s) => s.id));
  if (homeIds.size !== sections.length) problems.push("duplicate section id");
  for (const piece of pieces) {
    if (slugs.has(piece.slug)) problems.push(`duplicate slug ${piece.slug}`);
    slugs.add(piece.slug);
    if (!homeIds.has(piece.section)) problems.push(`${piece.slug}: unknown home section ${piece.section}`);
    if (!piece.awaiting && !piece.hasText && !piece.files) problems.push(`${piece.slug}: nothing to open (no text, no files, no 'awaiting')`);
    if (piece.awaiting && (piece.files || piece.hasText)) problems.push(`${piece.slug}: has content but still says it is awaiting`);
    if (piece.tags.length === 0) problems.push(`${piece.slug}: no tags`);
    if (new Set(piece.tags).size !== piece.tags.length) problems.push(`${piece.slug}: duplicate tags`);
    if (piece.date === undefined ? !piece.awaiting : !/^\d{4}-\d{2}-\d{2}$/.test(piece.date)) {
      problems.push(`${piece.slug}: missing or bad date ${piece.date}`);
    }
  }
  if (pieces.filter((p) => p.featured).length !== 1) problems.push("exactly one featured piece is required");
  return problems;
}
