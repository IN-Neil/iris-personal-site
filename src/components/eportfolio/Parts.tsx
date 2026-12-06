import type { Item, Voiced } from "@/content/eportfolio";

const pixelLabel = "font-pixel text-[0.72rem] uppercase tracking-[0.14em] text-mist/60 md:text-[0.78rem]";

/** Shown wherever something is not confirmed yet. Disappears with the thing it marks. */
export function Marker({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-2 inline-block border border-dashed border-poppy/70 px-2 py-1 font-pixel text-[0.72rem] uppercase tracking-[0.1em] text-poppy">
      {children}
    </p>
  );
}

/** Text that explains Iris: her approved words, or a marked placeholder. */
export function VoicedText({ value, className }: { value: Voiced; className?: string }) {
  if ("placeholder" in value) {
    return (
      <div className="border border-dashed border-poppy/70 p-4">
        <Marker>Placeholder · not approved yet</Marker>
        <p className="mt-2 text-[0.95rem] leading-relaxed text-mist/70">{value.placeholder}</p>
      </div>
    );
  }
  return (
    <div className={className}>
      {value.text.split(/\n{2,}/).map((paragraph, i) => (
        <p key={i} className={i === 0 ? "" : "mt-4"}>
          {paragraph}
        </p>
      ))}
    </div>
  );
}

export function Annotation({ value }: { value: Voiced }) {
  return (
    <aside aria-label="Reflective annotation" className="mt-8 border-l-2 border-sandstone/70 pl-5">
      <p className={pixelLabel}>Reflection</p>
      <div className="mt-2">
        <VoicedText value={value} className="max-w-[40rem] text-[1.05rem] leading-[1.65] text-mist/90 md:text-[1.1rem]" />
      </div>
    </aside>
  );
}

export function WorkItem({ item }: { item: Item }) {
  return (
    <li className="border-t border-mist/20 py-5">
      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between md:gap-8">
        <div className="min-w-0">
          <h3 className="font-serif text-[1.2rem] leading-snug text-mist md:text-[1.3rem]">{item.title}</h3>
          <p className="mt-1 text-[0.95rem] leading-relaxed text-mist/60">{item.meta}</p>
          {item.assumed && <Marker>Assumed · {item.assumed}</Marker>}
          {!item.file && <Marker>Placeholder · {item.awaiting}</Marker>}
        </div>
        {item.file && (
          <a
            href={item.file.href}
            download
            className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start border border-mist/50 px-3 py-1.5 font-pixel text-[0.8rem] text-mist transition-colors hover:border-mist hover:bg-mist hover:text-night focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-poppy"
          >
            Open {item.file.format}
            <span aria-hidden="true" className="text-[0.7rem]">
              ↓
            </span>
          </a>
        )}
      </div>
    </li>
  );
}
