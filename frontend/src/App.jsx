import { useMemo, useState } from "react";
import NewNoteButton from "./component/NewNoteButton";
import NewNoteModal from "./component/NewNoteModal";
import NoteGrid from "./component/NoteGrid";
import SearchBar from "./component/SearchBar";

const sampleNotes = [
  {
    id: 1,
    title: "Morning reset",
    body: "Plan the day, review priorities, and keep the first hour distraction free.",
    category: "Personal",
  },
  {
    id: 2,
    title: "Client dashboard",
    body: "Check the analytics cards, fix the empty state, and prepare screenshots for review.",
    category: "Work",
  },
  {
    id: 3,
    title: "React practice",
    body: "Revise useState, controlled forms, props, and rendering lists with map.",
    category: "Study",
  },
  {
    id: 4,
    title: "Weekly planning",
    body: "Write down deadlines, block study time, and leave space for project polish.",
    category: "Personal",
  },
];

function App() {
  const [notes, setNotes] = useState(sampleNotes);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredNotes = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    if (!query) {
      return notes;
    }

    return notes.filter((note) => {
      return (
        note.title.toLowerCase().includes(query) ||
        note.body.toLowerCase().includes(query) ||
        note.category.toLowerCase().includes(query)
      );
    });
  }, [notes, searchTerm]);

  const addNote = (note) => {
    setNotes((currentNotes) => [
      {
        id: Date.now(),
        ...note,
      },
      ...currentNotes,
    ]);
    setIsModalOpen(false);
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-950">
      <section className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-6 sm:px-6 lg:px-8">
        <header className="flex flex-col gap-5 border-b border-slate-200 pb-6 md:flex-row md:items-end md:justify-between">
          <div className="text-left">
            <p className="text-sm font-semibold uppercase tracking-wide text-teal-700">
              Week 1 Notes
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-normal text-slate-950 sm:text-4xl">
              My Notes
            </h1>
            <p className="mt-3 max-w-2xl text-base text-slate-600">
              Capture quick thoughts, organize them by category, and find them
              again when you need them.
            </p>
          </div>

          <NewNoteButton onClick={() => setIsModalOpen(true)} />
        </header>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <SearchBar value={searchTerm} onChange={setSearchTerm} />
          <p className="text-left text-sm font-medium text-slate-500 sm:text-right">
            {filteredNotes.length} of {notes.length} notes
          </p>
        </div>

        <NoteGrid notes={filteredNotes} />
      </section>

      {isModalOpen && (
        <NewNoteModal
          onClose={() => setIsModalOpen(false)}
          onSave={addNote}
        />
      )}
    </main>
  );
}

export default App;
