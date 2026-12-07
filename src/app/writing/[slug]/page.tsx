import type { Metadata } from "next";
import Link from "next/link";
import { Annotation, LinkButton, Marker, PixelText } from "@/components/eportfolio/Parts";
import { Shell } from "@/components/eportfolio/Shell";
import { PieceCard, SampleChip, TagChip } from "@/components/writing/Cards";
import { Cover } from "@/components/writing/Cover";
import { identity } from "@/content/eportfolio";
import { bySlug, monthYear, newestFirst, pagePieces, reflectionFor } from "@/content/writing";
import { renderBody } from "@/lib/writing-body";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => pagePieces().map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const piece = bySlug((await params).slug)!;
  return { title: `${piece.title} — ${identity.name.display}`, description: piece.summary };
}

export default async function PiecePage({ params }: Props) {
  const piece = bySlug((await params).slug)!;
  const body = piece.hasText ? renderBody(piece.slug) : null;
  const more = newestFirst(pagePieces().filter((p) => p.slug !== piece.slug && !p.sample)).slice(0, 2);

  return (
    <Shell
      current="/writing"
      label="Writing"
      footer={
        <p className="font-pixel text-[0.72rem] uppercase tracking-[0.14em] text-mist/60 md:text-[0.78rem]">
          <PixelText text={identity.name.display} /> · {identity.course}
        </p>
      }
    >
      <main className="relative mx-auto w-full max-w-[64rem] px-5 md:px-10">
        <article className="mt-10 md:mt-16">
          <Link
            href="/writing"
            className="inline-flex min-h-11 items-center font-pixel text-[0.78rem] uppercase tracking-[0.1em] text-mist/75 hover:text-mist focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-poppy"
          >
            ← All writing
          </Link>

          <header className="mt-4 max-w-[48rem]">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              {piece.date && <span className="font-pixel text-[0.72rem] uppercase tracking-[0.14em] text-mist/60">{monthYear(piece.date)}</span>}
              {piece.sample && <SampleChip />}
              {piece.tags.map((tag) => (
                <TagChip key={tag} tag={tag} />
              ))}
            </div>
            <h1 className="mt-4 font-pixel text-[clamp(1.7rem,4.6vw,2.9rem)] font-bold leading-[1.15] text-mist">
              <PixelText text={piece.title} />
            </h1>
            <p className="mt-4 text-[1.05rem] leading-[1.6] text-mist/75 md:text-[1.15rem]">{piece.summary}</p>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-mist/60">{piece.meta}</p>
            {piece.sample && <Marker>Sample · made-up content, never ships</Marker>}
            {piece.assumed && <Marker>Assumed · {piece.assumed}</Marker>}
          </header>

          <Cover kind={piece.cover} seed={piece.slug} className="mt-8 max-w-[28rem] border border-mist/20" />

          {piece.files && (
            <div className="mt-6 flex max-w-[48rem] flex-wrap gap-2" aria-label="Downloads">
              {piece.files.map((file) => (
                <LinkButton key={file.href} href={file.href} download>
                  {file.format}
                </LinkButton>
              ))}
            </div>
          )}

          {body && (
            <div className="mt-10 border-t border-mist/20 pt-8">
              <div className="prose-night" dangerouslySetInnerHTML={{ __html: body }} />
            </div>
          )}

          {reflectionFor(piece.slug) && (
            <div className="mt-12 max-w-[48rem]">
              <Annotation value={reflectionFor(piece.slug)!} />
            </div>
          )}
        </article>

        {more.length > 0 && (
          <section aria-labelledby="more-heading" className="mt-20">
            <h2 id="more-heading" className="font-pixel text-[1.5rem] font-medium leading-[1.3] text-mist">
              More writing
            </h2>
            <ul className="mt-6 grid gap-6 md:grid-cols-2">
              {more.map((p) => (
                <li key={p.slug} className="flex">
                  <PieceCard piece={p} />
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
    </Shell>
  );
}
