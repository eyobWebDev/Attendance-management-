import type { ReactNode } from "react";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  CalendarCheck,
  ClipboardList,
  Settings,
} from "lucide-react";

import Navbar from "../components/Navbar";

interface DashboardLayoutProps {
  children: ReactNode;
}

function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="flex min-h-screen bg-gray-100">
      
      
      <aside className="hidden w-64 flex-col bg-gray-900 text-white md:flex">
        <div className="border-b border-gray-700 px-6 py-5">
          <h2 className="text-xl font-bold">JU Attendance</h2>
          <p className="mt-1 text-sm text-gray-400">
            Management System
          </p>
        </div>

        <nav className="flex-1 space-y-2 px-4 py-6">
          <p className="mb-3 px-3 text-xs font-semibold uppercase text-gray-400">
            Main menu
          </p>

          <div className="flex items-center gap-3 rounded-lg bg-indigo-600 px-3 py-3">
            <LayoutDashboard size={19} />
            <span>Dashboard</span>
          </div>

          <div className="flex items-center gap-3 rounded-lg px-3 py-3 text-gray-300">
            <Users size={19} />
            <span>Students</span>
          </div>

          <div className="flex items-center gap-3 rounded-lg px-3 py-3 text-gray-300">
            <GraduationCap size={19} />
            <span>Lecturers</span>
          </div>

          <div className="flex items-center gap-3 rounded-lg px-3 py-3 text-gray-300">
            <BookOpen size={19} />
            <span>Courses</span>
          </div>

          <div className="flex items-center gap-3 rounded-lg px-3 py-3 text-gray-300">
            <CalendarCheck size={19} />
            <span>Sessions</span>
          </div>

          <div className="flex items-center gap-3 rounded-lg px-3 py-3 text-gray-300">
            <ClipboardList size={19} />
            <span>Attendance</span>
          </div>

          <div className="flex items-center gap-3 rounded-lg px-3 py-3 text-gray-300">
            <Settings size={19} />
            <span>Settings</span>
          </div>
        </nav>

        <div className="border-t border-gray-700 px-6 py-4 text-sm text-gray-400">
          Jimma University
        </div>
      </aside>

    
      <div className="flex min-w-0 flex-1 flex-col">
        <Navbar />

        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;