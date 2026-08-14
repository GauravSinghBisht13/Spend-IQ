"use client";

import React, { Suspense } from "react";
import AnalyticsFilter from "./components/AnalyticsFilter";
import { useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { getAnalyticsInfo } from "../../gateways/analyticscall";
import { getAIInsights } from "../../gateways/ai-analyticscall";
import Loader from "../../components/Loader";
import AISection from "./components/AISection";
import ExportAnalyticsButton from "./components/ExportAnalyticsButton";
import AiChatbot from "./components/AiChatbot";

function AnalyticsPageContent() {
  const searchParams = useSearchParams();

  const filter = searchParams.get("filter") || "";
  const from = searchParams.get("from") || "";
  const to = searchParams.get("to") || "";

  // -----------------------------------------
  // ANALYTICS QUERY
  // -----------------------------------------

  const analyticsQuery = useQuery({
    queryKey: ["analytics", filter, from, to],

    queryFn: () =>
      getAnalyticsInfo({
        filter,
        from,
        to,
      }),
  });

  console.log("analytics data from page:", analyticsQuery.data);

  // -----------------------------------------
  // AI INSIGHTS QUERY
  // -----------------------------------------

  const aiQuery = useQuery({
    queryKey: ["ai-insights", filter, from, to, analyticsQuery.data],

    enabled: !!analyticsQuery.data,

    queryFn: () => getAIInsights(analyticsQuery.data),
  });

  return (
    <div className="w-[95%] mx-auto py-8">
      {/* ----------------------------------------- */}
      {/* HEADING */}
      {/* ----------------------------------------- */}

      <div className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900">
          Analytics
          <span className="text-green-600"> & AI Insights</span>
        </h1>

        <p className="mt-2 text-lg text-gray-500">
          Understand your spending with interactive analytics and AI-powered
          financial insights.
        </p>
      </div>

      {/* ----------------------------------------- */}
      {/* EXPORT BUTTON */}
      {/* ----------------------------------------- */}

      <ExportAnalyticsButton
        className="w-[95%] m-auto"
        visible={
          !!analyticsQuery.data &&
          !!aiQuery.data &&
          !analyticsQuery.isLoading &&
          !aiQuery.isLoading
        }
        analyticsData={analyticsQuery.data}
        aiData={aiQuery.data}
      />

      {/* ----------------------------------------- */}
      {/* FILTER */}
      {/* ----------------------------------------- */}

      <div className="mt-6">
        <AnalyticsFilter />
      </div>

      {/* ----------------------------------------- */}
      {/* LOADING */}
      {/* ----------------------------------------- */}

      {analyticsQuery.isLoading && <Loader />}

      {/* ----------------------------------------- */}
      {/* ANALYTICS */}
      {/* ----------------------------------------- */}

      {!analyticsQuery.isLoading && analyticsQuery.data && (
        <AISection analytics={analyticsQuery.data} ai={aiQuery.data} />
      )}

      {/* ----------------------------------------- */}
      {/* AI CHATBOT */}
      {/* ----------------------------------------- */}

      {!analyticsQuery.isLoading && analyticsQuery.data && (
        <AiChatbot analyticsData={analyticsQuery.data} />
      )}
    </div>
  );
}

// -----------------------------------------
// PAGE WITH SUSPENSE
// -----------------------------------------

export default function AnalyticsPage() {
  return (
    <Suspense fallback={<Loader />}>
      <AnalyticsPageContent />
    </Suspense>
  );
}
