import { Pixel } from "@/components/journey/sprites";
import type { CoverKind } from "@/content/writing";
import { palette } from "@/lib/journey";

/**
 * Card covers: small pixel scenes in the site's own palette and sprites (DESIGN.md "Card covers").
 * A 128×72 grid (16:9). Everything is rects with crisp edges; stars are seeded by the slug so
 * each card's sky differs but never changes between renders. No photos, no stock art.
 */

const W = 128;
const H = 72;
const SEA_Y = 62;

const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
const rand = (seed: number) => {
  let x = seed || 1;
  return () => {
    x ^= x << 13; x >>>= 0;
    x ^= x >>> 17;
    x ^= x << 5; x >>>= 0;
    return x / 0xffffffff;
  };
};

type R = { x: number; y: number; w: number; h: number; fill: string; opacity?: number };
const cell = (x: number, y: number, fill: string, w = 1, h = 1, opacity?: number): R => ({
  x: x * 2, y: y * 2, w: w * 2, h: h * 2, fill, opacity,
});

function stars(seed: string): R[] {
  const next = rand(hash(seed));
  return Array.from({ length: 34 }, () => {
    const big = next() > 0.82;
    return { x: Math.floor(next() * 63) * 2, y: Math.floor(next() * 26) * 2, w: big ? 2 : 1, h: big ? 2 : 1, fill: palette.ivory, opacity: 0.35 + next() * 0.55 };
  });
}

/** A stepped sea strip along the bottom, with a crest row. */
function sea(): R[] {
  const out: R[] = [
    { x: 0, y: SEA_Y, w: W, h: H - SEA_Y, fill: palette.ocean, opacity: 0.5 },
    { x: 0, y: SEA_Y + 4, w: W, h: H - SEA_Y - 4, fill: palette.ocean, opacity: 0.35 },
  ];
  for (let x = 0; x < W; x += 16) {
    out.push({ x: x + 2, y: SEA_Y - 2, w: 8, h: 2, fill: palette.ocean, opacity: 0.5 });
    out.push({ x: x + 6, y: SEA_Y - 2, w: 4, h: 1, fill: palette.ivory, opacity: 0.25 });
  }
  return out;
}

const dist = (x: number, y: number, cx: number, cy: number) => Math.hypot(x - cx, y - cy);

/** A clock a minute before midnight: the deadline. */
function clock(): R[] {
  const cx = 32, cy = 15, out: R[] = [];
  for (let y = 0; y < 31; y++) {
    for (let x = 12; x < 53; x++) {
      const d = dist(x + 0.5, y + 0.5, cx, cy);
      if (d >= 10 && d < 11.6) out.push(cell(x, y, palette.ivory));
      else if (d < 10 && d >= 9) out.push(cell(x, y, palette.slate, 1, 1, 0.5));
    }
  }
  // ticks at 12, 3, 6, 9
  out.push(cell(31, 5, palette.peach, 2, 2), cell(31, 24, palette.shell, 2, 1), cell(21, 14, palette.shell, 1, 2), cell(42, 14, palette.shell, 1, 2));
  // 11:59. The hour hand is short and wide; the minute hand is long and thin, just left of 12.
  out.push(cell(31, 10, palette.peach, 2, 5));
  for (let i = 0; i < 9; i++) out.push(cell(i > 6 ? 30 : 31, 14 - i, palette.ivory));
  out.push(cell(31, 14, palette.ivory, 2, 2));
  return out;
}

/** A standing stone made of many different small tiles. */
function menhir(): R[] {
  const next = rand(hash("menhir"));
  const tones = [palette.shell, palette.shell, palette.sandstone, palette.ivory, palette.shell, palette.moss, palette.sandstone];
  // tiles per row: a narrow peak, then a tall body that pinches a little at the waist
  const widths = [2, 3, 4, 4, 5, 5, 5, 5, 4, 5, 5, 6, 6, 6, 6, 6];
  const out: R[] = [];
  widths.forEach((n, r) => {
    const lean = Math.round(Math.sin(r * 0.5) * 2);
    const x0 = 64 - Math.floor((n * 7) / 2) + lean;
    for (let i = 0; i < n; i++) {
      if (r === 1 && i === 1) continue; // the notch at the peak
      out.push({ x: x0 + i * 7, y: 8 + r * 3.4, w: 6, h: 3, fill: tones[Math.floor(next() * tones.length)], opacity: 0.78 + next() * 0.22 });
    }
  });
  return out;
}

function bubble(x: number, y: number, w: number, h: number, tail: "l" | "r", color: string): R[] {
  const out: R[] = [
    cell(x, y, palette.slate, w, h, 0.0),
    cell(x + 1, y, color, w - 2), cell(x + 1, y + h - 1, color, w - 2),
    cell(x, y + 1, color, 1, h - 2), cell(x + w - 1, y + 1, color, 1, h - 2),
  ];
  const tx = tail === "l" ? x + 3 : x + w - 5;
  out.push(cell(tx, y + h, color, 2), cell(tx + (tail === "l" ? -1 : 1), y + h + 1, color, 1), cell(tx + (tail === "l" ? -2 : 2), y + h + 2, color));
  return out;
}

function bubbles(): R[] {
  const out: R[] = [];
  // fills first, so the second bubble sits in front
  out.push(cell(6, 5, "var(--color-night)", 26, 14), ...bubble(6, 5, 26, 14, "l", palette.ivory));
  out.push(cell(26, 14, "var(--color-night)", 26, 12), ...bubble(26, 14, 26, 12, "r", palette.surf));
  [[12, 12], [16, 12], [20, 12]].forEach(([x, y]) => out.push(cell(x, y, palette.peach, 2, 2)));
  [[34, 20], [38, 20], [42, 20]].forEach(([x, y]) => out.push(cell(x, y, palette.shell, 2, 2)));
  return out;
}

/** The light bulb of an idea, before it is made. */
function bulb(): R[] {
  const cx = 32, cy = 13, out: R[] = [];
  for (let y = 0; y < 26; y++) {
    for (let x = 18; x < 47; x++) {
      const d = dist(x + 0.5, y + 0.5, cx, cy);
      if (d < 7) out.push(cell(x, y, palette.peach, 1, 1, d > 5.5 ? 0.8 : 1));
    }
  }
  out.push(cell(27, 9, palette.ivory, 2, 3, 0.9), cell(29, 8, palette.ivory, 2, 1, 0.9));
  out.push(cell(29, 20, palette.shell, 6, 2), cell(30, 22, palette.slate, 4, 1), cell(29, 23, palette.shell, 6, 1), cell(31, 24, palette.slate, 2, 1));
  // rays
  [[32, 1, 1, 2], [32, 25, 0, 0], [20, 3, 2, 1], [43, 3, 2, 1], [16, 12, 2, 1], [46, 12, 2, 1]].forEach(([x, y, w, h]) => {
    if (w && h) out.push(cell(x, y, palette.ivory, w, h, 0.6));
  });
  return out;
}

const scenes: Record<CoverKind, () => R[]> = {
  clock,
  menhir,
  bubbles,
  bulb,
  moon: () => [],
  lighthouse: () => [],
  cabin: () => [],
  boat: () => [],
};

export function Cover({ kind, seed, className = "" }: { kind: CoverKind; seed: string; className?: string }) {
  const rects = [...stars(seed), ...scenes[kind](), ...sea()];
  return (
    <div className={`relative aspect-[16/9] w-full overflow-hidden bg-night ${className}`} aria-hidden="true">
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" shapeRendering="crispEdges" preserveAspectRatio="xMidYMid slice">
        {rects.map((r, i) => (
          <rect key={i} x={r.x} y={r.y} width={r.w} height={r.h} fill={r.fill} opacity={r.opacity} />
        ))}
      </svg>
      {kind === "moon" && (
        <>
          <div className="absolute left-[8%] top-[10%] w-[34%] opacity-40"><Pixel name="cloudBank" /></div>
          <div className="absolute left-[62%] top-[14%] w-[17%]"><Pixel name="moon" /></div>
        </>
      )}
      {kind === "lighthouse" && (
        <>
          <div className="absolute left-[14%] top-[7%] w-[10%]"><Pixel name="moon" /></div>
          <div className="absolute bottom-[8%] left-[58%] w-[12%]"><Pixel name="lighthouse" /></div>
        </>
      )}
      {kind === "boat" && (
        <>
          <div className="absolute left-[8%] top-[10%] w-[34%] opacity-40"><Pixel name="cloudBank" /></div>
          <div className="absolute left-[68%] top-[12%] w-[14%]"><Pixel name="moon" /></div>
          <div className="boat absolute bottom-[10%] left-[30%] w-[34%]"><Pixel name="boatLit" /></div>
        </>
      )}
      {kind === "cabin" && (
        <>
          <div className="absolute left-[12%] top-[8%] w-[30%] opacity-40"><Pixel name="cloudBank" /></div>
          <div className="absolute bottom-[8%] left-[36%] w-[30%]"><Pixel name="cabin" /></div>
        </>
      )}
    </div>
  );
}
