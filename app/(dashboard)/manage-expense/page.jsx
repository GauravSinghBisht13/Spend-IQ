"use client";

import React, { Suspense, useState, useEffect } from "react";
import ExpenseInput from "../../components/ExpenseInput";
import { TypeAnimation } from "react-type-animation";
import { ExpenseList } from "../../components/ExpenseList";
import ExpenseFilters from "../../components/ExpenseFilters";

function ExpensePageContent() {
  const [filters, setFilters] = useState({
    search: "",
    category: "",
    dateFilter: "",
    startDate: "",
    endDate: "",
  });

  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(filters.search);
    }, 500);

    return () => clearTimeout(timer);
  }, [filters.search]);

  const clearFilters = () => {
    setFilters({
      search: "",
      category: "",
      dateFilter: "",
      startDate: "",
      endDate: "",
    });
  };

  return (
    <div>
      <section className="flex flex-col items-center justify-center py-10 text-center">
        <TypeAnimation
          sequence={[
            "Track Your Expenses💰",
            2000,
            "Gain AI Insights🤖",
            2000,
            "Build Better Habits✍️",
            2000,
          ]}
          wrapper="h1"
          speed={40}
          repeat={Infinity}
          className="text-center text-5xl font-medium text-green-600"
        />

        <p className="mt-3 max-w-4xl text-lg text-gray-600">
          Record your daily expenses and gain AI-powered insights into your
          spending habits.
        </p>
      </section>

      <ExpenseInput />

      <ExpenseFilters
        filters={filters}
        setFilters={setFilters}
        onClear={clearFilters}
      />

      <ExpenseList
        filters={{
          ...filters,
          search: debouncedSearch,
        }}
      />
    </div>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <ExpensePageContent />
    </Suspense>
  );
}
