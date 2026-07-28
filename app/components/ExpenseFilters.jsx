"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useRouter, useSearchParams, usePathname } from "next/navigation";

export default function FilterBar({ filters, setFilters, onClear }) {
  const [showCustomDate, setShowCustomDate] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const handleDateFilter = (value) => {
    setFilters((prev) => ({
      ...prev,
      dateFilter: value,
    }));

    const params = new URLSearchParams(searchParams.toString());

    if (value) {
      params.set("date", value);
    } else {
      params.delete("date");
    }

    if (value !== "custom") {
      params.delete("from");
      params.delete("to");
    }

    router.replace(`${pathname}?${params.toString()}`);

    setShowCustomDate(value === "custom");
  };

  const updateQuery = (key, value) => {
    const params = new URLSearchParams(searchParams.toString());

    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    router.replace(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="w-full flex justify-end ">
      <div className="w-[60%] px-5 py-4  pr-20">
        {/* Main Filter Row */}

        <div className="flex items-center gap-3">
          {/* Search */}

          <Input
            placeholder="Search..."
            value={filters.search}
            onChange={(e) => {
              const value = e.target.value;

              setFilters((prev) => ({
                ...prev,
                search: value,
              }));

              updateQuery("search", value);
            }}
            className="flex-1"
          />

          {/* Category */}

          <select
            value={filters.category}
            onChange={(e) => {
              const value = e.target.value;

              setFilters((prev) => ({
                ...prev,
                category: value,
              }));

              updateQuery("category", value);
            }}
            className="border rounded-md h-10 px-3"
          >
            <option value="">All Categories</option>
            <option>Food & Dining</option>
            <option>Groceries</option>
            <option>Transportation</option>
            <option>Shopping</option>
            <option>Entertainment</option>
            <option>Healthcare</option>
            <option>Travel</option>
            <option>Education</option>
            <option>Utilities</option>
            <option>Rent</option>
            <option>Others</option>
          </select>

          {/* Date */}

          <select
            value={filters.dateFilter}
            onChange={(e) => handleDateFilter(e.target.value)}
            className="border rounded-md h-10 px-3"
          >
            <option value="">All Time</option>
            <option value="week">This Week</option>
            <option value="month">Current Month</option>
            <option value="year">Current Year</option>
            <option value="custom">Custom</option>
          </select>

          {/* Clear */}

          <Button variant="outline" onClick={onClear}>
            Clear
          </Button>
        </div>

        {/* Custom Date */}

        {showCustomDate && (
          <div className="flex gap-3 mt-4">
            <Input
              type="date"
              value={filters.startDate}
              onChange={(e) => {
                const value = e.target.value;

                setFilters((prev) => ({
                  ...prev,
                  startDate: value,
                }));

                updateQuery("from", value);
              }}
            />

            <Input
              type="date"
              value={filters.endDate}
              onChange={(e) => {
                const value = e.target.value;

                setFilters((prev) => ({
                  ...prev,
                  endDate: value,
                }));

                updateQuery("to", value);
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
