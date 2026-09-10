"use client";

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
      className={`rounded-2xl border bg-gradient-to-br ${colors[color]} p-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-4 md:p-6`}
    >
      <div className="flex items-start justify-between gap-2">
        {/* Text Content */}
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-medium text-gray-500 sm:text-sm">
            {title}
          </p>

          <h2 className="mt-1 break-words text-xl font-bold text-gray-900 sm:mt-2 sm:text-2xl md:mt-3 md:text-3xl">
            {value}
          </h2>

          {subtitle && (
            <p className="mt-1 break-words text-xs text-gray-500 sm:mt-2 sm:text-sm">
              {subtitle}
            </p>
          )}
        </div>

        {/* Icon */}
        <div className="shrink-0 rounded-lg bg-white p-2 shadow sm:rounded-xl sm:p-2.5 md:p-3">
          <Icon className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6" />
        </div>
      </div>
    </div>
  );
}
