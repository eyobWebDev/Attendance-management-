
import {
  CalendarDays,
  Users,
  ClipboardCheck,
} from "lucide-react";

import StatCard from "../components/StatCard";

interface AttendanceItem {
  name: string;
  value: number;
  color: string;
}

const attendance: AttendanceItem[] = [
  { name: "Present", value: 80, color: "#70BCE8" },
  { name: "Absent", value: 6, color: "#EFA39C" },
  { name: "Weekend", value: 8, color: "#75C9A2" },
  { name: "Paid Leave", value: 2, color: "#F28B65" },
  { name: "Holiday Leave", value: 6, color: "#9AE6A7" },
];

function AttendanceRing({ item }: { item: AttendanceItem }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className="w-32 h-32 rounded-full flex items-center justify-center"
        style={{
          background: `conic-gradient(${item.color} ${item.value}%, #f1f5f9 0)`,
        }}
      >
        <div className="w-28 h-28 rounded-full bg-white flex flex-col items-center justify-center">
          <span className="font-semibold text-gray-600">
            {item.value}%
          </span>

          <span className="text-xs text-gray-500">
            {item.name}
          </span>
        </div>
      </div>

      <p className="text-xs text-gray-400">Total: 18</p>
    </div>
  );
}

export default function Dashboard() {
  return (
    <div className="p-6 space-y-8">
      {/* Statistic cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <StatCard
          title="Today's Attendance"
          value="18"
          icon={CalendarDays}
        />

        <StatCard
          title="My Attendance"
          value="View"
          icon={Users}
        />

        <StatCard
          title="Attendance Sheet"
          value="Open"
          icon={ClipboardCheck}
        />
      </div>

      {/* Employee attendance */}
      <section className="bg-white border rounded-xl p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-700">
          Employee Attendance
        </h2>

        <hr className="my-6" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Main donut chart */}
          <div className="flex flex-col items-center gap-5">
            <div
              className="w-64 h-64 rounded-full flex items-center justify-center"
              style={{
                background:
                  "conic-gradient(#70BCE8 0% 60%, #9AE6A7 60% 72%, #F28B65 72% 88%, #EFA39C 88% 96%, #75C9A2 96% 100%)",
              }}
            >
              <div className="w-40 h-40 rounded-full bg-white"></div>
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              {attendance.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center gap-2 text-xs text-gray-600"
                >
                  <span
                    className="w-3 h-3 rounded-sm"
                    style={{ backgroundColor: item.color }}
                  />
                  {item.name}
                </div>
              ))}
            </div>
          </div>

          {/* Percentage charts */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 justify-items-center">
            {attendance.map((item) => (
              <AttendanceRing
                key={item.name}
                item={item}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
