TEMPLATE — add a Publication
============================

This file is a reference, not real content — it sits in `_templates/`
which the site never reads. Publications aren't one-file-per-item like
Team/News/Gallery — they're all ONE JSON array in a single file:

    src/content/publications/publications.json

To add a paper: open that file, copy an existing entry (safer than
retyping one from scratch — a misplaced comma breaks the whole file),
paste it in as a new array item, and edit the fields. Order in the file
doesn't matter — the page sorts by year/citations itself.

Copy-paste starting point:

{
  "id": "lastname-2026-journal",
  "authors": ["Doe J", "Mondal AK"],
  "piHighlight": "Mondal AK",
  "title": "Paper title exactly as published",
  "journal": "Nature",
  "year": 2026,
  "doi": "https://doi.org/10.xxxx/xxxxx",
  "keywords": ["Retina", "Aging"],
  "citations": 0
}

Notes on the fields above:
- `id` — unique slug, e.g. "song-2025-elife".
- `piHighlight` — the exact author string to bold, e.g. "Mondal AK".
- `doi` (or `url` if there's no DOI) must be a full URL, not a bare DOI
  string like "10.xxxx/xxxxx" on its own.
- `keywords` drives the topic network graph on the Publications page —
  REUSE existing keyword strings where the paper is genuinely about the
  same topic ("Retina", "Epigenome", "Aging", etc.) rather than inventing
  near-duplicates. The graph matches identical strings only, so
  "Multiomics" and "Multi-omics" are two different nodes to the code.
  Skim a few existing entries' `keywords` arrays before adding new tags.
- `citations` — pull from Google Scholar; powers the "Most cited" sort.
- Optional fields not shown above: `month`, `volume`, `issue`, `pages`,
  `articleNumber`, `type` ("journal-article" default / "review" /
  "book-chapter"), `featured` (boolean), `summary` (a short ORIGINAL
  summary in plain language — never the published abstract copied
  verbatim, that text is the publisher's copyrighted material), `image`
  and `imageAlt` (a real figure from the paper — see below).

Adding a figure image:
1. Put the image file in `public/images/publications/`.
2. Reference it as `"image": "/images/publications/your-file.jpg"`.
3. See MAINTAINING.md → "Images" for size/compression guidance.

Full field reference: see MAINTAINING.md → "Add a publication".
