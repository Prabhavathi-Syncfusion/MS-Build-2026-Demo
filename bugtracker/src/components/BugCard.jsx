import { useState } from "react";
import { StatusBadge, PriorityBadge } from "./Badges";
import { STATUSES } from "../config/badges";

export default function BugCard({ bug, onStatusChange }) {
  const [expanded, setExpanded] = useState(false);

  const nextStatus = STATUSES[(STATUSES.indexOf(bug.status) + 1) % STATUSES.length];

  return (
    <article
      className={`group rounded-2xl bg-white shadow-sm ring-1 transition-shadow duration-200 hover:shadow-md ${
        bug.status === "Fixed" ? "ring-emerald-200" : "ring-slate-200"
      }`}
    >
      <div className="flex flex-col gap-3 p-5">
        {/* Top row: ID + badges */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-mono font-semibold text-slate-400">#{String(bug.id).padStart(3, "0")}</span>
          <StatusBadge status={bug.status} />
          <PriorityBadge priority={bug.priority} />
        </div>

        {/* Title + expand toggle */}
        <div className="flex items-start justify-between gap-4">
          <h3
            className={`text-sm font-semibold leading-snug ${
              bug.status === "Fixed" ? "line-through text-slate-400" : "text-slate-800"
            }`}
          >
            {bug.title}
          </h3>
          <button
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            aria-label={expanded ? "Collapse description" : "Expand description"}
            className="shrink-0 mt-0.5 text-slate-400 hover:text-slate-600 active:text-slate-800 rounded transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-indigo-500"
          >
            <svg
              className={`h-4 w-4 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>

        {/* Description (collapsible) */}
        <div
          className={`overflow-hidden transition-all duration-300 ease-in-out ${
            expanded ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <p className="text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
            {bug.description}
          </p>
        </div>

        {/* Meta row: assignee, date, action */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
          <div className="flex items-center gap-3 text-xs text-slate-500">
            {/* Assignee */}
            <span className="flex items-center gap-1.5">
              <span
                className="flex h-5 w-5 items-center justify-center rounded-full bg-indigo-100 text-[10px] font-bold text-indigo-600"
                aria-hidden="true"
              >
                {bug.assignee.charAt(0).toUpperCase()}
              </span>
              {bug.assignee}
            </span>

            {/* Date */}
            <span className="flex items-center gap-1 text-slate-400">
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2z" />
              </svg>
              {bug.createdAt}
            </span>
          </div>

          {/* Advance status button */}
          {bug.status !== "Fixed" && (
            <button
              onClick={() => onStatusChange(bug.id, nextStatus)}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 active:bg-indigo-100 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
            >
              → Move to {nextStatus}
            </button>
          )}

          {bug.status === "Fixed" && (
            <span className="flex items-center gap-1 text-xs font-medium text-emerald-600">
              <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143z" clipRule="evenodd" />
              </svg>
              Resolved
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
