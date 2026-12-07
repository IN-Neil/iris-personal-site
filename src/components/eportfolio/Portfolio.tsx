import { Annotation, LinkButton, PixelText, VoicedText, WorkItem } from "@/components/eportfolio/Parts";
import { Shell } from "@/components/eportfolio/Shell";
import { identity, itemsFor, sections } from "@/content/eportfolio";
import { links } from "@/content/site";

/** The ePortfolio home: Home, Major assignments, Colloquy & Teaching Presentation, each with its reflection. */
export function Portfolio() {
  const home = sections.find((s) => s.id === "home")!;
  const rest = sections.filter((s) => s.id !== "home");

  return (
    <Shell current="/">
      <main className="relative mx-auto max-w-[1200px] px-6 md:px-12">
        <section id="home" aria-labelledby="home-heading" className="scroll-mt-6 pb-4 pt-16 md:pt-28">
          <p className="label">{identity.course}</p>
          <div className="mt-5">
            <div>
              <h1 id="home-heading" className="font-pixel text-[clamp(2.5rem,7vw,4.5rem)] font-semibold leading-[1.05] text-paper">
                <PixelText text={identity.name.display} />
              </h1>
              <div className="mt-6">
                <VoicedText value={identity.bio} className="max-w-[40rem] text-[22px] leading-[1.5] text-soft" />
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
          <section key={section.id} id={section.id} aria-labelledby={`${section.id}-heading`} className="mt-20 scroll-mt-6 md:mt-28">
            <h2 id={`${section.id}-heading`} className="font-pixel text-[clamp(1.75rem,4vw,2.5rem)] font-medium leading-[1.2] text-paper">
              {section.heading}
            </h2>
            <ul className="mt-6 border-b border-rule">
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
