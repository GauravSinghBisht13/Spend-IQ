"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import NoData from "./NoData";

export default function ExpenseTrendChart({ data }) {
  return (
    <div className="mt-8 rounded-2xl bg-white shadow-lg p-6">
      <h2 className="text-xl font-semibold mb-5">Expense Trend</h2>

      <div className="h-[350px]">
        {data && data.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="4 4" />

              <XAxis
                dataKey="date"
                label={{
                  value: "Date",
                  position: "insideBottom",
                  offset: -5,
                }}
              />

              <YAxis
                label={{
                  value: "Amount (₹)",
                  angle: -90,
                  position: "insideLeft",
                }}
              />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="amount"
                stroke="#16a34a"
                strokeWidth={3}
                dot={{ r: 5 }}
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <NoData message="No expenses recorded" />
        )}
      </div>
    </div>
  );
}
