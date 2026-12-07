import { HomeCard, LinkSolid, VoicedText } from "@/components/eportfolio/Parts";
import { ReflectionToggle } from "@/components/eportfolio/ReflectionToggle";
import { Shell } from "@/components/eportfolio/Shell";
import { identity, itemsFor, sections } from "@/content/eportfolio";
import { links } from "@/content/site";

/** The ePortfolio home (home mock-up): name and bio, then the two sections, each with its reflection. */
export function Portfolio() {
  return (
    <Shell current="/">
      <main className="relative mx-auto max-w-[1200px] px-6 md:px-12">
        <section id="home" aria-labelledby="home-heading" className="flex scroll-mt-6 flex-col gap-10 pb-16 pt-16 md:pb-24 md:pt-[104px]">
          <div className="flex flex-col gap-[18px]">
            <p className="label">{identity.course}</p>
            <h1 id="home-heading" className="font-pixel text-[clamp(2.75rem,9vw,5.25rem)] font-semibold leading-none text-paper">
              {identity.name.headline}
            </h1>
            <p className="text-[17px] leading-[1.4] text-dim">{identity.name.subname}</p>
          </div>
          <div className="flex flex-wrap items-start gap-16">
            <div className="flex min-w-0 max-w-[820px] flex-[1_1_560px] flex-col gap-7">
              <VoicedText value={identity.bio} className="text-[22px] leading-[1.55] text-copy" />
              <div className="flex flex-wrap items-center gap-x-7 gap-y-2 pt-1">
                <LinkSolid href="/writing" deep>
                  All writing →
                </LinkSolid>
                {links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    {...(link.external ? { target: "_blank", rel: "noreferrer" } : {})}
                    className="label inline-flex min-h-11 items-center hover:!text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-poppy"
                  >
                    {link.label}
                    {link.external ? <span aria-hidden="true">&nbsp;↗</span> : null}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <div className="flex flex-col gap-24">
          {sections.map((section) => (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-heading`} className="flex scroll-mt-6 flex-col gap-6">
              <ReflectionToggle id={section.id} heading={section.heading} value={section.annotation} />
              <div className="grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(min(340px,100%),1fr))]">
                {itemsFor(section.id).map((piece) => (
                  <HomeCard key={piece.slug} piece={piece} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>
    </Shell>
  );
}
