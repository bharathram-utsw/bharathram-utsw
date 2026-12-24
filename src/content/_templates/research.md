TEMPLATE — add a Research program
==================================

This file is a reference, not real content — it sits in `_templates/`
which the site never reads. Research is the ONE section that isn't a
content collection at all — the two program cards on the Research page
are a short list written directly into the page, since there are only
ever a couple of these and each needs a specific hand-picked diagram.

File to edit: src/pages/research.astro (the `processes` array near the
top of the file).

Copy-paste starting point — add this as a new object in that array:

{
  title: 'Your Research Theme Title',
  glyphSeed: 2, // one higher than the last entry already in the array
  body: 'One paragraph describing the program. This is the only text shown — there is no separate short/expanded version.',
  image: '/images/your-diagram.png',
  imageAlt: 'Plain-language description of what the diagram shows',
}

Notes on the fields above:
- `glyphSeed` just needs to be a number nothing else in the array is
  already using — it seeds the small decorative mark next to the title
  (ThemeGlyph.astro), purely for visual variety between cards.
- Put the diagram file in `public/images/` first, THEN reference it here
  — see MAINTAINING.md → "Images" for size/compression guidance.
- These images are shown with NO border or frame around them, and they
  auto-invert under the "Night Vision" toggle (assumes a white
  background / dark text, like a typical exported figure or slide).

The lede paragraph under the "Research" heading ("Two convergent
research programs...") is also plain text in this same file, just above
the `processes` array — edit it directly if the framing changes.

Full field reference: see MAINTAINING.md → "Add a research program".
