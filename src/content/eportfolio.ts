/**
 * Everything on the /eportfolio page lives here: structure, files, and what is
 * still unconfirmed.
 *
 * Rules this file enforces (and tests/eportfolio.test.mjs checks):
 * - Words that explain Iris (bio, annotations) come ONLY from
 *   eportfolio-voice.generated.ts, which is filled by 02-eportfolio/tools/sync-voice.mjs
 *   from text Iris approved. Until then the page shows a marked placeholder.
 * - Anything not yet confirmed (name, photo, assumed files, missing files)
 *   is declared once, on the thing itself, and unresolved() derives the list.
 *   The page and the ship check both read that list; nothing keeps a second copy.
 *
 * NOTE: no "@/" imports here, so node can load this file in tests.
 */
import { voice } from "./eportfolio-voice.generated.ts";

/** Text that explains Iris: approved text, or a marked placeholder naming what is needed. */
export type Voiced = { text: string } | { placeholder: string };

const voiced = (key: string, need: string): Voiced =>
  key in voice ? { text: voice[key] } : { placeholder: need };

export type PortfolioFile = {
  href: string;
  /** Shown on the button, e.g. "DOCX". */
  format: string;
};

export type Item = {
  id: string;
  title: string;
  /** Course, instructor, term: facts, not words about Iris. */
  meta: string;
  /** Present only when at least one file is in place. Without it the item renders as a placeholder slot. */
  files?: PortfolioFile[];
  /** Why the slot is empty (shown, and listed by unresolved()). Required when `files` is absent. */
  awaiting?: string;
  /** Set while Iris has not confirmed this is the right file. Shown, and listed by unresolved(). */
  assumed?: string;
};

export type Section = {
  id: "home" | "assignments" | "colloquy-teaching";
  label: string;
  heading: string;
  /** The reflective annotation for this section (requirement 4). */
  annotation: Voiced;
  items: Item[];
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
    items: [],
  },
  {
    id: "assignments",
    label: "Major assignments",
    heading: "Major assignments",
    annotation: voiced(
      "annotation-major-assignments",
      "Reflective annotation: what Iris learned from this collection, in Iris's voice.",
    ),
    items: [
      {
        id: "reflection-paper",
        title: "Reflection Paper: “Time Aplenty”",
        meta: "ENC1101 Honors · Professor Melissa Schuck · Final draft",
        files: [{ href: "/eportfolio/files/Matos_Reflection-Paper-Final.docx", format: "DOCX" }],
        assumed: "Two Reflection Paper files exist; this is the newer one. Iris to confirm it is the final.",
      },
      {
        id: "policy-argument",
        title: "Policy Argument Paper",
        meta: "ENC1101 Honors · Professor Melissa Schuck · Final draft",
        awaiting: "File not found yet. Iris to supply the final draft.",
      },
      {
        id: "art-review",
        title: "Art Review: “Menhir” and “Posthuman Habitats 2”",
        meta: "The History of Art II (ARH 2051) · Professor Tyrus Clutter · Fall 2026",
        files: [{ href: "/eportfolio/files/Matos_Art-Review_Menhir-and-Posthuman-Habitats-2.docx", format: "DOCX" }],
        assumed:
          "Iris to confirm this is the right non-ENC1101 work and that it is final. The file's header still reads “[Your Name]”.",
      },
    ],
  },
  {
    id: "colloquy-teaching",
    label: "Colloquy & Teaching Presentation",
    heading: "Colloquy and Teaching Presentation",
    annotation: voiced(
      "annotation-colloquy-teaching",
      "Reflective annotation: what Iris learned from these two, in Iris's voice.",
    ),
    items: [
      {
        id: "colloquy",
        title: "Popular Resource Colloquy: “The First Story Gets In Free”",
        meta: "ENC1101 Honors · Written notes and questions for the group",
        files: [{ href: "/eportfolio/files/Matos_Colloquy_The-First-Story-Gets-In-Free.pdf", format: "PDF" }],
        assumed: "Colloquy version 6 (newest). Iris to confirm it is the final, and whether slides or a handout exist.",
      },
      {
        id: "teaching-deck",
        title: "Teaching Presentation: slide deck",
        meta: "“From Imagination to Reality: the art of rapid prototyping”",
        files: [
          { href: "/eportfolio/files/From-Imagination-to-Reality_slides.pdf", format: "PDF" },
          { href: "/eportfolio/files/From-Imagination-to-Reality_slides.pptx", format: "PPTX" },
        ],
        assumed: "Draft deck: slides 3 and 15 carry DRAFT tags until Iris approves her own words and gives the name and date. Do not publish until Maquette marks the files final.",
      },
      {
        id: "teaching-outline",
        title: "Teaching Presentation: lecture outline",
        meta: "“From Imagination to Reality: the art of rapid prototyping”",
        files: [
          { href: "/eportfolio/files/From-Imagination-to-Reality_lecture-outline.pdf", format: "PDF" },
          { href: "/eportfolio/files/From-Imagination-to-Reality_lecture-outline.docx", format: "DOCX" },
        ],
        assumed: "Draft: same status as the slide deck. Wait for Maquette's “final”.",
      },
      {
        id: "teaching-activity",
        title: "Teaching Presentation: activity instructions",
        meta: "“From Imagination to Reality: the art of rapid prototyping”",
        files: [
          { href: "/eportfolio/files/From-Imagination-to-Reality_activity-instructions.pdf", format: "PDF" },
          { href: "/eportfolio/files/From-Imagination-to-Reality_activity-instructions.docx", format: "DOCX" },
        ],
        assumed: "Draft: same status as the slide deck. Wait for Maquette's “final”.",
      },
    ],
  },
];

/** The paper-boat journey, now a separate route. */
export const journey = { href: "/journey", label: "Take the paper boat journey" };

export type Unresolved = { where: string; what: string };

/** Everything still unconfirmed, derived from the declarations above. Empty means ready to ship. */
export function unresolved(): Unresolved[] {
  const out: Unresolved[] = [];
  if (identity.name.assumed) out.push({ where: "Home · name", what: identity.name.assumed });
  if ("placeholder" in identity.photo) out.push({ where: "Home · photo", what: identity.photo.placeholder });
  if ("placeholder" in identity.bio) out.push({ where: "Home · bio", what: identity.bio.placeholder });
  for (const section of sections) {
    if ("placeholder" in section.annotation) {
      out.push({ where: `${section.label} · annotation`, what: section.annotation.placeholder });
    }
    for (const item of section.items) {
      if (!item.files) out.push({ where: `${section.label} · ${item.title}`, what: item.awaiting ?? "No file." });
      if (item.assumed) out.push({ where: `${section.label} · ${item.title}`, what: item.assumed });
    }
  }
  return out;
}

/** Structural invariants, checked in tests/eportfolio.test.mjs. Returns problems; empty is good. */
export function invariantProblems(): string[] {
  const problems: string[] = [];
  const ids = new Set<string>();
  for (const section of sections) {
    if (ids.has(section.id)) problems.push(`duplicate section id ${section.id}`);
    ids.add(section.id);
    for (const item of section.items) {
      if (ids.has(item.id)) problems.push(`duplicate id ${item.id}`);
      ids.add(item.id);
      if (!item.files && !item.awaiting) problems.push(`${item.id}: no files and no 'awaiting' reason`);
      if (item.files && item.awaiting) problems.push(`${item.id}: has files but still says it is awaiting`);
    }
  }
  return problems;
}
