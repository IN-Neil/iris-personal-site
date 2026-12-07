import type { Metadata } from "next";
import Link from "next/link";
import { Annotation, Kicker, LinkButton, Marker } from "@/components/eportfolio/Parts";
import { PixelArt } from "@/components/eportfolio/PixelArt";
import { Shell } from "@/components/eportfolio/Shell";
import { MiniCard } from "@/components/writing/Cards";
import { ReadingProgress } from "@/components/writing/ReadingProgress";
import { identity } from "@/content/eportfolio";
import { bySlug, monthYear, newestFirst, pagePieces, pieces, reflectionFor } from "@/content/writing";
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
  const body = piece.hasText ? renderBody(piece.slug, piece.pullQuote) : null;
  const toc = body && body.headings.length > 1 ? body.headings : [];
  const more = newestFirst(pieces.filter((p) => p.slug !== piece.slug)).slice(0, 2);
  const reflection = reflectionFor(piece.slug);

  return (
    <Shell current="/writing" belowHeader={<ReadingProgress />}>
      <main className="relative mx-auto flex max-w-[1200px] flex-wrap gap-x-16 gap-y-6 px-6 pt-10 md:px-12 md:pt-[72px]">
        <aside className="flex flex-col gap-10 md:flex-[0_0_220px]">
          <Link href="/writing" className="label inline-flex min-h-11 items-center hover:!text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-poppy">
            ← All writing
          </Link>
          {toc.length > 0 && (
            <nav aria-label={`In this ${piece.kind.toLowerCase().split(" ").pop()}`} className="hidden flex-col gap-1.5 md:flex">
              <span className="label pb-1.5">In this {piece.kind.toLowerCase().split(" ").pop()}</span>
              {toc.map((h, i) => (
                <a
                  key={h.id}
                  href={`#${h.id}`}
                  className={`flex items-center gap-3 py-2.5 text-[17px] leading-[1.3] hover:text-paper ${i === 0 ? "text-paper" : "text-dim"}`}
                >
                  <span aria-hidden="true" className={`h-2 w-2 flex-none border border-amber ${i === 0 ? "bg-amber" : "bg-transparent"}`} />
                  {h.text}
                </a>
              ))}
            </nav>
          )}
        </aside>

        <article className="min-w-0 flex-[999_1_560px]">
          <header className="flex max-w-[840px] flex-col gap-[22px]">
            <Kicker piece={piece} extra={piece.date ? ` · ${monthYear(piece.date)}` : undefined} />
            <h1 className="font-pixel text-[clamp(2rem,6vw,3.75rem)] font-semibold leading-[1.08] text-paper">{piece.title}</h1>
            <p className="text-[21px] leading-[1.5] text-sub md:text-[25px]">{piece.summary}</p>
            <p className="text-[17px] leading-[1.5] text-dim">{piece.meta}</p>
            {piece.assumed && <Marker>Assumed · {piece.assumed}</Marker>}
          </header>

          <figure className="mt-12">
            {piece.scene ? (
              <>
                <div className="h-[200px] overflow-hidden border border-rule md:h-[300px]">
                  <PixelArt name={piece.scene.art} />
                </div>
                <figcaption className="flex flex-wrap justify-between gap-x-6 gap-y-2 pt-3.5 text-[16px] leading-[1.5] text-dim">
                  <span>{piece.scene.caption}</span>
                  {piece.scene.note && (
                    <span className="flex items-center gap-2.5">
                      <span aria-hidden="true" className="label inline-flex h-3.5 w-3.5 items-center justify-center border border-dash !text-[10px] !tracking-normal">
                        i
                      </span>
                      {piece.scene.note}
                    </span>
                  )}
                </figcaption>
              </>
            ) : (
              <div className="aspect-[16/9] max-w-[560px] overflow-hidden border border-rule">
                <PixelArt name={piece.cover} />
              </div>
            )}
          </figure>

          {piece.files && (
            <div className="mt-8 flex max-w-[840px] flex-wrap gap-2" aria-label="Downloads">
              {piece.files.map((file) => (
                <LinkButton key={file.href} href={file.href} download>
                  {file.format}
                </LinkButton>
              ))}
            </div>
          )}

          {body && <div className="article-body" dangerouslySetInnerHTML={{ __html: body.html }} />}

          {reflection && (
            <div className="mt-14 max-w-[700px]">
              <Annotation value={reflection} />
            </div>
          )}

          <div className="mt-[72px] flex max-w-[700px] flex-wrap items-center justify-between gap-4 border-t border-rule pt-7">
            <span className="label">End of {piece.kind.toLowerCase()}</span>
            <Link href="/writing" className="label inline-flex min-h-11 items-center hover:!text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-poppy">
              Back to all writing ↑
            </Link>
          </div>
        </article>
      </main>

      <section aria-labelledby="more" className="relative mx-auto mt-[120px] max-w-[1200px] px-6 md:px-12">
        <h2 id="more" className="mb-6 font-pixel text-[28px] font-medium text-paper">
          Keep reading
        </h2>
        <div className="grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(min(380px,100%),1fr))]">
          {more.map((p) => (
            <MiniCard key={p.slug} piece={p} />
          ))}
        </div>
      </section>
    </Shell>
  );
}
