import Link from "next/link";
import { Sea } from "@/components/eportfolio/Sea";
import { Sky } from "@/components/eportfolio/Sky";
import { nav, unresolved } from "@/content/eportfolio";

const navLink =
  "inline-flex min-h-11 items-center px-1 font-pixel text-[0.78rem] uppercase tracking-[0.1em] text-mist/75 hover:text-mist focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-poppy aria-[current=page]:text-mist aria-[current=page]:underline aria-[current=page]:underline-offset-8";

/** Every ePortfolio page: sky behind, Draft box while anything is unconfirmed, nav, sea at the end. */
export function Shell({
  current,
  label,
  children,
  footer,
}: {
  /** href of the nav item this page belongs to */
  current: string;
  /** small label at the left of the nav */
  label: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  const open = unresolved();
  return (
    <div className="relative overflow-x-clip">
      <Sky />
      <div className="relative mx-auto w-full max-w-[64rem] px-5 pt-6 md:px-10">
        {open.length > 0 && (
          <details className="mb-6 border border-dashed border-poppy/70 bg-night/80 p-3 text-[0.9rem] text-mist/80">
            <summary className="cursor-pointer font-pixel text-[0.78rem] uppercase tracking-[0.1em] text-poppy">
              Draft build · {open.length} items still unconfirmed
            </summary>
            <ul className="mt-3 space-y-2">
              {open.map((u, i) => (
                <li key={i}>
                  <strong className="font-semibold text-mist">{u.where}:</strong> {u.what}
                </li>
              ))}
            </ul>
          </details>
        )}
        <nav aria-label="ePortfolio" className="flex flex-wrap items-center justify-between gap-x-5 gap-y-1">
          <p className="min-h-11 content-center font-pixel text-[0.72rem] uppercase tracking-[0.14em] text-mist/60 md:text-[0.78rem]">{label}</p>
          <ul className="flex flex-wrap gap-x-4">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={navLink} aria-current={item.href === current ? "page" : undefined}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      {children}
      <Sea>{footer}</Sea>
    </div>
  );
}
