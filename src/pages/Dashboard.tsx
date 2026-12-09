import {
  Building2,
  Users,
  GraduationCap,
  CalendarCheck,
} from "lucide-react";

import DashboardLayout from "../layouts/DashboardLayout";

const statistics = [
  {
    title: "Total Colleges",
    value: "0",
    description: "Registered colleges",
    icon: Building2,
  },
  {
    title: "Total Students",
    value: "0",
    description: "Registered students",
    icon: Users,
  },
  {
    title: "Total Lecturers",
    value: "0",
    description: "Registered lecturers",
    icon: GraduationCap,
  },
  {
    title: "Class Sessions",
    value: "0",
    description: "Scheduled sessions",
    icon: CalendarCheck,
  },
];

function Dashboard() {
  return (
    <DashboardLayout>
      <section>
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            Welcome back, Administrator
          </h2>

          <p className="mt-1 text-gray-500">
            Here's an overview of the university attendance system.
          </p>
        </div>

  
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {statistics.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-gray-500">
                    {item.title}
                  </p>

                  <div className="rounded-lg bg-indigo-50 p-3 text-indigo-600">
                    <Icon size={22} />
                  </div>
                </div>

                <h3 className="mt-4 text-3xl font-bold text-gray-800">
                  {item.value}
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>


        <div className="mt-8 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-800">
            Recent Activity
          </h3>

          <p className="mt-1 text-sm text-gray-500">
            Recent attendance system activities will appear here.
          </p>

          <div className="py-12 text-center">
            <CalendarCheck
              size={40}
              className="mx-auto text-gray-300"
            />

            <p className="mt-3 font-medium text-gray-600">
              No activities yet
            </p>

            <p className="mt-1 text-sm text-gray-400">
              Activities will appear when the system starts recording data.
            </p>
          </div>
        </div>
      </section>
    </DashboardLayout>
  );
}

export default Dashboard;