import { getEvidenceForCategory } from '../data/evidenceLibrary';
import type { ComparisonRow, EvidenceTier, Program, ProgramMetrics } from '../types';

export function computeMetrics(program: Program): ProgramMetrics {
  const costPerParticipant =
    program.participantsServed > 0 ? program.annualCost / program.participantsServed : null;

  const costPerOutcome =
    program.outcomeCount && program.outcomeCount > 0 ? program.annualCost / program.outcomeCount : null;

  const outcomeRate =
    program.outcomeCount !== undefined && program.participantsServed > 0
      ? program.outcomeCount / program.participantsServed
      : null;

  return { costPerParticipant, costPerOutcome, outcomeRate };
}

export function buildComparison(programs: Program[]): ComparisonRow[] {
  return programs.map((program) => ({
    program,
    metrics: computeMetrics(program),
    evidence: getEvidenceForCategory(program.category),
  }));
}

const TIER_ORDER: Record<EvidenceTier, number> = { strong: 0, moderate: 1, uncertain: 2 };

/**
 * Sorts strongest evidence first, then lowest cost-per-outcome (or cost-per-participant
 * when no outcome data exists) within a tier. Programs with no cost-effectiveness figure
 * sort last within their tier rather than being dropped, since "no data yet" is itself
 * useful information for leadership.
 */
export function sortForReview(rows: ComparisonRow[]): ComparisonRow[] {
  return [...rows].sort((a, b) => {
    const tierDiff = TIER_ORDER[a.evidence.tier] - TIER_ORDER[b.evidence.tier];
    if (tierDiff !== 0) return tierDiff;

    const aCost = a.metrics.costPerOutcome ?? a.metrics.costPerParticipant;
    const bCost = b.metrics.costPerOutcome ?? b.metrics.costPerParticipant;
    if (aCost === null && bCost === null) return 0;
    if (aCost === null) return 1;
    if (bCost === null) return -1;
    return aCost - bCost;
  });
}

export function hasPlaceholderEvidence(rows: ComparisonRow[]): boolean {
  return rows.some((row) => row.evidence.isPlaceholder);
}

export function allProgramsReviewed(rows: ComparisonRow[]): boolean {
  return rows.length > 0 && rows.every((row) => row.program.staffReviewed);
}
