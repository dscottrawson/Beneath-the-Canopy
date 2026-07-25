import type { EvidenceTier } from '../types';

const TIER_STYLES: Record<EvidenceTier, string> = {
  strong: 'bg-emerald-100 text-emerald-800 border-emerald-300',
  moderate: 'bg-amber-100 text-amber-800 border-amber-300',
  uncertain: 'bg-gray-100 text-gray-700 border-gray-300',
};

const TIER_LABELS: Record<EvidenceTier, string> = {
  strong: 'Strong evidence',
  moderate: 'Moderate evidence',
  uncertain: 'Uncertain evidence',
};

export function TierBadge({ tier }: { tier: EvidenceTier }) {
  return (
    <span
      className={`inline-block rounded-full border px-3 py-1 text-sm font-medium ${TIER_STYLES[tier]}`}
    >
      {TIER_LABELS[tier]}
    </span>
  );
}
