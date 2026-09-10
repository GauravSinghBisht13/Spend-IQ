"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function DateFilter() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  // Sync state with URL whenever URL changes
  useEffect(() => {
    setFrom(searchParams.get("from") || "");
    setTo(searchParams.get("to") || "");
  }, [searchParams]);

  const applyFilter = () => {
    const params = new URLSearchParams(searchParams.toString());

    if (from) params.set("from", from);
    else params.delete("from");

    if (to) params.set("to", to);
    else params.delete("to");

    router.replace(`${pathname}?${params.toString()}`);
  };

  const clearFilter = () => {
    setFrom("");
    setTo("");

    router.replace(pathname);
  };

  return (
    <div className="w-full flex justify-end">
      <div className="w-full rounded-xl border bg-white p-4 shadow-sm sm:p-5 md:w-auto">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:flex md:items-end">
          {/* Start Date */}
          <div className="min-w-0">
            <label className="mb-1 block text-xs font-medium text-gray-700 sm:text-sm">
              Start Date
            </label>

            <Input
              type="date"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="w-full"
            />
          </div>

          {/* End Date */}
          <div className="min-w-0">
            <label className="mb-1 block text-xs font-medium text-gray-700 sm:text-sm">
              End Date
            </label>

            <Input
              type="date"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="w-full"
            />
          </div>

          {/* Apply */}
          <Button
            className="w-full bg-green-600 hover:bg-green-700 md:w-auto"
            onClick={applyFilter}
          >
            Apply
          </Button>

          {/* Clear */}
          <Button
            variant="outline"
            className="w-full md:w-auto"
            onClick={clearFilter}
          >
            Clear
          </Button>
        </div>
      </div>
    </div>
  );
}
