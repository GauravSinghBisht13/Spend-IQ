"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { CalendarDays, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function AnalyticsFilter() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [filter, setFilter] = useState(
    searchParams.get("filter") || "current-month",
  );

  const [startDate, setStartDate] = useState(searchParams.get("from") || "");
  const [endDate, setEndDate] = useState(searchParams.get("to") || "");

  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());

    params.set("filter", filter);

    if (filter !== "custom") {
      params.delete("from");
      params.delete("to");
    }

    router.replace(`${pathname}?${params.toString()}`);
  }, [filter]);

  const handleAnalyze = () => {
    const params = new URLSearchParams(searchParams.toString());

    params.set("filter", filter);

    if (filter === "custom") {
      if (startDate) params.set("from", startDate);
      if (endDate) params.set("to", endDate);
    }

    router.replace(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="rounded-3xl bg-white border shadow-sm p-6 mt-2">
      <div className="flex items-center gap-3 flex-wrap lg:flex-nowrap">
        <div className="flex items-center gap-2 mr-6 whitespace-nowrap">
          <CalendarDays className="h-5 w-5 text-green-600" />
          <h2 className="text-lg font-semibold">Select Time Range</h2>
        </div>

        <div className="flex items-center gap-3">
          <label className="text-sm font-medium text-gray-600">Filter</label>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-56 h-11 rounded-xl border border-gray-300 px-4 focus:border-green-600 focus:ring-2 focus:ring-green-100 outline-none"
          >
            <option value="current-month">Current Month</option>
            <option value="previous-month">Previous Month</option>
            <option value="last-6-months">Last 6 Months</option>
            <option value="last-year">Last Year</option>
            <option value="custom">Custom Date Range</option>
          </select>
        </div>

        {filter === "custom" && (
          <>
            <span className="font-semibold text-gray-400 px-2">OR</span>

            <Input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-48 h-11 rounded-xl"
            />

            <Input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-48 h-11 rounded-xl"
            />
          </>
        )}

        <Button
          onClick={handleAnalyze}
          className="h-11 px-8 rounded-xl bg-green-600 hover:bg-green-700"
        >
          <Sparkles className="mr-2 h-4 w-4" />
          Analyze
        </Button>
      </div>
    </div>
  );
}
