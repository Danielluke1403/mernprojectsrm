import { useState } from "react";

function UploadForm() {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [tags, setTags] = useState("");
  const [file, setFile] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", title);
    formData.append("subject", subject);
    formData.append("tags", tags);
    formData.append("pdf", file);

    await fetch("http://localhost:5555/notes", {
      method: "POST",
      body: formData,
    });

    alert("Uploaded!");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm"
    >
      {/* Title */}
      <h2 className="text-sm font-semibold text-gray-700 mb-5 tracking-wide">
        ADD NEW NOTE
      </h2>

      <div className="flex flex-col gap-4">
        {/* Title Input */}
        <input
          type="text"
          placeholder="title"
          className="w-full px-4 py-2 rounded-lg border border-gray-300 text-sm
                     focus:outline-none focus:ring-2 focus:ring-gray-300 transition"
          onChange={(e) => setTitle(e.target.value)}
        />

        {/* Subject Input */}
        <input
          type="text"
          placeholder="subject"
          className="w-full px-4 py-2 rounded-lg border border-gray-300 text-sm
                     focus:outline-none focus:ring-2 focus:ring-gray-300 transition"
          onChange={(e) => setSubject(e.target.value)}
        />

        {/* Tags Input */}
        <input
          type="text"
          placeholder="tags"
          className="w-full px-4 py-2 rounded-lg border border-gray-300 text-sm
                     focus:outline-none focus:ring-2 focus:ring-gray-300 transition"
          onChange={(e) => setTags(e.target.value)}
        />

        {/* File Upload Box */}
        <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-6 text-sm text-gray-400 cursor-pointer hover:bg-gray-50 transition">
          Upload Pdf
          <input
            type="file"
            accept="application/pdf"
            className="hidden"
            onChange={(e) => setFile(e.target.files[0])}
          />
        </label>

        {/* Button */}
        <button className="w-full bg-gray-900 text-white py-2 rounded-lg text-sm hover:bg-black transition">
          Upload Note
        </button>
      </div>
    </form>
  );
}

export default UploadForm;