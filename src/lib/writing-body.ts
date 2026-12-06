import fs from "node:fs";
import path from "node:path";
import { Marked } from "marked";

// Iris's own text, rendered as it is. Links to other sites open in a new tab.
const marked = new Marked({
  renderer: {
    link({ href, title, tokens }) {
      const text = this.parser.parseInline(tokens);
      const external = /^https?:\/\//.test(href);
      const attrs = `href="${href}"${title ? ` title="${title}"` : ""}${external ? ' target="_blank" rel="noreferrer"' : ""}`;
      return `<a ${attrs}>${text}</a>`;
    },
  },
});

/** Reads src/content/writing/<slug>.md (copied verbatim by tools/sync-writing.mjs) and renders it. */
export function renderBody(slug: string): string {
  const file = path.join(process.cwd(), "src", "content", "writing", `${slug}.md`);
  return marked.parse(fs.readFileSync(file, "utf8"), { async: false });
}
