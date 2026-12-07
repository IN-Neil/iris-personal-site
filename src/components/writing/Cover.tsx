import { PixelArt } from "@/components/eportfolio/PixelArt";
import type { Piece } from "@/content/writing";

/**
 * The one thumbnail component. A piece's Nocturne scene (see DESIGN.md "Thumbnails" and
 * 02-eportfolio/mockups/thumbnail-guide) is drawn here and nowhere else: home cards, /writing cards,
 * "Keep reading" cards and article pages all use it, so a piece looks the same everywhere.
 * The box decides the crop; the art is 16:9, so a 16:9 box shows all of it.
 */
export function Cover({ piece, className = "" }: { piece: Piece; className?: string }) {
  return (
    <div className={`overflow-hidden ${className}`} aria-hidden="true">
      <PixelArt name={piece.cover} />
    </div>
  );
}
