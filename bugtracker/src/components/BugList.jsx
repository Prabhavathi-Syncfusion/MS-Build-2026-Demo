import BugCard from "./BugCard";

export default function BugList({ bugs, onStatusChange }) {
  if (bugs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <span className="text-5xl mb-4" aria-hidden="true">🎉</span>
        <p className="text-lg font-semibold text-slate-700">No bugs match your filters</p>
        <p className="text-sm text-slate-400 mt-1">Try adjusting the search or filter options above.</p>
      </div>
    );
  }

  return (
    <ul className="flex flex-col gap-3" role="list">
      {bugs.map((bug) => (
        <li key={bug.id}>
          <BugCard bug={bug} onStatusChange={onStatusChange} />
        </li>
      ))}
    </ul>
  );
}
