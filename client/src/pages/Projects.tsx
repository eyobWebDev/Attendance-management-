
import { Plus, Search, MoreHorizontal } from "lucide-react";

const projects = [
  {
    id: 1,
    name: "Attendance Management System",
    manager: "Admin",
    deadline: "30 Dec 2026",
    status: "In Progress"
  },
  {
    id: 2,
    name: "Employee Management",
    manager: "John",
    deadline: "15 Jan 2027",
    status: "Pending"
  },
  {
    id: 3,
    name: "Payroll Management",
    manager: "Admin",
    deadline: "20 Jan 2027",
    status: "Completed"
  }
];

export default function Projects() {
  return (
    <div className="p-6 space-y-6">

      {/* Heading */}

      <div className="flex flex-wrap justify-between items-center gap-4">

        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Projects
          </h1>

          <p className="text-sm text-gray-500">
            Manage and monitor your projects
          </p>
        </div>

        <button className="flex items-center gap-2 bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700">
          <Plus size={18} />
          Add Project
        </button>

      </div>

      {/* Projects table */}

      <div className="bg-white border rounded-xl p-5">

        <div className="flex items-center border rounded-lg px-3 max-w-sm mb-6">

          <Search size={18} className="text-gray-400" />

          <input
            placeholder="Search projects..."
            className="w-full p-2 outline-none"
          />

        </div>

        <div className="overflow-x-auto">

          <table className="w-full text-left text-sm">

            <thead>
              <tr className="border-b bg-gray-50 text-gray-500">
                <th className="p-4">Project Name</th>
                <th className="p-4">Manager</th>
                <th className="p-4">Deadline</th>
                <th className="p-4">Status</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>

            <tbody>

              {projects.map((project) => (
                <tr key={project.id} className="border-b hover:bg-gray-50">

                  <td className="p-4 font-medium">
                    {project.name}
                  </td>

                  <td className="p-4 text-gray-500">
                    {project.manager}
                  </td>

                  <td className="p-4 text-gray-500">
                    {project.deadline}
                  </td>

                  <td className="p-4">

                    <span className={`px-3 py-1 rounded-full text-xs ${
                      project.status === "Completed"
                        ? "bg-green-100 text-green-700"
                        : project.status === "Pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-blue-100 text-blue-700"
                    }`}>
                      {project.status}
                    </span>

                  </td>

                  <td className="p-4">
                    <button className="text-gray-500">
                      <MoreHorizontal size={20} />
                    </button>
                  </td>

                </tr>
              ))}

            </tbody>

          </table>
        </div>
      </div>
    </div>
  );
}
