
import { useState } from "react";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";

export default function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <main className="flex-1 min-w-0">
        <Navbar activePage={activePage} />

        {activePage === "Dashboard" && <Dashboard />}

        {activePage === "Projects" && <Projects />}

        {!["Dashboard", "Projects"].includes(activePage) && (
          <div className="p-8">
            <h2 className="text-xl font-semibold">
              {activePage}
            </h2>

            <p className="text-gray-500 mt-2">
              This page is assigned to another group member.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
