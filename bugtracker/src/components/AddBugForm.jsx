import { useState } from "react";
import { STATUSES, PRIORITIES } from "../config/badges";

const EMPTY = { title: "", description: "", priority: "Medium", status: "Open", assignee: "" };

export default function AddBugForm({ onAdd, onCancel }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});

  function set(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function validate() {
    const e = {};
    if (!form.title.trim()) e.title = "Title is required.";
    if (!form.description.trim()) e.description = "Description is required.";
    if (!form.assignee.trim()) e.assignee = "Assignee is required.";
    return e;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) { setErrors(e2); return; }
    onAdd({ ...form, createdAt: new Date().toISOString().split("T")[0] });
    setForm(EMPTY);
    setErrors({});
  }

  const inputBase =
    "w-full rounded-lg border bg-white px-3 py-2 text-sm text-slate-800 placeholder-slate-400 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400";
  const inputNormal = `${inputBase} border-slate-200 hover:border-slate-300`;
  const inputError  = `${inputBase} border-red-400 bg-red-50`;

  return (
    <div className="rounded-2xl bg-white ring-1 ring-slate-200 shadow-md p-6 mb-2">
      <h2 className="text-base font-bold text-slate-800 mb-5 flex items-center gap-2">
        <svg className="h-4 w-4 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
        </svg>
        Report a New Bug
      </h2>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        {/* Title */}
        <Field label="Title" htmlFor="bug-title" error={errors.title}>
          <input
            id="bug-title"
            type="text"
            value={form.title}
            onChange={(e) => set("title", e.target.value)}
            placeholder="Short, descriptive title…"
            className={errors.title ? inputError : inputNormal}
            aria-invalid={!!errors.title}
            aria-describedby={errors.title ? "bug-title-err" : undefined}
          />
        </Field>

        {/* Description */}
        <Field label="Description" htmlFor="bug-desc" error={errors.description}>
          <textarea
            id="bug-desc"
            rows={3}
            value={form.description}
            onChange={(e) => set("description", e.target.value)}
            placeholder="Steps to reproduce, expected vs actual behaviour…"
            className={`${errors.description ? inputError : inputNormal} resize-none`}
            aria-invalid={!!errors.description}
            aria-describedby={errors.description ? "bug-desc-err" : undefined}
          />
        </Field>

        {/* Priority / Status / Assignee row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Field label="Priority" htmlFor="bug-priority">
            <select
              id="bug-priority"
              value={form.priority}
              onChange={(e) => set("priority", e.target.value)}
              className={inputNormal}
            >
              {PRIORITIES.map((p) => <option key={p}>{p}</option>)}
            </select>
          </Field>

          <Field label="Status" htmlFor="bug-status">
            <select
              id="bug-status"
              value={form.status}
              onChange={(e) => set("status", e.target.value)}
              className={inputNormal}
            >
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </Field>

          <Field label="Assignee" htmlFor="bug-assignee" error={errors.assignee}>
            <input
              id="bug-assignee"
              type="text"
              value={form.assignee}
              onChange={(e) => set("assignee", e.target.value)}
              placeholder="Full name…"
              className={errors.assignee ? inputError : inputNormal}
              aria-invalid={!!errors.assignee}
              aria-describedby={errors.assignee ? "bug-assignee-err" : undefined}
            />
          </Field>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-1">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 hover:border-slate-300 hover:bg-slate-50 active:bg-slate-100 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 active:bg-indigo-800 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
          >
            Submit Bug
          </button>
        </div>
      </form>
    </div>
  );
}

function Field({ label, htmlFor, error, children }) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={htmlFor} className="text-xs font-semibold text-slate-600 uppercase tracking-wide">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${htmlFor}-err`} role="alert" className="text-xs text-red-600 mt-0.5">
          {error}
        </p>
      )}
    </div>
  );
}
