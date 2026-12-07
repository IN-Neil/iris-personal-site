import type { Metadata } from "next";
import { PixelText } from "@/components/eportfolio/Parts";
import { Shell } from "@/components/eportfolio/Shell";
import { WritingGrid } from "@/components/writing/WritingGrid";
import { identity } from "@/content/eportfolio";
import { pieces } from "@/content/writing";

export const metadata: Metadata = {
  title: `Writing — ${identity.name.display}`,
  description: "Essays, reflections, a colloquy, a teaching presentation and art reviews.",
};

export default function WritingPage() {
  return (
    <Shell
      current="/writing"
      label="Writing"
      footer={
        <p className="font-serif text-[1rem] tracking-[0.02em] text-mist/75 md:text-[0.78rem]">
          <PixelText text={identity.name.display} /> · {identity.course}
        </p>
      }
    >
      <main className="relative mx-auto w-full max-w-[64rem] px-5 md:px-10">
        <header className="mt-12 md:mt-20">
          <p className="font-serif text-[1rem] tracking-[0.02em] text-mist/75 md:text-[0.78rem]">Everything I’ve written or presented</p>
          <h1 className="mt-3 font-pixel text-[clamp(2rem,6vw,3.6rem)] font-bold leading-[1.1] text-mist">Writing</h1>
        </header>
        <section aria-label="All writing" className="mt-12">
          <WritingGrid pieces={pieces} />
        </section>
      </main>
    </Shell>
  );
}
