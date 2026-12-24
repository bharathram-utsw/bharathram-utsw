// The lab's two research programs. Text and framing are verbatim from
// mondal-lab.com/research — the lab's own description of its work, not a
// paraphrase of it.
//
// This lives here rather than inline in research.astro because the Home
// page lists the same two programs by title; one source avoids the two
// pages drifting apart.

export interface ResearchProgram {
  slug: string;
  title: string;
  /** One line for the Home page listing. */
  precis: string;
  body: string;
  image: string;
  imageAlt: string;
  caption: string;
}

export const researchPrograms: ResearchProgram[] = [
  {
    slug: 'retinal-diseasome',
    title: 'Assembling the Retinal Diseasome',
    precis:
      'Why unrelated genetic mutations converge on a finite set of disease onset programs in the pre-disease retina.',
    body: "Retinal degenerative diseases and underlying causes are diverse. Genetic factors play significant roles in inherited retinal degenerations (IRD) as well as complex diseases such as age-related macular degenerations. Despite fixed-at-birth genetic makeup, pathological manifestations in the retina are age dependent. This leads to our hypothesis that in the pre-disease retina, unrelated genetic mutations converge to a finite set of disease onset programs. We aim to capture this framework in a retinal diseasome (a concept inspired by the human diseasome). Through multi-omic studies in disease models, the retinal diseasome will capture genetic factors, disease processes, and counteracting pathways that attempt to restore homeostasis.",
    image: '/images/retinal-diseasome-diagram.png',
    imageAlt:
      'Diagram tracing retinal neurodegeneration (RP, LCA, AMD) through disease genes to affected photoreceptor and other retinal cells to retinal cell death and vision loss, integrated into a retinal diseasome network; below, time series, multi-omic, network, and machine learning data layers feeding an IRD gene network',
    caption:
      'Disease genes, affected cell types, and the data layers that resolve them into an inherited retinal degeneration gene network.',
  },
  {
    slug: 'gene-regulation-and-environment',
    title: 'Uncovering Molecular Links Between Retinal Gene Regulation and the Environment',
    precis:
      'How lifestyle factors such as nutrition shape the retinal epigenome–metabolism nexus during aging.',
    body: 'Aging is associated with declining visual acuity and is the primary risk factor for age-related neurodegenerative diseases. Spontaneous epigenetic alterations are known drivers of cellular aging and have been demonstrated in the retina. Environmental factors such as diet and nutrition modulate aging-retinal health and are risk factors in age-related diseases. Short- and long-term experiments in murine cohorts can model influence of independent environmental factors (eg. diet and nutrition) on retinal aging. We investigate how lifestyle choices, such as nutrition, influence retinal molecular landscapes and especially the Epigenome-Metabolism nexus.',
    image: '/images/epigenome-metabolism-diagram.png',
    imageAlt:
      'Diagram showing retinal transcriptome, epigenome, and metabolome data, plus other organs, feeding an integrative analysis that resolves a gene regulatory network at the intersection of aging, diet, and the epigenome-metabolism nexus',
    caption:
      'Transcriptome, epigenome, and metabolome layers feeding one integrative analysis of aging, diet, and retinal gene regulation.',
  },
];
