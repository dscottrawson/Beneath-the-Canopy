import { categoryLabel } from '../data/categories';
import type { Program } from '../types';

interface ProgramListProps {
  programs: Program[];
  onRemove: (id: string) => void;
  onToggleReviewed: (id: string) => void;
}

export function ProgramList({ programs, onRemove, onToggleReviewed }: ProgramListProps) {
  if (programs.length === 0) {
    return (
      <p className="rounded-lg border border-dashed border-gray-300 p-6 text-center text-gray-500">
        No programs added yet. Add at least two programs to generate a comparison.
      </p>
    );
  }

  return (
    <ul className="space-y-3">
      {programs.map((program) => (
        <li
          key={program.id}
          className="flex items-start justify-between gap-4 rounded-lg border border-gray-200 bg-white p-4"
        >
          <div>
            <p className="font-semibold text-gray-900">{program.name}</p>
            <p className="text-sm text-gray-500">{categoryLabel(program.category)}</p>
            <p className="mt-1 text-sm text-gray-600">
              ${program.annualCost.toLocaleString()} / year &middot; {program.participantsServed.toLocaleString()}{' '}
              participants
              {program.outcomeCount !== undefined && (
                <> &middot; {program.outcomeCount.toLocaleString()} outcomes</>
              )}
            </p>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-2">
            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input
                type="checkbox"
                checked={program.staffReviewed}
                onChange={() => onToggleReviewed(program.id)}
              />
              Staff reviewed
            </label>
            <button
              type="button"
              onClick={() => onRemove(program.id)}
              className="text-sm text-red-600 hover:underline"
            >
              Remove
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
