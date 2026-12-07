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
  courseAccent,
  newestFirst,
  pieces,
  voiced,
  type HomeSection,
  type Piece,
  type Voiced,
} from "./writing.ts";

export type { Piece, Voiced };

export type Section = {
  id: HomeSection;
  label: string;
  heading: string;
  /** The reflective annotation for this section (requirement 4). */
  annotation: Voiced;
};

/** `display` is the name in titles and meta; the home page shows `headline` large with `subname` under it. */
export type Name = { display: string; headline: string; subname: string; assumed?: string };

/** Home (requirement 1). */
/** No photo, on purpose: Iris keeps photos of herself off the public web. */
export const identity: { name: Name; bio: Voiced; course: string } = {
  name: {
    display: "Iris Matos",
    headline: "Iris",
    subname: "Gerairis Matos",
  },
  bio: voiced("bio", "3 to 5 sentence bio in Iris's voice: field of study, career interests, strengths."),
  course: "ENC 1101 Honors ePortfolio · Fall 2026",
};

export const sections: Section[] = [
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
    heading: "Colloquy and teaching",
    annotation: voiced(
      "annotation-colloquy-teaching",
      "Reflective annotation: what Iris learned from these two, in Iris's voice.",
    ),
  },
];

/** Home-section rows come from the one list of pieces: the featured one first, then newest first. */
export const itemsFor = (id: Section["id"]): Piece[] =>
  newestFirst(pieces.filter((p) => p.section === id)).sort((a, b) => Number(!!b.featured) - Number(!!a.featured));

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
  if ("placeholder" in identity.bio) out.push({ where: "Home · bio", what: identity.bio.placeholder });
  else if (identity.bio.draft) out.push({ where: "Home · bio", what: "Shown as a DRAFT for preview. Iris has not approved this text yet." });
  for (const section of sections) {
    if ("placeholder" in section.annotation) out.push({ where: `${section.label} · annotation`, what: section.annotation.placeholder });
    else if (section.annotation.draft) out.push({ where: `${section.label} · annotation`, what: "Shown as a DRAFT for preview. Iris has not approved this text yet." });
  }
  for (const piece of pieces) {
    if (piece.assumed) out.push({ where: `Writing · ${piece.title}`, what: piece.assumed });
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
    if (!piece.hasText && !piece.files) problems.push(`${piece.slug}: nothing to open (no text, no files)`);
    if (!(piece.course in courseAccent)) problems.push(`${piece.slug}: unknown course ${piece.course}`);
    if (piece.date !== undefined && !/^\d{4}-\d{2}-\d{2}$/.test(piece.date)) problems.push(`${piece.slug}: bad date ${piece.date}`);
  }
  if (pieces.filter((p) => p.featured).length !== 1) problems.push("exactly one featured piece is required");
  return problems;
}
