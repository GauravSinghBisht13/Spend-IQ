"use client";

import React, { Suspense } from "react";
import StatsCards from "./components/StatsCards";
import { useQuery } from "@tanstack/react-query";
import { getDashboardInfo } from "../../gateways/dashboardcall";
import { Wallet, CalendarDays, TrendingUp, PiggyBank } from "lucide-react";
import ExpenseCategoryChart from "./components/ExpenseCategoryChart";
import ExpenseTrendChart from "./components/ExpenseTrendChart";
import DateFilter from "./components/DateFilter";
import { useSearchParams } from "next/navigation";
import Loader from "../../components/Loader";

function DashboardContent() {
  const searchParams = useSearchParams();

  const from = searchParams.get("from") || "";
  const to = searchParams.get("to") || "";

  const { data, isLoading, error } = useQuery({
    queryKey: ["dashboard", from, to],
    queryFn: () => getDashboardInfo({ from, to }),
  });

  console.log(data);

  if (isLoading) {
    return <Loader />;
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
    <div className="m-auto mt-4 w-[95%]">
      <StatsCards cards={cards} />

      {/* Date Filter */}
      <div className="mt-6 flex justify-end">
        <DateFilter />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <ExpenseCategoryChart data={stats.categoryWise ?? []} />

        <ExpenseTrendChart data={data.expenseTrend ?? []} />
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<Loader />}>
      <DashboardContent />
    </Suspense>
  );
}
