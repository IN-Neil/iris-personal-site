import { Pixel } from "@/components/journey/sprites";

// Deterministic star field (same recipe as the journey's Stage) so server and client match.
const round = (n: number) => Math.round(n * 1000) / 1000;
const stars = Array.from({ length: 70 }, (_, i) => {
  const seed = Math.sin(i * 12.9898) * 43758.5453;
  const frac = (n: number) => n - Math.floor(n);
  return {
    x: round(frac(seed) * 100),
    y: round(frac(seed * 1.7) * 92 + 2),
    size: i % 9 === 0 ? 3 : i % 3 === 0 ? 2 : 1,
    delay: round(frac(seed * 2.3) * 4),
  };
});

/**
 * The top of the page: stars, the moon and a cloud bank on the night sky, fading into the
 * page background. Decorative only. Same sprites and motion as the journey (DESIGN.md).
 */
export function Sky() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-[40rem] overflow-hidden"
      style={{ maskImage: "linear-gradient(to bottom, black 55%, transparent)" }}
    >
      {stars.map((star, i) => (
        <span
          key={i}
          className="star absolute bg-ivory"
          style={{ left: `${star.x}%`, top: `${star.y}%`, width: star.size, height: star.size, opacity: 0.9, animationDelay: `${star.delay}s` }}
        />
      ))}
      <div className="absolute -left-[6%] top-[3%] w-[26rem] max-w-[70%] opacity-40">
        <Pixel name="cloudBank" />
      </div>
      <div className="absolute right-[5%] top-[6.25rem] w-[3.5rem] md:right-[3%] md:w-[6rem]">
        <Pixel name="moon" />
      </div>
    </div>
  );
}
