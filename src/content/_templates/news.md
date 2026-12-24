TEMPLATE — add a News post
==========================

This file is a reference, not real content — it sits in `_templates/`
which the site never reads. Copy the block below into a NEW file at
`src/content/news/2026-09-10-a-short-slug.md` (the filename becomes the
URL, so keep it short and dated), fill it in, and delete everything
above the `---` divider.

Full field reference: see MAINTAINING.md → "Add a news post".

---
title: "New R01 grant funded"
date: 2026-09-10
excerpt: "One-sentence summary, 240 characters max — this is what shows on the card, not the full body below."
tags: ["Funding"]
type: "post"
---

The full write-up, in Markdown, for anyone who clicks through to read
the whole post.

Notes on the fields above:
- `type` — `"post"` (default, written by the lab) or `"press"` for
  outside coverage of the lab. For `type: "press"`, skip the body
  entirely and add two more fields instead:
    sourceName: "UT Southwestern"
    externalUrl: "https://www.utsouthwestern.edu/..."
  (the card then links straight out to that URL instead of an internal
  page).
- Two more OPTIONAL fields:
    relatedPublication: "song-2025-elife"   # must match a publication id
    draft: true                             # write it now, publish later
- Nothing is ever deleted from here automatically — the Home page's
  "Updates" box just shows the 3 most recent non-draft posts; everything
  else stays on the full News list and in its "Archive" sidebar.
