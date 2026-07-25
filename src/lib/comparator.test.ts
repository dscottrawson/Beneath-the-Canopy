import { describe, expect, it } from 'vitest';
import {
  allProgramsReviewed,
  buildComparison,
  computeMetrics,
  hasPlaceholderEvidence,
  sortForReview,
} from './comparator';
import type { Program } from '../types';

function makeProgram(overrides: Partial<Program>): Program {
  return {
    id: 'p1',
    name: 'Test Program',
    category: 'after_school_tutoring',
    description: '',
    annualCost: 10_000,
    participantsServed: 100,
    staffReviewed: false,
    ...overrides,
  };
}

describe('computeMetrics', () => {
  it('computes cost per participant', () => {
    const metrics = computeMetrics(makeProgram({ annualCost: 10_000, participantsServed: 100 }));
    expect(metrics.costPerParticipant).toBe(100);
  });

  it('computes cost per outcome and outcome rate when outcome data present', () => {
    const metrics = computeMetrics(
      makeProgram({ annualCost: 10_000, participantsServed: 100, outcomeCount: 40 }),
    );
    expect(metrics.costPerOutcome).toBe(250);
    expect(metrics.outcomeRate).toBe(0.4);
  });

  it('returns nulls when there is no participant or outcome data', () => {
    const metrics = computeMetrics(makeProgram({ participantsServed: 0, outcomeCount: undefined }));
    expect(metrics.costPerParticipant).toBeNull();
    expect(metrics.costPerOutcome).toBeNull();
    expect(metrics.outcomeRate).toBeNull();
  });
});

describe('buildComparison', () => {
  it('attaches the matching evidence entry by category', () => {
    const rows = buildComparison([makeProgram({ category: 'food_security' })]);
    expect(rows[0].evidence.category).toBe('food_security');
    expect(rows[0].evidence.tier).toBe('uncertain');
  });

  it('falls back to the uncategorized entry for an unrecognized category', () => {
    const rows = buildComparison([makeProgram({ category: 'not_a_real_category' as Program['category'] })]);
    expect(rows[0].evidence.category).toBe('other_uncategorized');
  });
});

describe('sortForReview', () => {
  it('sorts strong evidence before moderate before uncertain', () => {
    const rows = buildComparison([
      makeProgram({ id: 'a', category: 'food_security' }), // uncertain
      makeProgram({ id: 'b', category: 'after_school_tutoring' }), // strong
      makeProgram({ id: 'c', category: 'workforce_development' }), // moderate
    ]);
    const sorted = sortForReview(rows).map((r) => r.program.id);
    expect(sorted).toEqual(['b', 'c', 'a']);
  });

  it('within a tier, sorts lower cost-per-outcome first', () => {
    const rows = buildComparison([
      makeProgram({
        id: 'expensive',
        category: 'after_school_tutoring',
        annualCost: 20_000,
        participantsServed: 100,
        outcomeCount: 20,
      }),
      makeProgram({
        id: 'cheap',
        category: 'after_school_tutoring',
        annualCost: 5_000,
        participantsServed: 100,
        outcomeCount: 20,
      }),
    ]);
    const sorted = sortForReview(rows).map((r) => r.program.id);
    expect(sorted).toEqual(['cheap', 'expensive']);
  });

  it('sorts programs with no cost data to the end of their tier', () => {
    const rows = buildComparison([
      makeProgram({ id: 'no-data', category: 'after_school_tutoring', participantsServed: 0 }),
      makeProgram({ id: 'has-data', category: 'after_school_tutoring', participantsServed: 100 }),
    ]);
    const sorted = sortForReview(rows).map((r) => r.program.id);
    expect(sorted).toEqual(['has-data', 'no-data']);
  });
});

describe('hasPlaceholderEvidence', () => {
  it('flags a comparison that includes any placeholder evidence entry', () => {
    const rows = buildComparison([makeProgram({ category: 'after_school_tutoring' })]);
    expect(hasPlaceholderEvidence(rows)).toBe(true);
  });
});

describe('allProgramsReviewed', () => {
  it('is false when no programs are entered', () => {
    expect(allProgramsReviewed([])).toBe(false);
  });

  it('is false if any program is unreviewed', () => {
    const rows = buildComparison([
      makeProgram({ id: 'a', staffReviewed: true }),
      makeProgram({ id: 'b', staffReviewed: false }),
    ]);
    expect(allProgramsReviewed(rows)).toBe(false);
  });

  it('is true when every program has been reviewed', () => {
    const rows = buildComparison([
      makeProgram({ id: 'a', staffReviewed: true }),
      makeProgram({ id: 'b', staffReviewed: true }),
    ]);
    expect(allProgramsReviewed(rows)).toBe(true);
  });
});
