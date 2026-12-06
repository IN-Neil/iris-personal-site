"use client";

import { useSyncExternalStore } from "react";
import { allTags, newestFirst, type Piece } from "@/content/writing";
import { PieceCard } from "./Cards";

const chip =
  "inline-flex min-h-11 items-center gap-2 border px-3 py-1.5 font-pixel text-[0.78rem] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-poppy";

/** Filter chips plus the card grid: one featured card, then the rest, newest first. */
/** The active filter lives in the URL hash (/writing#ENC1101), so it can be linked to. */
const subscribe = (notify: () => void) => {
  window.addEventListener("hashchange", notify);
  window.addEventListener("writing-filter", notify);
  return () => {
    window.removeEventListener("hashchange", notify);
    window.removeEventListener("writing-filter", notify);
  };
};
const readHash = () => decodeURIComponent(window.location.hash.slice(1));

export function WritingGrid({ pieces }: { pieces: Piece[] }) {
  const tags = allTags(pieces);
  const hash = useSyncExternalStore(subscribe, readHash, () => "");
  const active = tags.includes(hash) ? hash : null;

  const choose = (tag: string | null) => {
    history.replaceState(null, "", tag ? `#${encodeURIComponent(tag)}` : window.location.pathname);
    window.dispatchEvent(new Event("writing-filter"));
  };

  const shown = active ? pieces.filter((p) => p.tags.includes(active)) : pieces;
  const featured = active ? undefined : pieces.find((p) => p.featured);
  const rest = newestFirst(shown.filter((p) => p !== featured));

  return (
    <div>
      <div role="group" aria-label="Filter by tag" className="flex flex-wrap gap-2">
        <button
          type="button"
          aria-pressed={active === null}
          onClick={() => choose(null)}
          className={`${chip} ${active === null ? "border-mist bg-mist text-night" : "border-mist/40 text-mist hover:border-mist"}`}
        >
          All <span className="text-[0.68rem] opacity-70">{pieces.length}</span>
        </button>
        {tags.map((tag) => {
          const count = pieces.filter((p) => p.tags.includes(tag)).length;
          return (
            <button
              key={tag}
              type="button"
              aria-pressed={active === tag}
              onClick={() => choose(tag)}
              className={`${chip} ${active === tag ? "border-mist bg-mist text-night" : "border-mist/40 text-mist hover:border-mist"}`}
            >
              {tag} <span className="text-[0.68rem] opacity-70">{count}</span>
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="mt-4 font-pixel text-[0.72rem] uppercase tracking-[0.14em] text-mist/60">
        {active ? `${shown.length} tagged ${active}` : `${pieces.length} pieces`}
      </p>

      {featured && (
        <div className="mt-6">
          <PieceCard piece={featured} featured />
        </div>
      )}
      <ul className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {rest.map((piece) => (
          <li key={piece.slug} className="flex">
            <PieceCard piece={piece} />
          </li>
        ))}
      </ul>
    </div>
  );
}
