# Mondal Lab website

Source for the Mondal Lab site (UT Southwestern, Dept. of Ophthalmology). Built with
[Astro](https://astro.build) — static output, content managed as Markdown/JSON content
collections, no server required.

## Project structure

```text
src/
  content.config.ts        # Zod schemas for every content collection
  content/
    publications/publications.json   # one JSON array, every citation
    news/*.md                        # one file per news post (or press mention)
    team/*.md                        # one file per team member
    gallery/*.md                     # one file per lab photo
    resources/*.md                   # one file per external resource (Publications page)
    funding/*.md                     # defined, not currently rendered on any page
  data/research.ts         # the two research programs (shared by Home and Research)
  layouts/                 # BaseLayout (site chrome), ArticleLayout (news posts)
  components/               # nav (SiteHeader), SiteFooter, HeatmapPlate (Home figure),
                             # PublicationNetwork (topic graph), entry components
  pages/                    # Home, Research, Team, Publications, News & Gallery,
                             # Contact, 404 — Gallery is a tab on the News page, not
                             # its own route
  styles/                   # tokens.css (design tokens), global.css
public/
  images/                   # real content images (publications/, gallery/, research diagrams)
```

## Editing content

See **[MAINTAINING.md](./MAINTAINING.md)** for the full step-by-step guide — adding a
research program, team member, publication, news post, or gallery photo, and exactly
which visuals regenerate automatically from that content versus which page copy is
hand-maintained.

Quick reference:

- **Research**: the two programs are hand-written in `src/data/research.ts`, not a content
  collection — the only section where that's true. `src/pages/research.astro` just renders
  whatever is in that array.
- **Team**: add a new Markdown file to `src/content/team/` — the Team page loops over
  every entry automatically, ordered by the `order` field.
- **Publications**: add an entry to `src/content/publications/publications.json`. Fields
  are validated against the schema in `src/content.config.ts` — the build fails loudly on
  a typo'd field.
- **News & Gallery**: add a Markdown file to `src/content/news/` or `src/content/gallery/`
  — both collections render as two tabs on the same page (`/news`).
- **Contact details**: `src/components/ContactBlock.astro` currently renders email/phone/
  social as explicit "coming soon" placeholders (nothing was published on the previous
  site to carry over) — fill those in directly once real values exist.

## Commands

| Command                  | Action                                                        |
| :------------------------ | :-------------------------------------------------------------- |
| `npm install`              | Install dependencies                                              |
| `astro dev --background`  | Start the local dev server in the background (see `CLAUDE.md`) — manage with `astro dev stop` / `astro dev status` / `astro dev logs` |
| `npm run build`            | Build the production site to `./dist/`                            |
| `npm run preview`          | Serve the production build locally                                |
| `npx astro check`          | Type-check + validate content collection schemas                  |
| `npx axe <url> --exit`     | Run automated accessibility checks (dev dependency)               |

## Design notes

The site is set on warm paper (`#faf9f5`) in a single serif, with hairline rules instead
of cards and no colour in the chrome at all. Hierarchy comes from size, weight, italics
and space. If a change needs a box, a shadow or a brand colour to work, it is fighting
the design rather than using it.

- **Design tokens** live in `src/styles/tokens.css` — surfaces, four steps of ink, three
  weights of rule, the type scale, spacing and the layout measures. Change the site's
  look from that one file.
- **Fonts** are self-hosted via `@fontsource` — Source Serif 4 carries everything
  (headings, body, nav, labels) and IBM Plex Mono is reserved for dates, counts and
  identifiers. No external font CDN request. The `inter`, `archivo` and `jost` packages
  are still in `package.json` but no longer imported.
- **Three measures**, all centred, all sharing one gutter: `.page` (1180px, the outer
  bound), `.wide` (1120px, lists and figures) and `.column` (740px, the reading measure).
  Nesting a `.column` inside a `.page` is the normal case.
- **The shared vocabulary** is in `global.css`: `.eyebrow` (small uppercase label),
  `.subhead` (an eyebrow with the rule that marks a section), `.rows` (hairline-separated
  list), `.lede`, `.prose`, `.meta`/`.caption` (italic secondary text), `.quiet-link` and
  `.more-link`. Reach for these before writing a component style.
- **Four patterns borrowed from the reference article page**, also in `global.css`:
  `.section-head` (a heading with a control or count opposite it, over a rule),
  `.disclosure` (a numbered row that opens — see `PublicationCard`), `.fig` (a figure
  legend with its `Fig. n` label hanging in the margin) and `.callout` (a paragraph fenced
  between dotted rules). Dotted rules separate entries inside a list; solid ones divide
  sections.
- **Page titles are the page's own name** — Research, Team, Publications, News, Contact —
  with nothing between the title and the content. No standfirst paragraph, no label above
  the title.
- **Headings carry UT Southwestern's blue** (`--utsw`, PMS 2945 C) — page titles, section
  headings, `.subhead`, and the rule under a heading (`--rule-strong`), so a heading and
  its rule read as one mark. Everything that is read at length stays ink: body text, the
  `.lede`, and entry titles inside a list (a paper, a person, a post). The blue marks
  where a section starts rather than becoming a second body colour.
- **Links are ink, never a colour.** The underline is the signal; it lightens on hover.
  The blue belongs to headings; the only other chromatic value in the chrome is the focus
  ring.
- **Two generated figures**, both Canvas2D drawn from the publication record rather than
  shipped as images: `HeatmapPlate` (the Home page plate — an abstract heatmap folded into
  a kaleidoscope, seeded so it is stable between builds, and drifting on a seamless 26-second
  loop; it pauses off screen and holds still under `prefers-reduced-motion`) and
  `PublicationNetwork` (the interactive topic graph that filters the Publications list).
- **Header is sticky, footer is a dark band** — the same low band on every page, with no
  section list in it (the header already carries those links). Neither is fixed, so
  nothing has to reserve room for them. `BaseLayout` watches the footer and darkens the
  page background while it is in view (on scrollable pages only), so overscrolling past
  the bottom reveals more footer rather than paper.
- **Home holds to one screen.** `<BaseLayout oneScreen>` centres the content in the
  height left over and caps the plate against the viewport, so the dark band lands on the
  bottom edge rather than below the fold. `body` is a column flexbox with
  `main { flex: 1 0 auto }`, which does nothing at all on a page taller than the screen.
- **Pages cross-fade.** `@view-transition { navigation: auto }` in `global.css` — native
  cross-document view transitions, no router and no client-side navigation. The header
  carries a `view-transition-name`, so it stays put while the content under it changes.
  Browsers without support navigate normally.

## Deployment

The site builds to fully static output (`dist/`) — no server/adapter required. Currently
deployed to **GitHub Pages** via `.github/workflows/deploy.yml`, which builds and deploys
on every push to `main`. `site`/`base` in `astro.config.mjs` are set for the temporary
`bharathram-utsw/bharathram-utsw` GitHub Pages project site — update both (and drop
`base` entirely for a custom domain or an `<org>.github.io` root repo) once the lab's
permanent hosting is set up.
