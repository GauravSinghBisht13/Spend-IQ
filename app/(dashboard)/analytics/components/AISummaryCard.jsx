"use client";

import {
  Sparkles,
  Wallet,
  Plane,
  CalendarDays,
  TrendingUp,
  ShieldCheck,
} from "lucide-react";

import { Progress } from "@/components/ui/progress";

export default function AISummaryCard({ analytics, ai }) {
  console.log("analytics data ", analytics);
  console.log("ai dtat coming ", ai);

  // Dummy Data

  const data = {
    totalSpent: analytics.analytics.budgetUsed,
    month: "July 2026",
    budgetUsed: 85,
    highestCategory: analytics.analytics.highestCategory.category,
    highestDay: analytics.analytics.highestExpenseDay,
    comparison: `${analytics.analytics.comparisonPercentage} %`,
    score: analytics.analytics.financialScore,
  };

  return (
    <section className="rounded-3xl border bg-gradient-to-r from-green-50 via-white to-emerald-50 shadow-lg overflow-hidden mt-4">
      {/* Header */}

      <div className="flex justify-between items-center px-8 py-6 border-b">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-green-600 text-white">
            <Sparkles size={24} />
          </div>

          <div>
            <h2 className="text-2xl font-bold">AI Financial Summary</h2>

            <p className="text-gray-500">{ai?.heroCard.spendingInsight}</p>
          </div>
        </div>

        <div className="text-right">
          <p className="text-sm text-gray-500">Financial Score</p>

          <h1 className="text-4xl font-bold text-green-600">
            {data.score}
            <span className="text-xl text-gray-500">/100</span>
          </h1>
        </div>
      </div>

      {/* Body */}

      <div className="p-8">
        <p className="text-xl text-gray-700 leading-8">
          You spent{" "}
          <span className="font-bold text-green-600">
            ₹{data.totalSpent.toLocaleString()}
          </span>{" "}
          during <span className="font-semibold">{data.month}</span>.
        </p>

        <p className="mt-3 text-gray-500">{ai?.summary}</p>

        {/* Cards */}

        <div className="grid grid-cols-2 xl:grid-cols-4 gap-5 mt-8">
          <div className="rounded-2xl border bg-white p-5">
            <Wallet className="text-green-600 mb-3" />
            <p className="text-gray-500 text-sm">Budget Used</p>
            <h3 className="font-bold text-2xl">{data.budgetUsed}%</h3>
          </div>

          <div className="rounded-2xl border bg-white p-5">
            <Plane className="text-orange-500 mb-3" />
            <p className="text-gray-500 text-sm">Highest Category</p>
            <h3 className="font-bold text-2xl">{data.highestCategory}</h3>
          </div>

          <div className="rounded-2xl border bg-white p-5">
            <CalendarDays className="text-blue-600 mb-3" />
            <p className="text-gray-500 text-sm">Highest Expense Day</p>
            <h3 className="font-bold text-2xl">{data.highestDay}</h3>
          </div>

          <div className="rounded-2xl border bg-white p-5">
            <TrendingUp className="text-purple-600 mb-3" />
            <p className="text-gray-500 text-sm">Compared to June</p>
            <h3 className="font-bold text-2xl">{data.comparison}</h3>
          </div>
        </div>

        {/* Score */}

        <div className="mt-10 rounded-2xl bg-white border p-6">
          <div className="flex justify-between mb-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="text-green-600" />

              <h3 className="font-semibold text-lg">
                Overall Financial Health
              </h3>
            </div>

            <span className="font-bold text-green-600">{data.score}/100</span>
          </div>

          <Progress value={data.score} className="h-3" />

          <p className="text-gray-500 mt-3">
            {ai?.heroCard.financialHealthInsight}
          </p>
        </div>
      </div>
    </section>
  );
}
