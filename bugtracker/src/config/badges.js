// Centralised config for badge colours and labels

export const STATUSES = ["Open", "In Progress", "Fixed"];
export const PRIORITIES = ["Low", "Medium", "High", "Critical"];

export const STATUS_STYLES = {
  Open: "bg-sky-100 text-sky-700 ring-1 ring-sky-300",
  "In Progress": "bg-amber-100 text-amber-700 ring-1 ring-amber-300",
  Fixed: "bg-emerald-100 text-emerald-700 ring-1 ring-emerald-300",
};

export const PRIORITY_STYLES = {
  Low: "bg-slate-100 text-slate-600 ring-1 ring-slate-300",
  Medium: "bg-blue-100 text-blue-700 ring-1 ring-blue-300",
  High: "bg-orange-100 text-orange-700 ring-1 ring-orange-300",
  Critical: "bg-red-100 text-red-700 ring-1 ring-red-300",
};

export const PRIORITY_DOT = {
  Low: "bg-slate-400",
  Medium: "bg-blue-500",
  High: "bg-orange-500",
  Critical: "bg-red-500",
};
