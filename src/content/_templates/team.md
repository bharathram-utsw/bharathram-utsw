TEMPLATE — add a new Team member
=================================

This file is a reference, not real content — it sits in `_templates/`
which the site never reads. Copy the block below into a NEW file at
`src/content/team/first-last.md` (the filename itself doesn't matter),
fill it in, and delete everything above the `---` divider.

Full field reference: see MAINTAINING.md → "Add a team member".

---
name: "First Last"
role: "Postdoctoral Fellow"
order: 4
isPI: false
---

**Degree Field** — Ph.D., Institution Name (Year)

A couple of paragraphs about their background and current research, same
style as the other entries in `src/content/team/`.

Leave the body completely empty (nothing after the `---`) to show
"Bio coming soon." on their card instead — that's the right move for a
new hire on day one, bio to follow later.

Notes on the fields above:
- `order` — lower numbers appear first in the roster. Leave gaps between
  existing numbers if you want to slot someone in between two people.
- `isPI` — `true` for exactly one person (gives them the big featured
  card at the top). Everyone else is `false`.
- Two more OPTIONAL fields, add either only if you need it:
    bioShort: "One sentence — shown ONLY in the Home page's Principal
               Investigator box, never on the Team page itself."
    email: "first.last@utsouthwestern.edu"
- The Team page currently groups everyone below the PI by their `role`
  text: anyone whose role contains the word "Postdoctoral" lands under
  "Postdoctoral Research"; everyone else lands under "Lab
  Administration" (see `src/pages/team.astro`). A brand-new third
  category (e.g. "Graduate Students") needs a small edit there, not just
  a new file — ask for that if it comes up.
