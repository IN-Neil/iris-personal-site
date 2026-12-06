import { Pixel, waveDataUri } from "@/components/journey/sprites";
import { palette } from "@/lib/journey";
import { LinkButton } from "./Parts";
import { journey } from "@/content/eportfolio";

/**
 * The end of the page: a band of sea with a drifting crest, the candle boat bobbing on it,
 * and the way into the paper-boat journey. The darker overlay keeps text readable (DESIGN.md).
 */
export function Sea({ children }: { children?: React.ReactNode }) {
  const crest = 12;
  return (
    <div className="relative mt-24 md:mt-32">
      <div className="mx-auto flex max-w-[64rem] flex-col items-start gap-5 px-5 pb-0 md:px-10">
        <p className="font-pixel text-[0.72rem] uppercase tracking-[0.14em] text-mist/60 md:text-[0.78rem]">One more thing</p>
        <p className="max-w-[28rem] text-[1.05rem] leading-[1.6] text-mist/90 md:text-[1.1rem]">
          This site also holds a story, told as a paper boat’s night crossing.
        </p>
        <LinkButton href={journey.href}>{journey.label} →</LinkButton>
      </div>
      <div className="relative mt-10">
        <div className="boat pointer-events-none absolute bottom-[calc(100%-10px)] left-[58%] w-[7rem] md:left-[72%] md:w-[9rem]" aria-hidden="true">
          <Pixel name="boatLit" />
        </div>
        <div
          aria-hidden="true"
          className="sea-crest absolute inset-x-0"
          style={{
            top: -crest,
            height: crest,
            backgroundImage: waveDataUri(palette.ocean, 0.25),
            backgroundSize: `72px ${crest}px`,
            backgroundRepeat: "repeat-x",
            animationDuration: "18s",
            animationDirection: "reverse",
          }}
        />
        <div className="relative bg-ocean">
          <div aria-hidden="true" className="absolute inset-0 -top-3 bg-night/45" />
          <div className="relative mx-auto max-w-[64rem] px-5 py-10 md:px-10">{children}</div>
        </div>
      </div>
    </div>
  );
}
