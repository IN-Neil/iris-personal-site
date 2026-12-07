import { art, type Art } from "@/content/mockup-art";

/** Draws one of the mock-up pixel scenes (exact rects, crisp edges). Size it with the wrapper. */
export function PixelArt({
  name,
  fit = "slice",
  className = "",
}: {
  name: keyof typeof art;
  /** "slice" fills the box and crops; "meet" fits the whole picture. */
  fit?: "slice" | "meet";
  className?: string;
}) {
  const a: Art = art[name];
  return (
    <svg
      viewBox={a.viewBox}
      width="100%"
      height="100%"
      preserveAspectRatio={`xMidYMid ${fit}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={`block ${className}`}
    >
      {a.rects.map(([x, y, w, h, fill, opacity], i) => (
        <rect key={i} x={x} y={y} width={w} height={h} fill={fill} opacity={opacity} />
      ))}
    </svg>
  );
}
