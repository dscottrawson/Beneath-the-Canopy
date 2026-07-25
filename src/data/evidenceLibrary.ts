import type { EvidenceEntry } from '../types';

/**
 * The Comparator's "closed context": every evidence-tier placement the app can produce
 * comes from this file, never from a model's open-ended background knowledge. This is
 * the operational form of the closed-context grounding mitigation described in the
 * capstone's hallucination reflection — the tool refuses to state a tier or benchmark
 * that isn't backed by an entry here.
 *
 * All entries below ship with isPlaceholder: true. They name real, well-known research
 * at a general level (no invented statistics), but Beneath the Canopy staff must verify
 * each citation and replace or confirm it before using this library in front of a client.
 * A category with no entry — or one still marked isPlaceholder — should never be
 * presented to a client as a final tier without that review.
 */
export const EVIDENCE_LIBRARY: EvidenceEntry[] = [
  {
    category: 'after_school_tutoring',
    tier: 'strong',
    summary:
      'High-dosage, structured tutoring (frequent sessions, trained tutors, consistent curriculum) is one of the more rigorously studied K-12 interventions, with multiple randomized studies showing consistent learning gains. Effectiveness drops sharply for low-dosage or unstructured "homework help" models, so the tier applies to the structured version of this program type, not the category as a whole.',
    sources: [
      {
        title:
          'The Impressive Effects of Tutoring on PreK-12 Learning: A Systematic Review and Meta-Analysis of the Experimental Evidence',
        publisher: 'NBER Working Paper (Nickow, Oreopoulos & Quan)',
        year: 2020,
        citation: 'NBER Working Paper No. 27476 — verify current version before citing to a client.',
      },
    ],
    isPlaceholder: true,
  },
  {
    category: 'early_childhood_education',
    tier: 'strong',
    summary:
      'High-quality early childhood education has one of the longest-running evidence bases in social policy, including well-known long-term follow-up studies. The tier applies to programs with credentialed staff and low child-to-staff ratios; informal or drop-in childcare is not covered by this evidence base.',
    sources: [
      {
        title: 'HighScope Perry Preschool Study (longitudinal follow-up)',
        publisher: 'HighScope Educational Research Foundation',
        year: 2005,
        citation: 'Confirm latest follow-up publication and figures before citing.',
      },
      {
        title: 'Abecedarian Project (longitudinal follow-up)',
        publisher: 'FPG Child Development Institute, UNC Chapel Hill',
        year: 2012,
        citation: 'Confirm latest follow-up publication and figures before citing.',
      },
    ],
    isPlaceholder: true,
  },
  {
    category: 'workforce_development',
    tier: 'moderate',
    summary:
      'Sector-focused training tied to a specific employer pipeline (e.g. healthcare, IT) has shown more consistent earnings gains in evaluations than general job-readiness or job-search-assistance programs. Which end of that range a given program sits on depends heavily on program design, so this category defaults to moderate pending a design-specific review.',
    sources: [
      {
        title: 'Project QUEST and sectoral employment program evaluations',
        publisher: 'MDRC / Abt Associates (various evaluations)',
        year: 2018,
        citation: 'Identify and confirm the specific evaluation most comparable to this program before citing.',
      },
    ],
    isPlaceholder: true,
  },
  {
    category: 'youth_mentoring',
    tier: 'moderate',
    summary:
      'Meta-analyses of formal youth mentoring programs generally find modest, positive average effects, with substantial variation by match quality, duration, and training of mentors. Treat as moderate rather than strong until program-specific fidelity to an evidence-based model is confirmed.',
    sources: [
      {
        title: 'How Effective Are Mentoring Programs for Youth? A Systematic Assessment of the Evidence',
        publisher: 'DuBois, Portillo, Rhodes, Silverthorn & Valentine — Psychological Science in the Public Interest',
        year: 2011,
        citation: 'Confirm edition/DOI before citing.',
      },
    ],
    isPlaceholder: true,
  },
  {
    category: 'housing_homelessness',
    tier: 'moderate',
    summary:
      'Housing First models show consistent evidence of improved housing stability, with more mixed results on secondary outcomes (employment, health, sobriety) depending on wraparound services offered. Tier reflects strong evidence on the primary housing outcome and weaker evidence on secondary claims — do not let a strong housing-stability finding imply a strong claim about other outcomes.',
    sources: [
      {
        title: 'Housing First evidence base (multiple evaluations, e.g. Pathways to Housing model)',
        publisher: 'Various (Tsemberis et al. and subsequent replications)',
        year: 2004,
        citation: 'Identify the specific replication study most comparable to this program before citing.',
      },
    ],
    isPlaceholder: true,
  },
  {
    category: 'food_security',
    tier: 'uncertain',
    summary:
      'Food pantries and meal programs typically have solid output data (meals served, households reached) but a thin base of rigorous causal evaluation connecting a specific pantry model to measurable downstream outcomes (food security scores, health, school attendance). Treat this category as uncertain by default and look for program-specific evaluation before elevating it.',
    sources: [],
    isPlaceholder: true,
  },
  {
    category: 'adult_literacy_esl',
    tier: 'uncertain',
    summary:
      'Adult literacy and ESL programs vary widely in curriculum and dosage, and the rigorous-evaluation base is thinner than in K-12 education. Treat as uncertain by default pending a review of any program-specific outcome data the client already collects (e.g. standardized level gains, credential attainment).',
    sources: [],
    isPlaceholder: true,
  },
  {
    category: 'health_behavioral_health',
    tier: 'uncertain',
    summary:
      'This category spans everything from case management to clinical counseling, so no single tier applies at the category level. Do not surface this tier to a client without first narrowing to the specific intervention model and identifying a matched evaluation.',
    sources: [],
    isPlaceholder: true,
  },
  {
    category: 'senior_services',
    tier: 'uncertain',
    summary:
      'Senior services span social engagement, transportation, meal delivery, and more, each with a different evidence base. Treat as uncertain by default and narrow to the specific service model before making any claim.',
    sources: [],
    isPlaceholder: true,
  },
  {
    category: 'other_uncategorized',
    tier: 'uncertain',
    summary:
      'No category has been matched, so no evidence claim should be made. Describe the program narrowly enough to match an existing category, or add a new curated entry with real sources before assigning a tier.',
    sources: [],
    isPlaceholder: true,
  },
];

export function getEvidenceForCategory(category: string): EvidenceEntry {
  const entry = EVIDENCE_LIBRARY.find((e) => e.category === category);
  if (entry) return entry;
  return EVIDENCE_LIBRARY.find((e) => e.category === 'other_uncategorized')!;
}
