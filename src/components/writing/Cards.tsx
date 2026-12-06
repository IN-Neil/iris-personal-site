import Link from "next/link";
import { monthYear, tagAccent, tagFallback, type Piece } from "@/content/writing";
import { Cover } from "./Cover";

export const chipBase = "inline-flex items-center border px-2 py-0.5 font-pixel text-[0.68rem] uppercase tracking-[0.1em]";

export function TagChip({ tag }: { tag: string }) {
  return <span className={`${chipBase} ${tagAccent[tag] ?? tagFallback}`}>{tag}</span>;
}

export function SampleChip() {
  return <span className={`${chipBase} border-dashed border-poppy/70 text-poppy`}>Sample</span>;
}

const cardBase =
  "group relative flex w-full flex-col border bg-night/70 transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-poppy";

/** One card: cover, title, one-line summary, date and tags. The whole card is one link. */
export function PieceCard({ piece, featured = false }: { piece: Piece; featured?: boolean }) {
  const border = piece.sample || piece.awaiting ? "border-dashed border-poppy/70" : "border-mist/20 hover:border-mist/60";
  const layout = featured ? "md:grid md:grid-cols-[1.35fr_1fr]" : "";
  const title = featured
    ? "text-[1.5rem] leading-[1.25] md:text-[1.9rem]"
    : "text-[1.2rem] leading-[1.3]";

  return (
    <article className={`${cardBase} ${border} ${layout}`}>
      <Cover kind={piece.cover} seed={piece.slug} className={featured ? "md:h-full md:aspect-auto md:min-h-[16rem]" : ""} />
      <div className={`flex flex-1 flex-col gap-3 ${featured ? "p-5 md:p-8" : "p-5"}`}>
        {featured && <p className="font-pixel text-[0.72rem] uppercase tracking-[0.14em] text-mist/60">Featured</p>}
        <h3 className={`font-serif font-semibold text-mist ${title}`}>
          {piece.awaiting ? (
            piece.title
          ) : (
            <Link href={`/writing/${piece.slug}`} className="outline-none after:absolute after:inset-0">
              {piece.title}
            </Link>
          )}
        </h3>
        <p className={`text-mist/75 ${featured ? "text-[1.05rem] leading-[1.6] md:text-[1.1rem]" : "text-[0.95rem] leading-[1.55]"}`}>
          {piece.awaiting ? `Placeholder · ${piece.awaiting}` : piece.summary}
        </p>
        <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2 pt-2">
          {piece.date && <span className="font-pixel text-[0.68rem] uppercase tracking-[0.1em] text-mist/60">{monthYear(piece.date)}</span>}
          {piece.sample && <SampleChip />}
          {piece.tags.map((tag) => (
            <TagChip key={tag} tag={tag} />
          ))}
        </div>
      </div>
    </article>
  );
}
