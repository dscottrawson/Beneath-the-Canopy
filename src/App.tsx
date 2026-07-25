import { useMemo, useState } from 'react';
import { ProgramForm } from './components/ProgramForm';
import { ProgramList } from './components/ProgramList';
import { EvidenceLibraryView } from './components/EvidenceLibraryView';
import { ComparisonReport } from './components/ComparisonReport';
import { buildComparison } from './lib/comparator';
import type { Program } from './types';

type Tab = 'programs' | 'evidence' | 'report';

const TABS: { id: Tab; label: string }[] = [
  { id: 'programs', label: 'Programs' },
  { id: 'evidence', label: 'Evidence Library' },
  { id: 'report', label: 'Comparison Report' },
];

function App() {
  const [programs, setPrograms] = useState<Program[]>([]);
  const [tab, setTab] = useState<Tab>('programs');

  const comparison = useMemo(() => buildComparison(programs), [programs]);

  function handleAdd(program: Program) {
    setPrograms((prev) => [...prev, program]);
  }

  function handleRemove(id: string) {
    setPrograms((prev) => prev.filter((p) => p.id !== id));
  }

  function handleToggleReviewed(id: string) {
    setPrograms((prev) =>
      prev.map((p) => (p.id === id ? { ...p, staffReviewed: !p.staffReviewed } : p)),
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="no-print border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-6">
          <h1 className="text-2xl font-semibold text-gray-900">Intervention Impact Comparator</h1>
          <p className="mt-1 text-sm text-gray-600">
            Beneath the Canopy · Compare the programs a nonprofit already runs by strength of evidence,
            not a single misleading ranking. Data entered here stays in this browser session only and is
            not saved anywhere.
          </p>
        </div>
      </header>

      <nav className="no-print border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-4xl gap-1 px-4">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`border-b-2 px-4 py-3 text-sm font-medium ${
                tab === t.id
                  ? 'border-emerald-700 text-emerald-800'
                  : 'border-transparent text-gray-500 hover:text-gray-800'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </nav>

      <main className="mx-auto max-w-4xl px-4 py-8">
        {tab === 'programs' && (
          <div className="space-y-6">
            <ProgramForm onAdd={handleAdd} />
            <ProgramList programs={programs} onRemove={handleRemove} onToggleReviewed={handleToggleReviewed} />
          </div>
        )}
        {tab === 'evidence' && <EvidenceLibraryView />}
        {tab === 'report' && <ComparisonReport rows={comparison} />}
      </main>
    </div>
  );
}

export default App;
