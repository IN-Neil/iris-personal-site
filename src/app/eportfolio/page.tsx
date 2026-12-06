import type { Metadata } from "next";
import Link from "next/link";
import { Annotation, Marker, VoicedText, WorkItem } from "@/components/eportfolio/Parts";
import { identity, sections, unresolved } from "@/content/eportfolio";

export const metadata: Metadata = {
  title: `${identity.name.display} — ePortfolio`,
  description: identity.course,
};

const pixelLabel = "font-pixel text-[0.72rem] uppercase tracking-[0.14em] text-mist/60 md:text-[0.78rem]";
const navLink =
  "inline-flex min-h-11 items-center px-1 font-pixel text-[0.78rem] uppercase tracking-[0.1em] text-mist/75 hover:text-mist focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-poppy";

export default function EPortfolio() {
  const open = unresolved();
  const home = sections.find((s) => s.id === "home")!;
  const rest = sections.filter((s) => s.id !== "home");

  return (
    <main className="mx-auto w-full max-w-[64rem] px-5 pb-24 pt-6 md:px-10">
      {open.length > 0 && (
        <details className="mb-6 border border-dashed border-poppy/70 p-3 text-[0.9rem] text-mist/80">
          <summary className="cursor-pointer font-pixel text-[0.78rem] uppercase tracking-[0.1em] text-poppy">
            Draft build · {open.length} items still unconfirmed
          </summary>
          <ul className="mt-3 space-y-2">
            {open.map((u, i) => (
              <li key={i}>
                <strong className="font-semibold text-mist">{u.where}:</strong> {u.what}
              </li>
            ))}
          </ul>
        </details>
      )}

      <nav aria-label="ePortfolio" className="flex flex-wrap items-center justify-between gap-x-5 gap-y-1">
        <Link href="/" className={navLink}>
          ← The story
        </Link>
        <ul className="flex flex-wrap gap-x-4">
          {sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className={navLink}>
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section id="home" aria-labelledby="home-heading" className="mt-10 scroll-mt-6 md:mt-16">
        <p className={pixelLabel}>{identity.course}</p>
        <div className="mt-6 grid gap-8 md:grid-cols-[17rem_1fr] md:gap-12">
          <div>
            {"src" in identity.photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={identity.photo.src}
                alt={identity.photo.alt}
                className="aspect-[4/5] w-full max-w-[17rem] border border-mist/30 object-cover"
              />
            ) : (
              <div
                role="img"
                aria-label="Photo placeholder"
                className="flex aspect-[4/5] w-full max-w-[17rem] items-center justify-center border border-dashed border-poppy/70 p-4 text-center"
              >
                <span className="font-pixel text-[0.78rem] uppercase tracking-[0.1em] text-poppy">Photo placeholder</span>
              </div>
            )}
          </div>
          <div>
            <h1 id="home-heading" className="font-pixel text-[clamp(2rem,6vw,3.6rem)] font-bold leading-[1.1] text-mist">
              {identity.name.display.split(/([()])/).map((part, i) =>
                part === "(" || part === ")" ? (
                  // Pixelify draws parentheses like braces, so use the serif glyphs.
                  <span key={i} className="font-serif font-normal">
                    {part}
                  </span>
                ) : (
                  part
                ),
              )}
            </h1>
            {identity.name.assumed && <Marker>Assumed · {identity.name.assumed}</Marker>}
            <div className="mt-6">
              <VoicedText value={identity.bio} className="max-w-[36rem] text-[1.1rem] leading-[1.65] text-mist/90 md:text-[1.2rem]" />
            </div>
          </div>
        </div>
        <Annotation value={home.annotation} />
      </section>

      {rest.map((section) => (
        <section
          key={section.id}
          id={section.id}
          aria-labelledby={`${section.id}-heading`}
          className="mt-16 scroll-mt-6 md:mt-24"
        >
          <p className={pixelLabel}>{section.label}</p>
          <h2 id={`${section.id}-heading`} className="mt-3 font-pixel text-[1.5rem] font-medium leading-[1.3] text-mist md:text-[1.8rem]">
            {section.heading}
          </h2>
          <ul className="mt-6 border-b border-mist/20">
            {section.items.map((item) => (
              <WorkItem key={item.id} item={item} />
            ))}
          </ul>
          <Annotation value={section.annotation} />
        </section>
      ))}

      <footer className="mt-20 border-t border-mist/20 pt-6">
        <Link href="/" className={navLink}>
          ← Back to the story
        </Link>
        <p className={`mt-4 ${pixelLabel}`}>{identity.name.display} · {identity.course}</p>
      </footer>
    </main>
  );
}
