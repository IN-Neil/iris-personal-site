import Link from "next/link";
import { PixelArt } from "@/components/eportfolio/PixelArt";
import { journey, nav, unresolved } from "@/content/eportfolio";
import { LinkSolid } from "@/components/eportfolio/Parts";

/**
 * Every portfolio page (mock-up values): page color, starfield and moon behind the top 440px,
 * header with the IRIS wordmark and nav, and the closing "One more thing" with the sea.
 */
export function Shell({
  current,
  children,
  belowHeader,
}: {
  /** href of the nav item this page belongs to */
  current: string;
  children: React.ReactNode;
  /** rendered between the header and the page (the article's reading progress) */
  belowHeader?: React.ReactNode;
}) {
  const open = unresolved();
  return (
    <div className="folio relative min-h-screen overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[440px]">
        <PixelArt name="stars" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute right-[56px] top-[28px] hidden h-[72px] w-[72px] min-[1360px]:block">
        <PixelArt name="moon" fit="meet" />
      </div>

      <header className="folio-header relative mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-6 px-12 pt-6">
        <Link href="/" className="py-2.5 font-pixel text-[22px] font-semibold tracking-[0.08em] text-paper hover:text-white">
          IRIS
        </Link>
        <nav aria-label="Main" className="flex flex-wrap items-center gap-x-8">
          {nav.map((item) => {
            const active = item.href === current;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`label focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-poppy ${
                  active ? "border-b-2 border-paper pb-2.5 pt-3.5 !text-paper" : "pb-3 pt-3.5 hover:!text-paper"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </header>

      {belowHeader}

      {open.length > 0 && (
        <details className="relative mx-auto mt-6 max-w-[1200px] border border-dashed border-poppy/70 bg-page/80 p-3 text-[0.95rem] text-text md:mx-12 lg:mx-auto">
          <summary className="cursor-pointer text-poppy">Draft build · {open.length} items still unconfirmed</summary>
          <ul className="mt-3 space-y-2">
            {open.map((u, i) => (
              <li key={i}>
                <strong className="font-bold text-paper">{u.where}:</strong> {u.what}
              </li>
            ))}
          </ul>
        </details>
      )}

      {children}

      <section aria-labelledby="journey" className="mt-[120px]">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-end justify-between gap-8 px-6 md:px-12">
          <div className="flex max-w-[560px] flex-col gap-3.5">
            <h2 id="journey" className="label font-normal">
              One more thing
            </h2>
            <p className="text-[26px] leading-[1.4] text-paper">This site also holds a story, told as a paper boat’s night crossing.</p>
          </div>
          <LinkSolid href={journey.href}>{journey.label} →</LinkSolid>
        </div>
        <div className="mt-12 h-[120px] md:h-[200px]" aria-hidden="true">
          <PixelArt name="sea" />
        </div>
      </section>
    </div>
  );
}
