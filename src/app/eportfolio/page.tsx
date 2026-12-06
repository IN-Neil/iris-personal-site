import Link from "next/link";

/**
 * The portfolio used to live here; it is now the home page. Cloudflare Pages answers
 * /eportfolio with a real 301 (public/_redirects). This static page covers any host that
 * ignores that file: a plain meta refresh plus a link, no JavaScript needed.
 */
export default function OldEPortfolioRoute() {
  return (
    <main className="mx-auto max-w-[40rem] px-5 py-16">
      <meta httpEquiv="refresh" content="0; url=/" />
      <p className="text-[1.05rem] text-mist/90">
        The portfolio is now the home page.{" "}
        <Link href="/" className="underline underline-offset-4">
          Go to the portfolio
        </Link>
        .
      </p>
    </main>
  );
}
