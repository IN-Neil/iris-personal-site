import Link from "next/link";
import { courseAccent } from "@/content/writing";
import { type Piece, type Voiced } from "@/content/writing";

/** The outline button (links to files, elsewhere, and between pages). Silkscreen label, hairline border. */
export const buttonClass =
  "label inline-flex min-h-11 items-center gap-2 border border-dash px-4 py-2 !text-paper transition-colors hover:border-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-poppy";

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

/** The solid call to action ("Take the paper boat journey →"). */
export function LinkSolid({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="label inline-flex min-h-11 items-center bg-paper px-[22px] py-4 !text-page hover:!text-page hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-poppy"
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

/** The reflection box: amber rule, Silkscreen label, text in the page's reading face. */
export function Annotation({ value }: { value: Voiced }) {
  return (
    <aside aria-label="Reflective annotation" className="mt-8 border-l-2 border-amber pl-7">
      <p className="label !text-amber">Reflection</p>
      <div className="mt-3.5">
        <VoicedText value={value} className="max-w-[40rem] text-[20px] leading-[1.55] text-text" />
      </div>
    </aside>
  );
}

/** The small "● ENC 1101 · Reflection essay" line above a title. */
export function Kicker({ piece, extra }: { piece: Piece; extra?: string }) {
  const accent = courseAccent[piece.course];
  return (
    <div className="label flex items-center gap-2.5">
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

/** A row on the home page. Links to the piece's page; shows one or two files inline. */
export function WorkItem({ piece }: { piece: Piece }) {
  const inline = piece.files && piece.files.length <= 2 ? piece.files : [];
  return (
    <li className="border-t border-rule py-5">
      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between md:gap-8">
        <div className="min-w-0">
          <h3 className="text-[1.5rem] font-bold leading-snug text-paper">{piece.title}</h3>
          <p className="mt-1 text-[1.05rem] leading-relaxed text-dim">{piece.meta}</p>
          {piece.assumed && <Marker>Assumed · {piece.assumed}</Marker>}
        </div>
        <div className="flex shrink-0 flex-wrap gap-2 self-start">
          <LinkButton href={`/writing/${piece.slug}`}>{piece.hasText ? "Read →" : "View →"}</LinkButton>
          {inline.map((file) => (
            <LinkButton key={file.href} href={file.href} download>
              {file.format}
            </LinkButton>
          ))}
        </div>
      </div>
    </li>
  );
}
