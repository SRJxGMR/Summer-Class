const categoryStyles = {
  Personal: "bg-rose-100 text-rose-700 ring-rose-200",
  Work: "bg-sky-100 text-sky-700 ring-sky-200",
  Study: "bg-emerald-100 text-emerald-700 ring-emerald-200",
};

function NoteCard({ note }) {
  const badgeClass =
    categoryStyles[note.category] || "bg-slate-100 text-slate-700 ring-slate-200";

  return (
    <article className="flex min-h-48 flex-col rounded-lg border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-teal-200 hover:shadow-md">
      <div className="mb-4 flex items-start justify-between gap-3">
        <h2 className="text-xl font-semibold leading-tight text-slate-950">
          {note.title}
        </h2>
        <span
          className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ring-1 ${badgeClass}`}
        >
          {note.category}
        </span>
      </div>

      <p className="text-sm leading-6 text-slate-600">{note.body}</p>
    </article>
  );
}

export default NoteCard;
