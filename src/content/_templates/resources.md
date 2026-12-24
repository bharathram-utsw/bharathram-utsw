TEMPLATE — add a Resource
=========================

This file is a reference, not real content — it sits in `_templates/`
which the site never reads. Copy the block below into a NEW file at
`src/content/resources/a-short-name.md`, fill it in, and delete
everything above the `---` divider.

This collection renders as the "Resources" list at the bottom of the
Publications page (moved there from the old Research page).

---
title: "Analysis pipeline name"
description: "One or two sentences describing what this is and who it's for."
url: "https://github.com/mondal-lab/some-pipeline"
order: 0
---

Notes on the fields above:
- `url` is OPTIONAL — omit it entirely for a resource that doesn't link
  anywhere yet (the title just renders as plain text instead of a link).
- `order` — lower numbers appear first in the list.
- `placeholder` (optional boolean) marks bootstrap/seed content that
  should stay easy to find and replace later.
