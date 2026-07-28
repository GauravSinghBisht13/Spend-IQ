"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function DateFilter() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Local state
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
      <div className="bg-white border rounded-xl shadow-sm p-5 flex gap-4 items-end">
        <div>
          <label className="text-sm font-medium mb-1 block">Start Date</label>

          <Input
            type="date"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
          />
        </div>

        <div>
          <label className="text-sm font-medium mb-1 block">End Date</label>

          <Input
            type="date"
            value={to}
            onChange={(e) => setTo(e.target.value)}
          />
        </div>

        <Button
          className="bg-green-600 hover:bg-green-700"
          onClick={applyFilter}
        >
          Apply
        </Button>

        <Button variant="outline" onClick={clearFilter}>
          Clear
        </Button>
      </div>
    </div>
  );
}
