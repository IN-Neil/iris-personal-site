import fs from "node:fs";
import path from "node:path";
import { Marked } from "marked";

export type Heading = { id: string; text: string };

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const escapeHtml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/**
 * Reads src/content/writing/<slug>.md (copied verbatim by tools/sync-writing.mjs) and renders it as
 * the article mock-up does: every heading becomes an h2 with a square bullet and an id (for the
 * "In this review" list), links to other sites open in a new tab. The text itself is not touched.
 * `pullQuote`, if given, is set large before the second heading.
 */
export function renderBody(slug: string, pullQuote?: string): { html: string; headings: Heading[] } {
  const headings: Heading[] = [];
  const marked = new Marked({
    renderer: {
      heading({ tokens }) {
        const text = this.parser.parseInline(tokens);
        const plain = text.replace(/<[^>]+>/g, "");
        const id = slugify(plain);
        headings.push({ id, text: plain });
        return `<h2 id="${id}"><span aria-hidden="true"></span>${text}</h2>\n`;
      },
      link({ href, title, tokens }) {
        const text = this.parser.parseInline(tokens);
        const external = /^https?:\/\//.test(href);
        const attrs = `href="${href}"${title ? ` title="${title}"` : ""}${external ? ' target="_blank" rel="noreferrer"' : ""}`;
        return `<a ${attrs}>${text}</a>`;
      },
    },
  });
  const file = path.join(process.cwd(), "src", "content", "writing", `${slug}.md`);
  let html = marked.parse(fs.readFileSync(file, "utf8"), { async: false });
  if (pullQuote) {
    const at = html.indexOf("<h2", html.indexOf("<h2") + 1);
    if (at < 0) throw new Error(`${slug}: pull quote needs a second heading`);
    html = `${html.slice(0, at)}<blockquote><p>${escapeHtml(pullQuote)}</p></blockquote>\n${html.slice(at)}`;
  }
  return { html, headings };
}
