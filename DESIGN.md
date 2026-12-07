# Design guide

How this site looks and why. It is written from the code, so when this file and the
code disagree, the code wins and this file is wrong: fix it. Every new page, the
ePortfolio included, follows it. **Don't redesign; extend.**

The site is a quiet, moonlit pixel-art night by the sea. Text sits on the scene like
captions. It is calm, a little poetic, never loud: no cards with shadows, no bright
buttons, no gradients except sky and sea.

## Single sources of truth

| Fact | Lives in | Don't |
| --- | --- | --- |
| Palette tokens | `src/app/globals.css` → `@theme` (lines 3-21) | Write a hex in a component. Use the token class (`text-mist`, `border-poppy/70`, …). |
| The same palette for JS (stage, SVG sprites) | `src/lib/journey.ts` → `palette` | Add a color to one and not the other. |
| Fonts | `src/app/layout.tsx` (loaded), `globals.css` `@theme` (`--font-serif`, `--font-pixel`) | Load a third font. |
| Journey words and links | `src/content/site.ts` | Hard-code copy in journey components. |
| ePortfolio structure, files, what is unconfirmed | `src/content/eportfolio.ts` | Hand-write a second list of placeholders. |
| Sprites and their real sizes | `src/components/journey/sprites.tsx` → `drawn`, `<Pixel name="…">` | Reference a sprite PNG by path in a page. |

## Color

Defined once in `globals.css` `@theme`, generating Tailwind classes (`bg-night`, `text-mist`, …).

| Token | Value | Use |
| --- | --- | --- |
| `night` | `#1F2C42` | Page and sky background (also `html` background). The default surface. |
| `mist` | `#E6DDDD` | All body text (at 90%), headings (100%), secondary text (60-75%), hairlines (`border-mist/20`), button outline (`/50`). |
| `ivory` | `#EAE6DE` | Stars, the big pixel title, moon-white highlights, base text color on `html`. |
| `shell` | `#C7B2A0` | Subtitle accents, warm secondary label. |
| `sandstone` | `#C7936C` | Warm rule beside a reflection (`border-sandstone/70`). |
| `peach` | `#DC9A73` | Window light, candle glow. Sparingly. |
| `ocean` | `#476DA1` | Mid sea. |
| `surf` | `#57A9C7` | Near sea, star centers, selection color (`::selection`). |
| `moss` | `#70835F` | Land. Rare in UI. |
| `poppy` | `#D96144` | **Alert and focus only**: focus rings (`focus-visible:outline-poppy`) and the placeholder / unconfirmed markers. Never decoration. |
| `slate` | `#3B4548` | Dark neutrals in sprites. |
| `ink` | `#221D1A` | Darkest. Sprite outlines. |

The sea and sky shades you see in the scene (`#3a5477`, `#476da1`, `#3e7f9b`, `#274266`) are
*interpolated from this palette* at runtime by `src/lib/journey.ts`; never type them by hand.

Text on the night background must stay readable: body is `text-mist/90` or stronger,
and nothing meaningful goes below `/60`. Over busy art, add the `.scrim` class (a soft
dark radial glow behind the words).

## Typography

Two faces only, both loaded in `layout.tsx` and mapped in `@theme`:

- **Piazzolla** (`font-serif`, also `font-sans`): everything you read. Body is `1.05rem` / `leading-[1.6]` on phones, `1.1rem` from `md`, always `max-w` ~27 to 40 rem so lines stay short. Secondary text `0.95rem`, `text-mist/60` to `/75`.
- **Pixelify Sans** (`font-pixel`): **big headings only** (page titles, the name, section headings: 1.5rem and up). It is a display face, hard to read when small.
  - Heading: `font-pixel text-[1.5rem] font-medium leading-[1.3] text-mist` (`md:text-[1.8rem]`).
  - Big title / name: `font-pixel font-bold leading-none`, `clamp()` sized (journey title `clamp(4rem,11vw,8.5rem)`).
  - **Everything small is Piazzolla (serif), at a readable size:** body, summaries, dates, tags, filter chips, nav, labels, captions, buttons, notes. Never set anything under 1.5rem in the pixel font.
  - Small recipes (portfolio and writing pages): label/caption/date/nav `font-serif text-[1rem] tracking-[0.02em] text-mist/75` (sentence case, not all caps); button and filter chip `font-serif text-[1rem] font-medium`; tag chip `font-serif text-[0.85rem]`.
  - The paper-boat journey (`/journey`) is its own scene and keeps its pixel captions; don't copy them onto portfolio pages.
  - Pixelify draws `(` `)` like braces. Render parentheses in the serif face (see `src/components/eportfolio/Parts.tsx` `PixelText`).
- `.font-pixel` turns off font smoothing on purpose. Don't undo it.
- Headings use sentence case ("Major assignments"), labels are uppercase. No bold paragraphs, no italics for emphasis in UI, no emoji.

## Spacing and layout

- **8px scale** (4, 8, 16, 24, 32, 48, 64, 72, 80, 96). The phone layout is built on it (see the comment above the phone media query in `globals.css`).
- Touch targets are at least **44px** (`min-h-11`).
- One column on phones with 24px side padding; on desktop content is a left-aligned column or a two-column grid (fixed ~17rem side + flexible text). Max page width ~64rem. Text hugs the left like captions, it is not centered.
- Sections are separated by generous air (`mt-16 md:mt-24`) and hairlines (`border-mist/20`), not boxes or shadows.
- Respect safe areas on phones (`env(safe-area-inset-*)`) for fixed chrome.
- Breakpoints in use: `md` (768px) for desktop; the journey also special-cases portrait phones (`max-width: 767px`) and short landscape.

## Components and motifs

- **Link button** (the only button): `inline-flex min-h-11 items-center gap-2 border border-mist/50 px-3 py-1.5 font-serif text-[1rem] font-medium text-mist transition-colors hover:border-mist hover:bg-mist hover:text-night focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-poppy`. Square corners. External links get a small `↗`, downloads `↓`.
- **Reflection** (annotation): a `border-l-2 border-sandstone/70 pl-5` block with a serif label "Reflection" above serif text.
- **Pixel art**: always `<Pixel name="…">` (nearest-neighbour scaling via the `.pixel` class). Never smooth, blur, recolor or crop a sprite. Sprites are Iris's original art (`ASSETS_LICENSE.md`).
- **Motifs**: the paper boat with a candle (`boatLit`), the moon, cloud banks, stars (twinkle), stepped sea crests (`waveDataUri(color, foam)` + `.sea-crest` drifting), the dock with the parent, child and android, the lighthouse. A page may use them as quiet scenery; it should not add new characters.
- **Sea divider**: a band of `ocean` / `surf` with a drifting crest, used to end a page or section, with the boat bobbing on it (`.boat` + `bob`).
- **Motion**: slow and small (`twinkle`, `bob`, `drift`). Everything honors `prefers-reduced-motion` (the media query at the end of the Motion section turns animations off). New animations must be added to that list.
- **Sound**: ambient audio exists only on the journey page, opt-in (starts muted). Never autoplay sound on the portfolio.

## Writing: cards, covers, tags, article text

The Writing section (`/writing`, `/writing/[slug]`) is a card grid on the same starry night as the portfolio home
(`Shell`: `Sky` + nav + `Sea`). Every piece is declared once in `src/content/writing.ts`; the grid, the pages and
the home-page rows all derive from it.

- **Card** (`src/components/writing/Cards.tsx`): square corners, `border border-mist/20` (hover `border-mist/60`), `bg-night/70`, no shadow, no radius. Cover on top, then title (serif, `font-semibold`, 1.2rem; featured 1.5rem to 1.9rem), one-line summary (`text-mist/75`, 0.95rem), then date (serif, `text-mist/70`) and tags. The whole card is one link (stretched title link, `after:absolute after:inset-0`).
- **Featured card**: one per list, full width, cover left and text right from `md`. Only shown when no tag filter is active.
- **Grid**: 1 column on phones, 2 at `md`, 3 at `lg`, `gap-6`. Newest first after the featured card.
- **Tag chip**: serif `text-[0.85rem]`, 1px border, square. Accent per tag from `tagAccent` in `writing.ts` (surf, sandstone, peach, moss, shell; neutral mist for the rest). Every tag in use needs an entry (a test checks it).
- **Filter chips**: the link-button style, `aria-pressed`; the active one inverts to `bg-mist text-night`. The filter lives in the URL hash (`/writing#ENC1101`).
- **Covers** (`src/components/writing/Cover.tsx`): 16:9, a 128×72 grid, `shape-rendering: crispEdges`. Night background, seeded stars, a stepped sea strip along the bottom, and one motif drawn from palette colors or existing sprites (clock, tile stone, speech bubbles, light bulb, moon, lighthouse, cabin). No photos, no gradients, no new colors. New motifs go in that file, built from `palette`.
- **Article text** (`.prose-night` in `globals.css`): serif 1.1rem / 1.75, `max-width: 40rem`; headings inside a piece are serif semibold; links `surf`; quotes get the sandstone rule. Iris's text is rendered as she wrote it (the markdown files are copied verbatim by `tools/sync-writing.mjs`).
- **Sample cards** are dashed `poppy` with a SAMPLE chip and never ship (`pnpm ship-check` fails while any exist).

## Placeholders (ePortfolio build)

Anything unconfirmed renders as a **dashed `poppy` outline** with a serif label saying what is missing
("Placeholder", "Assumed"). This is the only use of `poppy` besides focus. A "Draft build" box on the page
lists them all. They all come from `unresolved()` in `src/content/eportfolio.ts`, and `pnpm ship-check`
fails while any remain. **Nothing publishes with a marker on it.**

Words that explain Iris (bio, reflections, intros) are never written in code. They come from
approved voice text through `02-eportfolio/tools/sync-voice.mjs` →
`src/content/eportfolio-voice.generated.ts` (do not hand-edit that file).

## Do

- Reuse tokens, the type recipes above and the link button. Look at an existing page first.
- Keep the night background and let the art show through. Use the sprites that already exist.
- Keep copy short, plain and in Iris's voice (approved text only).
- Give every image an `alt` (decorative sprites use `aria-hidden` / empty alt), every page one `h1`, ordered headings, visible focus.
- Test at 1440px wide and 393px wide, and with reduced motion on.
- Keep pages static (`output: "export"`): no server code, no runtime secrets, no analytics.

## Don't

- Don't add colors, fonts, shadows, rounded corners, gradients (other than sky/sea), glassmorphism or stock icons.
- Don't set anything small (under 1.5rem) in the pixel font, and don't center long text.
- Don't restyle, recolor or reflow the paper-boat journey (`/journey`) or change its words from a portfolio task.
- Don't invent a fact or a sentence about Iris, or edit her papers; link the file as written.
- Don't use `poppy` for anything but alerts and focus.
- Don't autoplay audio or motion that can't be turned off by the system setting.
- Don't push or deploy without Iris's go-ahead.
