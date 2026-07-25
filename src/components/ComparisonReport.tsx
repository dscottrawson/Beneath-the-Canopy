import { allProgramsReviewed, hasPlaceholderEvidence, sortForReview } from '../lib/comparator';
import { categoryLabel } from '../data/categories';
import type { ComparisonRow } from '../types';
import { TierBadge } from './TierBadge';

function formatCurrency(value: number | null): string {
  if (value === null) return 'No data yet';
  return `$${value.toLocaleString(undefined, { maximumFractionDigits: 0 })}`;
}

function formatPercent(value: number | null): string {
  if (value === null) return 'No data yet';
  return `${(value * 100).toLocaleString(undefined, { maximumFractionDigits: 0 })}%`;
}

interface ComparisonReportProps {
  rows: ComparisonRow[];
}

export function ComparisonReport({ rows }: ComparisonReportProps) {
  if (rows.length < 2) {
    return (
      <p className="rounded-lg border border-dashed border-gray-300 p-6 text-center text-gray-500">
        Add at least two programs on the Programs tab to generate a comparison.
      </p>
    );
  }

  const sorted = sortForReview(rows);
  const usesPlaceholder = hasPlaceholderEvidence(rows);
  const reviewed = allProgramsReviewed(rows);

  return (
    <div className="space-y-6">
      <div className="no-print rounded-lg border border-gray-200 bg-white p-4">
        <p className="text-sm text-gray-700">
          Report status:{' '}
          {reviewed && !usesPlaceholder ? (
            <span className="font-medium text-emerald-700">Ready for client review</span>
          ) : (
            <span className="font-medium text-amber-700">Not yet client-ready</span>
          )}
        </p>
        {!reviewed && (
          <p className="mt-1 text-sm text-gray-600">
            One or more programs have not been marked "staff reviewed" on the Programs tab.
          </p>
        )}
        {usesPlaceholder && (
          <p className="mt-1 text-sm text-gray-600">
            This comparison draws on evidence-library entries still marked placeholder. Verify those
            citations on the Evidence Library tab before sharing this report externally.
          </p>
        )}
      </div>

      <div className="rounded-lg border border-gray-200 bg-white p-6 print:border-none print:p-0">
        <h2 className="text-xl font-semibold text-gray-900">Program Impact Comparison</h2>
        <p className="mt-1 text-sm text-gray-600">
          Programs are grouped by strength of evidence, not a single ranking — consistent with a
          GiveWell-style approach to comparing interventions under uncertainty. Within each tier, programs
          are ordered by cost-effectiveness where that data exists.
        </p>

        <div className="mt-6 space-y-5">
          {sorted.map(({ program, metrics, evidence }) => (
            <div key={program.id} className="rounded-lg border border-gray-200 p-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="font-semibold text-gray-900">{program.name}</h3>
                  <p className="text-sm text-gray-500">{categoryLabel(program.category)}</p>
                </div>
                <TierBadge tier={evidence.tier} />
              </div>

              {program.description && <p className="mt-2 text-sm text-gray-700">{program.description}</p>}

              <div className="mt-3 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
                <div>
                  <p className="text-gray-500">Annual cost</p>
                  <p className="font-medium text-gray-900">${program.annualCost.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-gray-500">Cost / participant</p>
                  <p className="font-medium text-gray-900">{formatCurrency(metrics.costPerParticipant)}</p>
                </div>
                <div>
                  <p className="text-gray-500">Cost / outcome</p>
                  <p className="font-medium text-gray-900">{formatCurrency(metrics.costPerOutcome)}</p>
                </div>
                <div>
                  <p className="text-gray-500">Outcome rate</p>
                  <p className="font-medium text-gray-900">{formatPercent(metrics.outcomeRate)}</p>
                </div>
              </div>

              {program.outcomeDefinition && (
                <p className="mt-2 text-xs text-gray-500">
                  Outcome measured: {program.outcomeDefinition}
                </p>
              )}

              <div className="mt-3 rounded bg-gray-50 p-3 text-sm text-gray-700">
                <p>{evidence.summary}</p>
                {evidence.sources.length > 0 && (
                  <ul className="mt-2 space-y-1 text-xs text-gray-600">
                    {evidence.sources.map((source, i) => (
                      <li key={i}>
                        {source.title} — {source.publisher} ({source.year})
                      </li>
                    ))}
                  </ul>
                )}
                {evidence.isPlaceholder && (
                  <p className="mt-2 text-xs font-medium text-amber-700">
                    Placeholder evidence — verify before client use.
                  </p>
                )}
              </div>

              {!program.staffReviewed && (
                <p className="no-print mt-2 text-xs font-medium text-amber-700">
                  Not yet marked staff reviewed.
                </p>
              )}
            </div>
          ))}
        </div>

        <p className="mt-6 text-xs text-gray-500">
          This comparison is a decision-support input, not a verdict. It is meant to inform leadership
          judgment about where to invest the next dollar, staff hour, or grant — not to replace it.
        </p>
      </div>

      <button
        type="button"
        onClick={() => window.print()}
        className="no-print rounded bg-gray-800 px-4 py-2 font-medium text-white hover:bg-gray-900"
      >
        Print / export report
      </button>
    </div>
  );
}
