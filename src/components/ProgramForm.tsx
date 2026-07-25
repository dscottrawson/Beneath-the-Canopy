import { useState } from 'react';
import { PROGRAM_CATEGORIES } from '../data/categories';
import type { Program, ProgramCategory } from '../types';

interface ProgramFormProps {
  onAdd: (program: Program) => void;
}

const emptyForm = {
  name: '',
  category: PROGRAM_CATEGORIES[0].value as ProgramCategory,
  description: '',
  annualCost: '',
  participantsServed: '',
  outcomeCount: '',
  outcomeDefinition: '',
  notes: '',
};

export function ProgramForm({ onAdd }: ProgramFormProps) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!form.name.trim()) {
      setError('Program name is required.');
      return;
    }
    const annualCost = Number(form.annualCost);
    const participantsServed = Number(form.participantsServed);
    if (!Number.isFinite(annualCost) || annualCost < 0) {
      setError('Annual cost must be a non-negative number.');
      return;
    }
    if (!Number.isFinite(participantsServed) || participantsServed < 0) {
      setError('Participants served must be a non-negative number.');
      return;
    }

    const outcomeCount = form.outcomeCount.trim() === '' ? undefined : Number(form.outcomeCount);
    if (outcomeCount !== undefined && (!Number.isFinite(outcomeCount) || outcomeCount < 0)) {
      setError('Outcome count must be a non-negative number, or left blank.');
      return;
    }

    setError(null);
    onAdd({
      id: crypto.randomUUID(),
      name: form.name.trim(),
      category: form.category,
      description: form.description.trim(),
      annualCost,
      participantsServed,
      outcomeCount,
      outcomeDefinition: form.outcomeDefinition.trim() || undefined,
      notes: form.notes.trim() || undefined,
      staffReviewed: false,
    });
    setForm(emptyForm);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-lg border border-gray-200 bg-white p-6">
      <h2 className="text-lg font-semibold text-gray-900">Add a program</h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium text-gray-700">Program name</span>
          <input
            className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="e.g. Tuesday After-School Tutoring"
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-gray-700">Category</span>
          <select
            className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value as ProgramCategory })}
          >
            {PROGRAM_CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="block">
        <span className="text-sm font-medium text-gray-700">Description</span>
        <textarea
          className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
          rows={2}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Brief description of what this program does day-to-day."
        />
      </label>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium text-gray-700">Annual cost (USD)</span>
          <input
            type="number"
            min="0"
            className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
            value={form.annualCost}
            onChange={(e) => setForm({ ...form, annualCost: e.target.value })}
            placeholder="e.g. 45000"
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-gray-700">Participants served (annual)</span>
          <input
            type="number"
            min="0"
            className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
            value={form.participantsServed}
            onChange={(e) => setForm({ ...form, participantsServed: e.target.value })}
            placeholder="e.g. 120"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium text-gray-700">Outcome count (optional)</span>
          <input
            type="number"
            min="0"
            className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
            value={form.outcomeCount}
            onChange={(e) => setForm({ ...form, outcomeCount: e.target.value })}
            placeholder="Leave blank if not yet tracked"
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-gray-700">What the outcome count measures</span>
          <input
            className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
            value={form.outcomeDefinition}
            onChange={(e) => setForm({ ...form, outcomeDefinition: e.target.value })}
            placeholder="e.g. Completed the full 12-week program"
          />
        </label>
      </div>

      <label className="block">
        <span className="text-sm font-medium text-gray-700">Notes (optional)</span>
        <textarea
          className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
          rows={2}
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
          placeholder="Anything staff should know before the comparison review."
        />
      </label>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        className="rounded bg-emerald-700 px-4 py-2 font-medium text-white hover:bg-emerald-800"
      >
        Add program
      </button>
    </form>
  );
}
