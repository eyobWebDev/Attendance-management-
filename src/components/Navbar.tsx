import { Bell, Search } from "lucide-react";

function Navbar() {
  return (
    <header className="flex h-16 items-center justify-between border-b border-gray-200 bg-white px-6">
      <div>
        <h1 className="text-xl font-semibold text-gray-800">
          Dashboard
        </h1>
        <p className="text-sm text-gray-500">
          Jimma University Attendance Management
        </p>
      </div>

      <div className="flex items-center gap-5">
        <button className="text-gray-500 hover:text-gray-800">
          <Search size={20} />
        </button>

        <button className="relative text-gray-500 hover:text-gray-800">
          <Bell size={20} />
          <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-red-500" />
        </button>

        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 font-semibold text-indigo-700">
          KS
        </div>
      </div>
    </header>
  );
}

export default Navbar;