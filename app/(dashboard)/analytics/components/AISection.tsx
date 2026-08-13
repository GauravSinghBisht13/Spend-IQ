"use client";

import { Brain, ShieldCheck, TrendingUp, Sparkles } from "lucide-react";
import AIConversation from "./AIConversation ";

interface AiSectionProps {
  analytics: any;
  ai: any;
}

export default function AiSection({ analytics, ai }: AiSectionProps) {
  if (!analytics || !ai) return null;

  const score = Math.min(
    Math.max(Number(analytics.analytics.financialScore) || 0, 0),
    100,
  );

  // Score status
  const scoreInfo =
    score < 50
      ? {
          label: "LOW",
          color: "text-red-500",
          stroke: "#ef4444",
          message: "Your spending needs attention",
        }
      : score < 75
        ? {
            label: "MEDIUM",
            color: "text-yellow-500",
            stroke: "#eab308",
            message: "Your finances are fairly balanced",
          }
        : {
            label: "HIGH",
            color: "text-green-500",
            stroke: "#22c55e",
            message: "Your finances are in great shape",
          };

  return (
    <section>
      {/* ================= AI Assistant ================= */}

      <div className="mt-5 w-full rounded-3xl border bg-gradient-to-r from-slate-50 to-green-50 p-5 sm:p-6 lg:p-8">
        <div className="flex w-full items-start gap-4 sm:gap-5">
          {/* AI Icon */}
          <div className="shrink-0 rounded-2xl bg-gradient-to-r from-green-600 to-emerald-500 p-3 sm:p-4 text-white shadow-lg">
            <Brain size={28} />
          </div>

          {/* Main Content */}
          <div className="min-w-0 flex-1">
            <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              Your Personal AI Financial Assistant
            </h2>

            {/* ================= Score + AI Insight ================= */}
            <div className="mt-6 flex w-full flex-col overflow-hidden rounded-3xl border bg-gradient-to-br from-white to-green-50/40 p-5 sm:mt-8 sm:p-6 lg:flex-row lg:p-8">
              {/* ================= Financial Score ================= */}
              <div className="flex w-full shrink-0 flex-col items-center justify-center lg:w-[32%]">
                <div className="relative h-40 w-64 sm:h-44 sm:w-72">
                  {/* Gauge */}
                  <svg
                    viewBox="0 0 240 130"
                    className="h-full w-full"
                    fill="none"
                  >
                    {/* Background arc */}
                    <path
                      d="M 30 110 A 90 90 0 0 1 210 110"
                      stroke="#e5e7eb"
                      strokeWidth="14"
                      strokeLinecap="round"
                    />

                    {/* Progress arc */}
                    <path
                      d="M 30 110 A 90 90 0 0 1 210 110"
                      stroke={scoreInfo.stroke}
                      strokeWidth="14"
                      strokeLinecap="round"
                      pathLength="100"
                      strokeDasharray={`${score} 100`}
                    />
                  </svg>

                  {/* Score */}
                  <div className="absolute inset-x-0 bottom-2 text-center sm:bottom-3">
                    <p
                      className={`text-xl font-semibold sm:text-2xl ${scoreInfo.color}`}
                    >
                      {scoreInfo.label}
                    </p>

                    <div className="mt-1 leading-none">
                      <span className="text-4xl font-bold text-gray-900 sm:text-5xl">
                        {score}
                      </span>

                      <span className="text-sm text-gray-400 sm:text-base">
                        /100
                      </span>
                    </div>
                  </div>
                </div>

                <p className="mt-1 text-center text-xs text-gray-400 sm:text-sm">
                  {scoreInfo.message}
                </p>
              </div>

              {/* ================= AI Insight ================= */}
              <div className="mt-6 w-full border-t border-gray-200 pt-6 lg:mt-0 lg:flex-1 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                <div className="mb-4 flex items-center gap-3">
                  <div className="shrink-0 rounded-xl bg-green-50 p-2.5">
                    <Sparkles className="h-5 w-5 text-green-600" />
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm font-medium text-green-600">
                      AI Financial Analysis
                    </p>

                    <h3 className="text-lg font-semibold text-gray-900 sm:text-xl">
                      Your personalized financial overview
                    </h3>
                  </div>
                </div>

                <p className="text-sm leading-7 text-gray-600">
                  I've analyzed your expenses from{" "}
                  <span className="font-semibold text-gray-900">
                    {analytics.startDate}
                  </span>{" "}
                  to{" "}
                  <span className="font-semibold text-gray-900">
                    {analytics.endDate}
                  </span>
                  . Below are personalized insights, predictions, spending
                  patterns, and recommendations to help improve your financial
                  health.
                </p>

                {/* Optional AI insight */}
                {ai?.heroCard?.spendingInsight && (
                  <div className="mt-5 rounded-2xl border border-gray-100 bg-gray-50 p-4">
                    <p className="text-sm leading-6 text-gray-600">
                      {ai.heroCard.spendingInsight}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* ================= AI Conversation ================= */}
        <AIConversation conversation={ai?.conversation} />
      </div>

      {/* ================= AI Conversation ================= */}
    </section>
  );
}
