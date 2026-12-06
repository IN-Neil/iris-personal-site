import { Annotation, LinkButton, Marker, PixelText, VoicedText, WorkItem } from "@/components/eportfolio/Parts";
import { Shell } from "@/components/eportfolio/Shell";
import { identity, itemsFor, sections } from "@/content/eportfolio";
import { links } from "@/content/site";

const pixelLabel = "font-pixel text-[0.72rem] uppercase tracking-[0.14em] text-mist/60 md:text-[0.78rem]";

/** The ePortfolio home: Home, Major assignments, Colloquy & Teaching Presentation, each with its reflection. */
export function Portfolio() {
  const home = sections.find((s) => s.id === "home")!;
  const rest = sections.filter((s) => s.id !== "home");

  return (
    <Shell
      current="/"
      label={identity.course}
      footer={
        <p className={pixelLabel}>
          <PixelText text={identity.name.display} /> · {identity.course}
        </p>
      }
    >
      <main className="relative mx-auto w-full max-w-[64rem] px-5 md:px-10">
        <section id="home" aria-labelledby="home-heading" className="mt-12 scroll-mt-6 md:mt-20">
          <div className="grid gap-8 md:grid-cols-[17rem_1fr] md:gap-12">
            <div>
              {"src" in identity.photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={identity.photo.src}
                  alt={identity.photo.alt}
                  className="aspect-[4/5] w-full max-w-[11rem] border border-mist/30 object-cover md:max-w-[17rem]"
                />
              ) : (
                <div
                  role="img"
                  aria-label="Photo placeholder"
                  className="flex aspect-[4/5] w-full max-w-[11rem] items-center justify-center border border-dashed border-poppy/70 bg-night/60 p-4 text-center md:max-w-[17rem]"
                >
                  <span className="font-pixel text-[0.78rem] uppercase tracking-[0.1em] text-poppy">Photo placeholder</span>
                </div>
              )}
            </div>
            <div>
              <h1 id="home-heading" className="font-pixel text-[clamp(2rem,6vw,3.6rem)] font-bold leading-[1.1] text-mist">
                <PixelText text={identity.name.display} />
              </h1>
              {identity.name.assumed && <Marker>Assumed · {identity.name.assumed}</Marker>}
              <div className="mt-6">
                <VoicedText value={identity.bio} className="max-w-[36rem] text-[1.1rem] leading-[1.65] text-mist/90 md:text-[1.2rem]" />
              </div>
              <nav aria-label="Elsewhere" className="mt-8 flex flex-wrap gap-2">
                <LinkButton href="/writing">All writing →</LinkButton>
                {links.map((link) => (
                  <LinkButton key={link.label} href={link.href} external={link.external}>
                    {link.label}
                  </LinkButton>
                ))}
              </nav>
            </div>
          </div>
          <Annotation value={home.annotation} />
        </section>

        {rest.map((section) => (
          <section key={section.id} id={section.id} aria-labelledby={`${section.id}-heading`} className="mt-16 scroll-mt-6 md:mt-24">
            <p className={pixelLabel}>{section.label}</p>
            <h2
              id={`${section.id}-heading`}
              className="mt-3 font-pixel text-[1.5rem] font-medium leading-[1.3] text-mist md:text-[1.8rem]"
            >
              {section.heading}
            </h2>
            <ul className="mt-6 border-b border-mist/20">
              {itemsFor(section.id).map((piece) => (
                <WorkItem key={piece.slug} piece={piece} />
              ))}
            </ul>
            <Annotation value={section.annotation} />
          </section>
        ))}
      </main>
    </Shell>
  );
}
