import { STATUSES, PRIORITIES } from "../config/badges";

const selectBase =
  "rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 hover:border-slate-300 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 cursor-pointer";

export default function FilterBar({ search, onSearch, statusFilter, onStatus, priorityFilter, onPriority }) {
  const hasFilters = search || statusFilter || priorityFilter;

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:flex-wrap">
      {/* Search */}
      <div className="relative flex-1 min-w-[160px]">
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
          </svg>
        </span>
        <input
          type="search"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Search bugs…"
          aria-label="Search bugs"
          className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-4 text-sm text-slate-800 placeholder-slate-400 hover:border-slate-300 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400"
        />
      </div>

      {/* Status filter */}
      <select
        value={statusFilter}
        onChange={(e) => onStatus(e.target.value)}
        aria-label="Filter by status"
        className={selectBase}
      >
        <option value="">All Statuses</option>
        {STATUSES.map((s) => <option key={s}>{s}</option>)}
      </select>

      {/* Priority filter */}
      <select
        value={priorityFilter}
        onChange={(e) => onPriority(e.target.value)}
        aria-label="Filter by priority"
        className={selectBase}
      >
        <option value="">All Priorities</option>
        {PRIORITIES.map((p) => <option key={p}>{p}</option>)}
      </select>

      {/* Clear */}
      {hasFilters && (
        <button
          onClick={() => { onSearch(""); onStatus(""); onPriority(""); }}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-500 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-700 active:bg-slate-100 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
        >
          Clear filters
        </button>
      )}
    </div>
  );
}
