import { useState, useMemo } from "react";
import { SAMPLE_BUGS } from "./data/sampleBugs";
import BugList from "./components/BugList";
import StatsBar from "./components/StatsBar";
import FilterBar from "./components/FilterBar";
import AddBugForm from "./components/AddBugForm";

export default function App() {
  const [bugs, setBugs] = useState(SAMPLE_BUGS);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");

  function handleAdd(newBug) {
    setBugs((prev) => [{ ...newBug, id: Date.now() }, ...prev]);
    setShowForm(false);
  }

  function handleStatusChange(id, nextStatus) {
    setBugs((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: nextStatus } : b))
    );
  }

  const filteredBugs = useMemo(() => {
    const q = search.toLowerCase();
    return bugs.filter((b) => {
      const matchSearch =
        !q || b.title.toLowerCase().includes(q) || b.description.toLowerCase().includes(q) || b.assignee.toLowerCase().includes(q);
      const matchStatus = !statusFilter || b.status === statusFilter;
      const matchPriority = !priorityFilter || b.priority === priorityFilter;
      return matchSearch && matchStatus && matchPriority;
    });
  }, [bugs, search, statusFilter, priorityFilter]);

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/80 backdrop-blur-md shadow-sm">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            {/* Logo mark */}
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 shadow-sm" aria-hidden="true">
              <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
              </svg>
            </span>
            <div>
              <h1 className="text-base font-bold leading-tight text-slate-900 tracking-tight">BugTracker</h1>
              <p className="text-[11px] font-medium text-slate-400 leading-tight">Internal Dev Tool</p>
            </div>
          </div>

          <button
            onClick={() => setShowForm((v) => !v)}
            aria-expanded={showForm}
            className="flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 active:bg-indigo-800 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
          >
            <svg className={`h-4 w-4 transition-transform duration-200 ${showForm ? "rotate-45" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            {showForm ? "Cancel" : "New Bug"}
          </button>
        </div>
      </header>

      {/* Main content */}
      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <div className="flex flex-col gap-6">

          {/* Stats */}
          <section aria-label="Bug statistics">
            <StatsBar bugs={bugs} />
          </section>

          {/* Add Bug Form (animated) */}
          <div
            className={`overflow-hidden transition-all duration-300 ease-in-out ${showForm ? "max-h-[700px] opacity-100" : "max-h-0 opacity-0"}`}
            aria-live="polite"
          >
            {showForm && (
              <AddBugForm
                onAdd={handleAdd}
                onCancel={() => setShowForm(false)}
              />
            )}
          </div>

          {/* Filters */}
          <section aria-label="Filter bugs">
            <FilterBar
              search={search}
              onSearch={setSearch}
              statusFilter={statusFilter}
              onStatus={setStatusFilter}
              priorityFilter={priorityFilter}
              onPriority={setPriorityFilter}
            />
          </section>

          {/* Results summary */}
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">
              Showing <span className="font-semibold text-slate-700">{filteredBugs.length}</span>
              {" "}of <span className="font-semibold text-slate-700">{bugs.length}</span> bugs
            </p>
          </div>

          {/* Bug list */}
          <section aria-label="Bug list">
            <BugList bugs={filteredBugs} onStatusChange={handleStatusChange} />
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t border-slate-200 bg-white py-5 text-center">
        <p className="text-xs text-slate-400">
          BugTracker &mdash; Internal Developer Tool &mdash; {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
}
