"use client";

import { ArrowUpRight } from "lucide-react";

export default function StatsCard({
  title,
  value,
  subtitle,
  icon: Icon,
  color = "green",
}) {
  const colors = {
    green: "from-green-50 to-green-100 text-green-600 border-green-200",
    blue: "from-blue-50 to-blue-100 text-blue-600 border-blue-200",
    orange: "from-orange-50 to-orange-100 text-orange-600 border-orange-200",
    purple: "from-purple-50 to-purple-100 text-purple-600 border-purple-200",
  };

  return (
    <div
      className={`rounded-2xl border bg-gradient-to-br ${colors[color]} p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>

          <h2 className="mt-3 text-3xl font-bold text-gray-900">{value}</h2>

          {subtitle && <p className="mt-2 text-sm text-gray-500">{subtitle}</p>}
        </div>

        <div className="rounded-xl bg-white p-3 shadow">
          <Icon className="h-6 w-6" />
        </div>
      </div>
    </div>
  );
}
