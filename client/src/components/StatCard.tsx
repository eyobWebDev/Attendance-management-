
import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
}

export default function StatCard({
  title,
  value,
  icon: Icon,
}: StatCardProps) {
  return (
    <div className="bg-white border rounded-xl p-6 shadow-sm flex items-center justify-between">
      <div>
        <p className="text-gray-500 text-sm">{title}</p>

        <h2 className="text-4xl font-bold mt-2 text-gray-800">
          {value}
        </h2>
      </div>

      <Icon size={42} className="text-teal-500" />
    </div>
  );
}
