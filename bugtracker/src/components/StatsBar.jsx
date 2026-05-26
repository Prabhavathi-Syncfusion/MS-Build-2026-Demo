import { STATUSES } from "../config/badges";
import { STATUS_STYLES } from "../config/badges";

export default function StatsBar({ bugs }) {
  const total = bugs.length;
  const counts = Object.fromEntries(STATUSES.map((s) => [s, 0]));
  bugs.forEach((b) => { if (counts[b.status] !== undefined) counts[b.status]++; });

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      <StatCard label="Total Bugs" value={total} className="bg-white ring-slate-200" valueClass="text-slate-800" />
      <StatCard label="Open" value={counts["Open"]} className="bg-sky-50 ring-sky-200" valueClass="text-sky-700" />
      <StatCard label="In Progress" value={counts["In Progress"]} className="bg-amber-50 ring-amber-200" valueClass="text-amber-700" />
      <StatCard label="Fixed" value={counts["Fixed"]} className="bg-emerald-50 ring-emerald-200" valueClass="text-emerald-700" />
    </div>
  );
}

function StatCard({ label, value, className, valueClass }) {
  return (
    <div className={`flex flex-col items-center justify-center rounded-2xl px-4 py-4 ring-1 shadow-sm ${className}`}>
      <span className={`text-3xl font-bold tabular-nums ${valueClass}`}>{value}</span>
      <span className="mt-0.5 text-xs font-medium text-slate-500 uppercase tracking-wide">{label}</span>
    </div>
  );
}
