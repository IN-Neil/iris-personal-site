import Link from "next/link";
import { monthYear, type Piece, type Voiced } from "@/content/writing";

const pixelLabel = "font-pixel text-[0.72rem] uppercase tracking-[0.14em] text-mist/60 md:text-[0.78rem]";

export const buttonClass =
  "inline-flex min-h-11 items-center gap-2 border border-mist/50 px-3 py-1.5 font-pixel text-[0.8rem] text-mist transition-colors hover:border-mist hover:bg-mist hover:text-night focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-poppy";

/** The site's one button (DESIGN.md "Link button"). Internal href uses Link; external opens a new tab. */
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
        <span aria-hidden="true" className="text-[0.55rem]">
          ↗
        </span>
      </a>
    );
  }
  if (download) {
    return (
      <a href={href} download className={buttonClass}>
        {children}
        <span aria-hidden="true" className="text-[0.7rem]">
          ↓
        </span>
      </a>
    );
  }
  return (
    <Link href={href} className={buttonClass}>
      {children}
    </Link>
  );
}

/** Pixelify draws parentheses like braces, so parentheses are set in the serif face. */
export function PixelText({ text }: { text: string }) {
  return (
    <>
      {text.split(/([()])/).map((part, i) =>
        part === "(" || part === ")" ? (
          <span key={i} className="font-serif font-normal">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}

/** Shown wherever something is not confirmed yet. Disappears with the thing it marks. */
export function Marker({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-2 inline-block border border-dashed border-poppy/70 px-2 py-1 font-pixel text-[0.72rem] uppercase tracking-[0.1em] text-poppy">
      {children}
    </p>
  );
}

/** Text that explains Iris: her approved words, or a marked placeholder. */
export function VoicedText({ value, className }: { value: Voiced; className?: string }) {
  if ("placeholder" in value) {
    return (
      <div className="border border-dashed border-poppy/70 p-4">
        <Marker>Placeholder · not approved yet</Marker>
        <p className="mt-2 text-[0.95rem] leading-relaxed text-mist/70">{value.placeholder}</p>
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

export function Annotation({ value }: { value: Voiced }) {
  return (
    <aside aria-label="Reflective annotation" className="mt-8 border-l-2 border-sandstone/70 pl-5">
      <p className={pixelLabel}>Reflection</p>
      <div className="mt-2">
        <VoicedText value={value} className="max-w-[40rem] text-[1.05rem] leading-[1.65] text-mist/90 md:text-[1.1rem]" />
      </div>
    </aside>
  );
}

/** A row on the home page. Links to the piece's page; shows one or two files inline. */
export function WorkItem({ piece }: { piece: Piece }) {
  const inline = piece.files && piece.files.length <= 2 ? piece.files : [];
  return (
    <li className="border-t border-mist/20 py-5">
      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between md:gap-8">
        <div className="min-w-0">
          <h3 className="font-serif text-[1.2rem] leading-snug text-mist md:text-[1.3rem]">{piece.title}</h3>
          <p className="mt-1 text-[0.95rem] leading-relaxed text-mist/60">
            {piece.meta}{piece.date && ` · ${monthYear(piece.date)}`}
          </p>
          {piece.sample && <Marker>Sample · made-up content, never ships</Marker>}
          {piece.assumed && <Marker>Assumed · {piece.assumed}</Marker>}
          {piece.awaiting && <Marker>Placeholder · {piece.awaiting}</Marker>}
        </div>
        {!piece.awaiting && (
          <div className="flex shrink-0 flex-wrap gap-2 self-start">
            <LinkButton href={`/writing/${piece.slug}`}>{piece.hasText ? "Read →" : "View →"}</LinkButton>
            {inline.map((file) => (
              <LinkButton key={file.href} href={file.href} download>
                {file.format}
              </LinkButton>
            ))}
          </div>
        )}
      </div>
    </li>
  );
}
