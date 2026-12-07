import Link from "next/link";
import { PixelArt } from "@/components/eportfolio/PixelArt";
import { courseAccent, type Piece, type Voiced } from "@/content/writing";

/** The outline button (links to files, elsewhere, and between pages). Silkscreen label, hairline border. */
export const buttonClass =
  "label inline-flex min-h-11 items-center gap-2 border border-btn px-4 !text-text transition-colors hover:border-paper hover:!text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-poppy";

export function LinkButton({
  href,
  children,
  external,
  download,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
  download?: boolean;
}) {
  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={buttonClass}>
        {children}
        <span aria-hidden="true">↗</span>
      </a>
    );
  }
  if (download) {
    return (
      <a href={href} download className={buttonClass}>
        {children}
        <span aria-hidden="true">↓</span>
      </a>
    );
  }
  return (
    <Link href={href} className={buttonClass}>
      {children}
    </Link>
  );
}

/** The solid call to action ("Take the paper boat journey →", "All writing →"). */
export function LinkSolid({ href, children, deep }: { href: string; children: React.ReactNode; deep?: boolean }) {
  return (
    <Link
      href={href}
      className={`label inline-flex items-center bg-paper hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-poppy ${
        deep ? "min-h-12 px-[22px] !text-deep hover:!text-deep" : "min-h-11 px-[22px] py-4 !text-page hover:!text-page"
      }`}
    >
      {children}
    </Link>
  );
}

/** Pixelify draws parentheses like braces, so parentheses are set in the text face. */
export function PixelText({ text }: { text: string }) {
  return (
    <>
      {text.split(/([()])/).map((part, i) =>
        part === "(" || part === ")" ? (
          <span key={i} className="font-body font-normal">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}

/** Shown wherever something is not confirmed yet (only while the Draft box has items). */
export function Marker({ children }: { children: React.ReactNode }) {
  return <p className="mt-2 inline-block border border-dashed border-poppy/70 px-2 py-1 text-[0.95rem] text-poppy">{children}</p>;
}

/** Text that explains Iris: her approved words, or a marked placeholder. */
export function VoicedText({ value, className }: { value: Voiced; className?: string }) {
  if ("placeholder" in value) {
    return (
      <div className="border border-dashed border-poppy/70 p-4">
        <Marker>Placeholder · not approved yet</Marker>
        <p className="mt-2 text-[1rem] leading-relaxed text-dim">{value.placeholder}</p>
      </div>
    );
  }
  return (
    <div className={className}>
      {value.text.split(/\n{2,}/).map((paragraph, i) => (
        <p key={i} className={i === 0 ? "" : "mt-4"}>
          {paragraph}
        </p>
      ))}
    </div>
  );
}

/** A section's reflection (home mock-up): amber top rule, a label, the text in two columns when it has two paragraphs. */
export function SectionReflection({ label, value }: { label: string; value: Voiced }) {
  return (
    <div className="flex flex-col gap-4 border-t-2 border-amber pt-7">
      <span className="label flex items-center gap-2.5 !text-amber">
        <span aria-hidden="true" className="h-2 w-2 bg-amber" />
        Reflection · {label}
      </span>
      {"placeholder" in value ? (
        <VoicedText value={value} />
      ) : (
        <div className="grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(min(340px,100%),1fr))]">
          {value.text.split(/\n{2,}/).map((paragraph, i) => (
            <p key={i} className="text-[18px] leading-[1.6] text-copy">
              {paragraph}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

/** The small "● ENC 1101 · Reflection essay" line above a title. */
export function Kicker({ piece, extra }: { piece: Piece; extra?: string }) {
  const accent = courseAccent[piece.course];
  return (
    <div className="label flex flex-wrap items-center gap-x-2.5">
      <span className={`h-2.5 w-2.5 flex-none ${accent.bg}`} />
      <span className={accent.text}>{piece.course}</span>
      <span aria-hidden="true">·</span>
      <span>
        {piece.kind}
        {extra}
      </span>
    </div>
  );
}

/** A card on the home page (home mock-up): cover, kicker, title, meta, and its buttons. */
export function HomeCard({ piece }: { piece: Piece }) {
  const accent = courseAccent[piece.course];
  const inline = piece.files && piece.files.length <= 2 ? piece.files : [];
  return (
    <article className="flex min-w-0 flex-col border border-rule">
      <div className="aspect-[16/9] overflow-hidden border-b border-rule">
        <PixelArt name={piece.home.cover} />
      </div>
      <div className="flex flex-grow flex-col gap-3 p-6">
        <div className="label flex flex-wrap items-center gap-x-2.5">
          <span className={`h-2.5 w-2.5 flex-none ${accent.bg}`} />
          <span className={accent.text}>{accent.label}</span>
          <span aria-hidden="true">·</span>
          <span>{piece.home.kind}</span>
        </div>
        <h3 className="text-[27px] font-bold leading-[1.2] text-paper">{piece.title}</h3>
        <p className="text-[16px] leading-[1.5] text-dim">{piece.home.meta}</p>
        {piece.assumed && <Marker>Assumed · {piece.assumed}</Marker>}
        <div className="mt-auto flex flex-wrap gap-2 pt-3">
          <LinkButton href={`/writing/${piece.slug}`}>{piece.hasText ? "Read →" : "View →"}</LinkButton>
          {inline.map((file) => (
            <LinkButton key={file.href} href={file.href} download>
              {file.format}
            </LinkButton>
          ))}
        </div>
      </div>
    </article>
  );
}
