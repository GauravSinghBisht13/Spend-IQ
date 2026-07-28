"use client";
import React from "react";
import ExpenseInput from "../../components/ExpenseInput";
import { TypeAnimation } from "react-type-animation";
import { ExpenseList } from "../../components/ExpenseList";
import ExpenseFilters from "../../components/ExpenseFilters";
import { useState } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";

const page = () => {
  const [filters, setFilters] = useState({
    search: "",
    category: "",
    dateFilter: "",
    startDate: "",
    endDate: "",
  });

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const clearFilters = () => {
    setFilters({
      search: "",
      category: "",
      dateFilter: "",
      startDate: "",
      endDate: "",
    });
    router.replace(pathname);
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
          className="text-5xl font-medium text-green-600 text-center"
        />
        <p className="mt-3 max-w-4xl text-gray-600 text-lg">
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
      <ExpenseList />
    </div>
  );
};

export default page;
