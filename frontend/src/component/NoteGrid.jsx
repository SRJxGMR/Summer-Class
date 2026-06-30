import NoteCard from "./NoteCard";

function NoteGrid({ notes }) {
  if (notes.length === 0) {
    return (
      <div className="mt-8 rounded-lg border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
        <h2 className="text-lg font-semibold text-slate-900">No notes found</h2>
        <p className="mt-2 text-sm text-slate-500">
          Try another search or add a fresh note.
        </p>
      </div>
    );
  }

  return (
    <section className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {notes.map((note) => (
        <NoteCard key={note.id} note={note} />
      ))}
    </section>
  );
}

export default NoteGrid;
