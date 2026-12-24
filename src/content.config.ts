import { defineCollection, z } from 'astro:content';
import { glob, file } from 'astro/loaders';

const publications = defineCollection({
  loader: file('src/content/publications/publications.json'),
  schema: z.object({
    id: z.string(),
    authors: z.array(z.string()),
    // Exact author-string to bold in rendering, e.g. "Mondal A" or "Mondal AK"
    piHighlight: z.string().optional(),
    title: z.string(),
    journal: z.string(),
    year: z.number().int(),
    month: z.string().optional(),
    volume: z.string().optional(),
    issue: z.string().optional(),
    pages: z.string().optional(),
    articleNumber: z.string().optional(),
    doi: z.string().url().optional(),
    url: z.string().url().optional(),
    type: z.enum(['journal-article', 'review', 'book-chapter']).default('journal-article'),
    featured: z.boolean().default(false),
    // A short original summary in plain language, written by the lab. Kept
    // as the fallback for an entry with no `abstract` yet.
    summary: z.string().optional(),
    // The published abstract, verbatim from PubMed (see MAINTAINING.md for
    // the fetch). Paragraph breaks are "\n\n"; a structured abstract keeps
    // its "Background:"/"Methods:" labels. This is what the entry shows
    // when it is opened.
    abstract: z.string().optional(),
    // The publisher's copyright line as PubMed records it, when there is
    // one — kept with the text it applies to rather than inferred later.
    abstractCopyright: z.string().optional(),
    pmid: z.string().optional(),
    // Real subject-matter tags, drawn from a controlled vocabulary shared
    // across entries so overlapping keywords form a meaningful graph — used
    // to drive the Home page's keyword-network hero.
    keywords: z.array(z.string()).default([]),
    // From Google Scholar (scholar.google.com/citations?user=hEeFsEYAAAAJ) —
    // powers sort/filter on the Publications page.
    citations: z.number().int().optional(),
    // A real figure from the paper itself (not a generic thumbnail) —
    // most entries won't have one yet.
    image: z.string().optional(),
    imageAlt: z.string().optional(),
  }),
});

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    excerpt: z.string().max(240),
    tags: z.array(z.string()).default([]),
    relatedPublication: z.string().optional(),
    // "post" = written by the lab; "press" = external coverage of the lab
    // (a talk write-up, a news feature, etc.) — same list/detail template,
    // different badge.
    type: z.enum(['post', 'press']).default('post'),
    // For type: "press" — the outlet's own URL, since there's no lab-written
    // body to link to; the detail page redirects there instead of rendering.
    externalUrl: z.string().url().optional(),
    sourceName: z.string().optional(),
    // Flags bootstrap/seed content so it's easy to find and replace later.
    placeholder: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

const team = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/team' }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    photo: z.string().optional(),
    order: z.number().default(0),
    bioShort: z.string().optional(),
    email: z.string().email().optional(),
    isPI: z.boolean().default(false),
  }),
});

const gallery = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/gallery' }),
  schema: z.object({
    caption: z.string(),
    alt: z.string(),
    date: z.coerce.date(),
    image: z.string().optional(),
    // No real photos exist yet for this project — every entry starts as a
    // placeholder tile until a real `image` path is supplied.
    placeholder: z.boolean().default(true),
    order: z.number().default(0),
  }),
});

const funding = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/funding' }),
  schema: z.object({
    funder: z.string(),
    title: z.string(),
    period: z.string().optional(),
    grantNumber: z.string().optional(),
    placeholder: z.boolean().default(false),
    order: z.number().default(0),
  }),
});

const resources = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/resources' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    url: z.string().url().optional(),
    placeholder: z.boolean().default(false),
    order: z.number().default(0),
  }),
});

export const collections = { publications, news, team, gallery, funding, resources };
