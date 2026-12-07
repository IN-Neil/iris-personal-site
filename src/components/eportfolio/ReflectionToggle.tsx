"use client";

import { useState } from "react";
import { PixelArt } from "@/components/eportfolio/PixelArt";
import { Marker, VoicedText } from "@/components/eportfolio/Parts";
import type { Voiced } from "@/content/writing";

/**
 * A section's heading row and its reflection (home-reflections mock-up). The reflection is a toggle:
 * it starts OPEN (Iris's decision) and the reader can collapse it. The text is in the page's HTML either way (closed means
 * the `hidden` attribute, not "not loaded"), so nothing is fetched later. A real <button> with
 * aria-expanded / aria-controls, so Enter and Space work and screen readers announce the state.
 * The cards go below this component (the mock-up shows an open reflection above them).
 */
export function ReflectionToggle({ id, heading, value }: { id: string; heading: string; value: Voiced }) {
  const [open, setOpen] = useState(true);
  const panelId = `refl-${id}`;

  return (
    <>
      <div className="flex flex-wrap items-center gap-4">
        <h2 id={`${id}-heading`} className="whitespace-nowrap font-pixel text-[clamp(1.75rem,4vw,2.25rem)] font-medium leading-[1.1] text-paper">
          {heading}
        </h2>
        <span aria-hidden="true" className="flex-auto" />
        <div aria-hidden="true" className="h-6 min-w-16 flex-[0_1_200px] overflow-hidden">
          <PixelArt name={open ? "toggleLineOpen" : "toggleLineClosed"} align="xMax" />
        </div>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          className={`label inline-flex min-h-11 cursor-pointer items-center gap-2.5 whitespace-nowrap border px-[18px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-poppy ${
            open ? "border-amber bg-amber !text-deep" : "border-clay bg-transparent !text-text hover:border-amber hover:!text-paper"
          }`}
        >
          {open ? "Hide my reflection" : "Read my reflection"}
          <span aria-hidden="true" className="block w-[15px]">
            <PixelArt name={open ? "toggleChevronOpen" : "toggleChevronClosed"} fit="meet" />
          </span>
        </button>
      </div>
      <div id={panelId} hidden={!open} className="border-l-2 border-amber pb-2 pl-7 pt-1">
        {"placeholder" in value ? (
          <VoicedText value={value} />
        ) : (
          <div className="max-w-[860px]">
            {value.draft && <Marker>Draft · not approved by Iris yet (preview only)</Marker>}
            <p className="text-[19px] leading-[1.65] text-copy">{value.text}</p>
          </div>
        )}
      </div>
    </>
  );
}
