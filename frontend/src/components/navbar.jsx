function Navbar() {
  return (
    <div className="w-full bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Left */}
        <div className="flex items-center gap-3">
          
          {/* Icon */}
          <div className="w-8 h-8 flex items-center justify-center bg-black text-white rounded-md text-sm">
            N
          </div>

          {/* App Name */}
          <h1 className="text-sm font-medium text-gray-800">
            Notes Organizer
          </h1>
        </div>

      </div>
    </div>
  );
}

export default Navbar;