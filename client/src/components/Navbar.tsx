
import { Menu, Search, Mail, Bell } from "lucide-react";

interface NavbarProps {
  activePage: string;
}

export default function Navbar({ activePage }: NavbarProps) {
  return (
    <header className="h-20 bg-white border-b flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        <Menu className="text-teal-600" />
        <h2 className="text-xl font-semibold text-gray-700">
          {activePage}
        </h2>
      </div>

      <div className="hidden md:flex items-center border-2 border-teal-500 rounded-md px-3 w-96">
        <input
          type="text"
          placeholder="Search"
          className="w-full py-2 outline-none"
        />
        <Search size={20} className="text-teal-500" />
      </div>

      <div className="flex items-center gap-5">
        <Mail className="text-teal-600" />
        <Bell className="text-teal-600" />

        <div className="hidden sm:block text-right">
          <p className="font-semibold text-sm">Admin User</p>
          <p className="text-xs text-gray-400">UI/UX Designer</p>
        </div>

        <div className="w-10 h-10 rounded-full bg-green-100 border-2 border-green-500 flex items-center justify-center">
          A
        </div>
      </div>
    </header>
  );
}
