import Navbar from "../components/navbar.jsx";
import UploadForm from "../components/uploadform.jsx";
import NotesList from "../components/noteslist.jsx";

function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      
      {/* Navbar stays clean */}
      <Navbar />

      {/* Main Layout */}
      <div className="max-w-7xl mx-auto flex gap-8 px-6 py-8">
        
        {/* LEFT - Upload */}
        <div className="w-1/3">
          <UploadForm />
        </div>

        {/* RIGHT - Notes */}
        <div className="w-2/3">
          <NotesList />
        </div>

      </div>
    </div>
  );
}
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap" rel="stylesheet"></link>
export default Home;