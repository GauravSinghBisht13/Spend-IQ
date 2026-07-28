"use client";

import React from "react";
import StatsCards from "./components/StatsCards";
import { useQuery } from "@tanstack/react-query";
import { getDashboardInfo } from "../../gateways/dashboardcall";
import { Wallet, CalendarDays, TrendingUp, PiggyBank } from "lucide-react";
import ExpenseCategoryChart from "./components/ExpenseCategoryChart";
import ExpenseTrendChart from "./components/ExpenseTrendChart";
import DateFilter from "./components/DateFilter";
import { useSearchParams } from "next/navigation";

const page = () => {
  const searchParams = useSearchParams();

  const from = searchParams.get("from") || "";
  const to = searchParams.get("to") || "";

  const { data, isLoading, error } = useQuery({
    queryKey: ["dashboard", from, to],
    queryFn: () => getDashboardInfo({ from, to }),
  });

  console.log(data);

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>Something went wrong.</p>;
  }

  if (!data?.stats) {
    return <p>No dashboard data found.</p>;
  }

  const stats = data.stats;

  const cards = [
    {
      title: "Total Expenses",
      value: `₹${(stats.lifetimeSpent ?? 0).toLocaleString()}`,
      subtitle: "Lifetime Spending",
      icon: Wallet,
      color: "green",
    },

    {
      title: "Current Month",
      value: `₹${(stats.currentMonthSpent ?? 0).toLocaleString()}`,
      subtitle: "Current Month",
      icon: CalendarDays,
      color: "blue",
    },

    {
      title: "Highest Expense",
      value: `₹${stats.highestExpense?.amount?.toLocaleString() ?? 0}`,
      subtitle: stats.highestExpense?.category ?? "-",
      icon: TrendingUp,
      color: "orange",
    },

    {
      title: "Budget Left",
      value: `₹${(stats.budgetLeft ?? 0).toLocaleString()}`,
      subtitle: `Budget ₹${(stats.budget ?? 0).toLocaleString()}`,
      icon: PiggyBank,
      color: "purple",
    },
  ];

  return (
    <div className="w-[95%] m-auto mt-4">
      <StatsCards cards={cards} />

      {/* Date Filter */}
      <div className="flex justify-end mt-6">
        <DateFilter />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <ExpenseCategoryChart data={stats.categoryWise ?? []} />

        <ExpenseTrendChart data={data.expenseTrend ?? []} />
      </div>
    </div>
  );
};

export default page;
