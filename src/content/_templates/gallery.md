TEMPLATE — add a Gallery photo
==============================

This file is a reference, not real content — it sits in `_templates/`
which the site never reads. Copy the block below into a NEW file at
`src/content/gallery/a-short-name.md`, fill it in, and delete everything
above the `---` divider.

Full field reference: see MAINTAINING.md → "Add a gallery photo".

---
caption: "Lab retreat, Fall 2026"
alt: "The Mondal Lab team standing outside the retreat venue"
date: 2026-10-15
image: "/images/gallery/retreat-2026.jpg"
placeholder: false
order: 0
---

Notes on the fields above:
- Put the actual photo file in `public/images/gallery/` first (create
  that folder if it doesn't exist yet), THEN reference it here — see
  MAINTAINING.md → "Images" for size/compression guidance.
- `order` — lower numbers appear first in the grid.
- `placeholder` — set to `true` (or just omit `image` entirely) to add a
  "coming soon" tile before the real photo is ready; set to `false` once
  `image` is filled in.
- This shows up on the "News & Gallery" page's Gallery tab — there's no
  separate Gallery page/URL anymore.
