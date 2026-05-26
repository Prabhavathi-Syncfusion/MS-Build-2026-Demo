import { STATUS_STYLES, PRIORITY_STYLES, PRIORITY_DOT } from "../config/badges";

export function StatusBadge({ status }) {
  const styles = STATUS_STYLES[status] ?? "bg-slate-100 text-slate-600 ring-1 ring-slate-300";
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold tracking-wide ${styles}`}
    >
      {status}
    </span>
  );
}

export function PriorityBadge({ priority }) {
  const styles = PRIORITY_STYLES[priority] ?? "bg-slate-100 text-slate-600 ring-1 ring-slate-300";
  const dot = PRIORITY_DOT[priority] ?? "bg-slate-400";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold tracking-wide ${styles}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dot}`} aria-hidden="true" />
      {priority}
    </span>
  );
}
