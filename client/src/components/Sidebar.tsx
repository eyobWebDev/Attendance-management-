
import type { Dispatch, SetStateAction } from "react";

import {
  LayoutDashboard,
  FolderKanban,
  Users,
  CalendarDays,
  Coffee,
  ClipboardList,
  UserCircle,
  Wallet,
  Flag,
  LogOut,
} from "lucide-react";

interface SidebarProps {
  activePage: string;
  setActivePage: Dispatch<SetStateAction<string>>;
}

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Projects", icon: FolderKanban },
  { name: "Employee", icon: Users },
  { name: "Leave Management", icon: CalendarDays },
  { name: "Holidays", icon: Coffee },
  { name: "Attendance", icon: ClipboardList },
  { name: "Clients", icon: UserCircle },
  { name: "Payroll", icon: Wallet },
  { name: "Leaders", icon: Flag },
];

export default function Sidebar({
  activePage,
  setActivePage,
}: SidebarProps) {
  return (
    <aside className="w-64 min-h-screen bg-white border-r p-5">
      <h1 className="text-2xl font-bold text-teal-600 mb-10">
        ✳ Logo
      </h1>

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              onClick={() => setActivePage(item.name)}
              className={`w-full flex items-center gap-3 p-3 rounded-lg text-sm
                ${
                  activePage === item.name
                    ? "bg-green-50 text-green-600"
                    : "text-gray-500 hover:bg-gray-100"
                }`}
            >
              <Icon size={19} />
              {item.name}
            </button>
          );
        })}
      </nav>

      <button className="flex gap-3 items-center text-red-500 mt-10 p-3">
        <LogOut size={19} />
        Logout
      </button>
    </aside>
  );
}
