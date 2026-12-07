"use client";

import { useEffect, useRef } from "react";
import { PixelArt } from "@/components/eportfolio/PixelArt";

/** The thin track under the header (mock-up): a sky-blue fill and a paper boat that follow the scroll. */
export function ReadingProgress() {
  const fill = useRef<HTMLDivElement>(null);
  const boat = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
      if (fill.current) fill.current.style.width = `${pct}%`;
      if (boat.current) boat.current.style.left = `${pct}%`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div aria-hidden="true" className="folio-header relative mx-auto mt-[18px] max-w-[1200px] px-12">
      <div className="relative h-1 bg-track">
        <div ref={fill} className="absolute inset-y-0 left-0 w-0 bg-sky" />
        <div ref={boat} className="absolute -top-3.5 left-0 -ml-[15px] h-[15px] w-[30px]">
          <PixelArt name="boatMarker" fit="meet" />
        </div>
      </div>
    </div>
  );
}
