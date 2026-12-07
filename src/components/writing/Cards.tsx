import Link from "next/link";
import { Kicker } from "@/components/eportfolio/Parts";
import { PixelArt } from "@/components/eportfolio/PixelArt";
import type { Piece } from "@/content/writing";

/** The big card at the top of /writing (mock-up: cover 7 parts, text 5 parts). */
export function FeaturedCard({ piece }: { piece: Piece }) {
  return (
    <article className="folio-card relative flex flex-wrap border border-rule">
      <div className="min-h-[260px] flex-[7_1_460px] overflow-hidden border-rule md:min-h-[380px] md:border-r">
        <PixelArt name={piece.cover} />
      </div>
      <div className="flex flex-[5_1_340px] flex-col justify-center gap-5 px-6 py-10 md:px-12 md:pb-11 md:pt-12">
        <Kicker piece={piece} />
        <h2 className="text-[36px] font-bold leading-[1.08] text-paper md:text-[48px]">
          <Link href={`/writing/${piece.slug}`} className="outline-none after:absolute after:inset-0 focus-visible:after:outline-2 focus-visible:after:outline-poppy">
            {piece.title}
          </Link>
        </h2>
        <p className="text-[21px] leading-[1.55] text-soft">{piece.summary}</p>
        <span className="go label mt-2">{piece.cta} →</span>
      </div>
    </article>
  );
}

/** A smaller card in the grid (mock-up: 16:9 cover, 24px padding). */
export function PieceCard({ piece }: { piece: Piece }) {
  return (
    <article className="folio-card relative flex min-w-0 flex-col border border-rule bg-page">
      <div className="aspect-[16/9] overflow-hidden border-b border-rule">
        <PixelArt name={piece.cover} />
      </div>
      <div className="flex flex-grow flex-col gap-3.5 px-6 pb-[22px] pt-6">
        <Kicker piece={piece} />
        <h3 className="text-[27px] font-bold leading-[1.2] text-paper">
          <Link href={`/writing/${piece.slug}`} className="outline-none after:absolute after:inset-0 focus-visible:after:outline-2 focus-visible:after:outline-poppy">
            {piece.title}
          </Link>
        </h3>
        <p className="text-[18px] leading-[1.55] text-soft">{piece.summary}</p>
        <span className="go label mt-auto pt-2.5">{piece.cta} →</span>
      </div>
    </article>
  );
}

/** The compact "Keep reading" card at the end of an article (mock-up: 168px cover beside the text). */
export function MiniCard({ piece }: { piece: Piece }) {
  return (
    <article className="folio-card relative flex min-w-0 items-stretch border border-rule">
      <div className="w-[120px] flex-none overflow-hidden border-r border-rule md:w-[168px]">
        <PixelArt name={piece.cover} />
      </div>
      <div className="flex min-w-0 flex-col justify-center gap-2.5 px-6 py-5">
        <Kicker piece={piece} />
        <span className="text-[23px] font-bold leading-[1.25] text-paper">
          <Link href={`/writing/${piece.slug}`} className="outline-none after:absolute after:inset-0 focus-visible:after:outline-2 focus-visible:after:outline-poppy">
            {piece.title}
          </Link>
        </span>
      </div>
    </article>
  );
}
