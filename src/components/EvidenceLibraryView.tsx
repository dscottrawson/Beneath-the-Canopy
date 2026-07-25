import { EVIDENCE_LIBRARY } from '../data/evidenceLibrary';
import { categoryLabel } from '../data/categories';
import { TierBadge } from './TierBadge';

export function EvidenceLibraryView() {
  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
        <p className="font-medium">This library is the tool's entire knowledge base.</p>
        <p className="mt-1">
          The Comparator only ever assigns an evidence tier from an entry curated here — it never asks a
          model to judge a program's effectiveness from open-ended knowledge. Every entry below still
          ships marked <strong>placeholder</strong>: verify each citation and confirm (or replace) the tier
          before using it in a client-facing report.
        </p>
      </div>

      {EVIDENCE_LIBRARY.map((entry) => (
        <div key={entry.category} className="rounded-lg border border-gray-200 bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-semibold text-gray-900">{categoryLabel(entry.category)}</h3>
            <div className="flex items-center gap-2">
              {entry.isPlaceholder && (
                <span className="rounded-full border border-amber-300 bg-amber-100 px-3 py-1 text-xs font-medium text-amber-800">
                  Placeholder — needs staff verification
                </span>
              )}
              <TierBadge tier={entry.tier} />
            </div>
          </div>
          <p className="mt-2 text-sm text-gray-700">{entry.summary}</p>
          {entry.sources.length > 0 && (
            <ul className="mt-3 space-y-1 text-sm text-gray-600">
              {entry.sources.map((source, i) => (
                <li key={i}>
                  <span className="font-medium">{source.title}</span> — {source.publisher} ({source.year}).{' '}
                  <span className="italic">{source.citation}</span>
                </li>
              ))}
            </ul>
          )}
          {entry.sources.length === 0 && (
            <p className="mt-3 text-sm italic text-gray-500">No sources curated for this category yet.</p>
          )}
        </div>
      ))}
    </div>
  );
}
