import type { Metadata } from "next";
import { Shell } from "@/components/eportfolio/Shell";
import { FeaturedCard, PieceCard } from "@/components/writing/Cards";
import { identity } from "@/content/eportfolio";
import { courseAccent, newestFirst, pieces, writingIntro } from "@/content/writing";

export const metadata: Metadata = {
  title: `Writing — ${identity.name.display}`,
  description: "Essays, colloquy notes, a teaching presentation and an art review.",
};

export default function WritingPage() {
  const featured = pieces.find((p) => p.featured)!;
  const rest = newestFirst(pieces.filter((p) => p !== featured));
  const courses = [...new Set(pieces.map((p) => p.course))];

  return (
    <Shell current="/writing">
      <main className="relative mx-auto max-w-[1200px] px-6 md:px-12">
        <section className="flex flex-col gap-5 pb-16 pt-16 md:pt-28">
          <p className="label">Everything I’ve written or presented</p>
          <h1 className="font-pixel text-[clamp(3.5rem,12vw,7rem)] font-semibold leading-[0.95] tracking-[0.01em] text-paper">Writing</h1>
          <p className="max-w-[520px] text-[22px] leading-[1.5] text-soft">{writingIntro}</p>
        </section>

        <ul aria-label="Courses" className="mb-10 flex flex-wrap items-center gap-7 border-b border-rule pb-5">
          {courses.map((course) => (
            <li key={course} className="label flex items-center gap-2.5">
              <span className={`h-2.5 w-2.5 ${courseAccent[course].bg}`} />
              {course} · {courseAccent[course].name}
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-6">
          <FeaturedCard piece={featured} />
          <div className="grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr))]">
            {rest.map((piece) => (
              <PieceCard key={piece.slug} piece={piece} />
            ))}
          </div>
        </div>
      </main>
    </Shell>
  );
}
