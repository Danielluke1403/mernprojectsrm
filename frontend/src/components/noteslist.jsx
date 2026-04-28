import { useEffect, useState } from "react";
import NoteCard from "./notecard.jsx";

function NotesList() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");
  const [filtered, setFiltered] = useState([]);
  const [activeTag, setActiveTag] = useState("");

  // Fetch notes
  useEffect(() => {
    fetch("http://localhost:5555/notes")
      .then((res) => res.json())
      .then((data) => {
        setNotes(data);
        setFiltered(data);
      });
  }, []);

  // Filter logic
  useEffect(() => {
    let result = notes;

    if (search) {
      result = result.filter((note) =>
        note.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (activeTag) {
      result = result.filter((note) =>
        note.tags.includes(activeTag)
      );
    }

    setFiltered(result);
  }, [search, activeTag, notes]);

  // ✅ Delete logic
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this note?")) return;

    await fetch(`http://localhost:5555/notes/${id}`, {
      method: "DELETE",
    });

    const updated = notes.filter((note) => note._id !== id);
    setNotes(updated);
    setFiltered(updated);
  };

  return (
    <div>
      {/* Search bar */}
      <div className="relative mb-6">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
          
        </span>

        <input
          type="text"
          placeholder="Search your notes..."
          className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 
                     bg-white text-sm focus:outline-none focus:ring-2 focus:ring-gray-300 transition"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Tag filter display */}
      {activeTag && (
        <div className="mb-4 text-sm text-gray-600 flex items-center gap-2">
          <span>Filtering by:</span>
          <span className="px-2 py-1 bg-gray-100 rounded-md">
            {activeTag}
          </span>
          <button
            onClick={() => setActiveTag("")}
            className="text-red-500 text-xs hover:underline"
          >
            clear
          </button>
        </div>
      )}

      {/* Notes Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {filtered.map((note) => (
          <NoteCard
            key={note._id}
            note={note}
            onTagClick={setActiveTag}
            onDelete={handleDelete}   
          />
        ))}
      </div>
    </div>
  );
}

export default NotesList;