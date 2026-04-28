function NoteCard({ note, onTagClick, onDelete }) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-5 hover:shadow-md transition-all">

      {/* Top Icon */}
      <div className="w-10 h-10 flex items-center justify-center bg-gray-100 rounded-lg mb-4">
        📄
      </div>

      {/* Title */}
      <h3 className="font-semibold text-gray-800 text-base">
        {note.title}
      </h3>

      {/* Subject */}
      <p className="text-xs text-gray-500 mt-1 uppercase tracking-wide">
        {note.subject}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mt-3">
        {note.tags?.map((tag, i) => (
          <span
            key={i}
            onClick={() => onTagClick(tag)}
            className="text-xs px-2 py-1 rounded-md bg-gray-100 text-gray-600 hover:bg-gray-200 cursor-pointer transition"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Divider */}
      <div className="border-t border-gray-100 my-4"></div>

      {/* Bottom Row */}
      <div className="flex items-center justify-between">
        <a
          href={`http://localhost:5555/${note.fileUrl}`}
          target="_blank"
          rel="noreferrer"
          className="text-sm text-gray-700 hover:text-black transition flex items-center gap-1"
        >
          Open Document →
        </a>

        {/* ✅ Delete button WORKING */}
        <button
          onClick={() => onDelete(note._id)}
          className="text-gray-400 hover:text-red-500 text-sm transition"
        >
          🗑️
        </button>
      </div>

    </div>
  );
}

export default NoteCard;