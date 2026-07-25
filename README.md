# Intervention Impact Comparator

A decision-support prototype for **Beneath the Canopy, LLC**, built from the firm's
AI-Driven Leadership capstone project. It helps a small nonprofit compare the programs
it already runs — not by producing a single misleading ranking, but by sorting them
into the same evidence tiers GiveWell uses for charitable interventions: **strong**,
**moderate**, and **uncertain**.

## Why it's built this way

The capstone's own hallucination-risk analysis identified the core danger for a tool
like this: an LLM confidently fabricating a citation or cost-effectiveness figure to
justify a "strong evidence" label. This prototype avoids that failure mode entirely by
construction — there is no live model call. Instead:

- **Closed-context grounding.** All evidence-tier placements come from a small,
  hand-curated library (`src/data/evidenceLibrary.ts`), keyed by program category. The
  app can never assign a tier the library doesn't already contain.
- **Deterministic math.** Cost-per-participant, cost-per-outcome, and outcome rate are
  computed directly from the numbers a staff member enters — no inference, no
  estimation.
- **Mandatory human verification.** Every evidence entry ships marked `isPlaceholder:
  true` until a Beneath the Canopy staff member verifies its citations, and every
  program must be marked "staff reviewed" before a report is flagged client-ready. Both
  gates are visible in the UI, not just in code.

This is deliberately the "lighter, two-part mitigation" the capstone's Assignment 3.3
reflection describes as appropriate for a tool at prototype stage — a bridge toward a
fuller RAG-based system later, not a substitute for one.

## Before using this with a real client

The evidence library ships with a handful of illustrative entries naming real,
well-known research (tutoring meta-analyses, Perry Preschool, Housing First, etc.) at a
general level. **None of it has been independently re-verified for this tool.** Before
any client-facing use:

1. Open `src/data/evidenceLibrary.ts`.
2. For each category your client's programs fall into, confirm the cited source still
   says what the summary claims, update the citation if needed, and set
   `isPlaceholder: false` once verified.
3. Add new `EvidenceEntry` objects for any program category not yet covered — don't let
   the app fall back to "uncertain" by omission when better evidence exists; find it
   first.

The Evidence Library tab in the running app surfaces every entry still marked
placeholder, and the Comparison Report tab refuses to call a report client-ready while
any placeholder evidence or unreviewed program remains.

## Running it

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check + production build
npm run test     # unit tests for the comparison logic
```

This is a single-session, client-side app — there is no backend or database. Program
data entered in the browser is not saved anywhere and clears on refresh. Staff should
export/print a comparison report (button on the Comparison Report tab) before closing
the tab if they want to keep it.

## Project structure

```
src/
  types.ts                    Program, EvidenceEntry, and related types
  data/categories.ts          Program category list
  data/evidenceLibrary.ts     The curated evidence library (edit this before client use)
  lib/comparator.ts           Pure functions: metrics, tier matching, sorting, gating
  lib/comparator.test.ts      Unit tests for the above
  components/                 ProgramForm, ProgramList, EvidenceLibraryView, ComparisonReport, TierBadge
  App.tsx                     Tab layout wiring it together
```
