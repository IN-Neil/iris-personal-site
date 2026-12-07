import { HomeCard, LinkSolid, PixelText, SectionReflection, VoicedText } from "@/components/eportfolio/Parts";
import { Shell } from "@/components/eportfolio/Shell";
import { identity, itemsFor, sections } from "@/content/eportfolio";

/** The ePortfolio home (home mock-up): name and bio, then the two sections, each with its reflection. */
export function Portfolio() {
  return (
    <Shell current="/">
      <main className="relative mx-auto max-w-[1200px] px-6 md:px-12">
        <section id="home" aria-labelledby="home-heading" className="flex scroll-mt-6 flex-col gap-10 pb-16 pt-16 md:pb-24 md:pt-[104px]">
          <div className="flex flex-col gap-[18px]">
            <p className="label">{identity.course}</p>
            <h1 id="home-heading" className="font-pixel text-[clamp(2.25rem,9vw,5.25rem)] font-semibold leading-none text-paper">
              <PixelText text={identity.name.display} />
            </h1>
          </div>
          <div className="flex max-w-[52rem] flex-col gap-7">
            <VoicedText value={identity.bio} className="text-[22px] leading-[1.55] text-copy" />
            <div className="pt-1">
              <LinkSolid href="/writing" deep>
                All writing →
              </LinkSolid>
            </div>
          </div>
        </section>

        <div className="flex flex-col gap-24">
          {sections.map((section) => (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-heading`} className="flex scroll-mt-6 flex-col gap-6">
              <h2 id={`${section.id}-heading`} className="font-pixel text-[clamp(1.75rem,4vw,2.25rem)] font-medium leading-[1.1] text-paper">
                {section.heading}
              </h2>
              <div className="grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(min(340px,100%),1fr))]">
                {itemsFor(section.id).map((piece) => (
                  <HomeCard key={piece.slug} piece={piece} />
                ))}
              </div>
              <SectionReflection label={section.label} value={section.annotation} />
            </section>
          ))}
        </div>
      </main>
    </Shell>
  );
}
