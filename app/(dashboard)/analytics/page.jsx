"use client";
import React from "react";
import AnalyticsFilter from "./components/AnalyticsFilter";
import AISummaryCard from "./components/AISummaryCard";
import { useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { getAnalyticsInfo } from "../../gateways/analyticscall";
import { getAIInsights } from "../../gateways/ai-analyticscall";
import Loader from "../../components/Loader";
import AIInsightsSection from "./components/AIInsightsSection";
import AIConversation from "./components/AIConversation ";
import AiSection from "./components/AISection";
import ExportAnalyticsButton from "./components/ExportAnalyticsButton";
import AiChatbot from "./components/AiChatbot";

const page = () => {
  const searchParams = useSearchParams();

  const filter = searchParams.get("filter") || "";
  const from = searchParams.get("from") || "";
  const to = searchParams.get("to") || "";

  // 1. Fetch Analytics
  const analyticsQuery = useQuery({
    queryKey: ["analytics", filter, from, to],
    queryFn: () =>
      getAnalyticsInfo({
        filter,
        from,
        to,
      }),
  });

  console.log("analytics data from page ", analyticsQuery.data);

  // 2. Fetch AI only after analytics is available
  const aiQuery = useQuery({
    queryKey: ["ai-insights", filter, from, to, analyticsQuery.data],

    enabled: !!analyticsQuery.data,

    queryFn: () => getAIInsights(analyticsQuery.data),
  });

  return (
    <>
      <div className="w-[95%] mx-auto py-8 gap-2">
        {/* Heading */}

        <div className="mb-8">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900">
            Analytics
            <span className="text-green-600"> & AI Insights</span>
          </h1>

          <p className="mt-2 text-gray-500 text-lg">
            Understand your spending with interactive analytics and AI-powered
            financial insights.
          </p>
        </div>

        {/* Filter */}
      </div>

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

      <div className="w-[95%] m-auto">
        <AnalyticsFilter />

        {/* Placeholder */}

        {/* Loading */}
        {analyticsQuery.isLoading && <Loader />}

        {/* Analytics Loaded */}
        {!analyticsQuery.isLoading && analyticsQuery.data && (
          // <AISummaryCard
          //   analytics={analyticsQuery.data}
          //   ai={aiQuery.data}
          //   aiLoading={aiQuery.isLoading}
          // />

          <AiSection analytics={analyticsQuery.data} ai={aiQuery.data} />
        )}
        {!analyticsQuery.isLoading && analyticsQuery.data && (
          <AiChatbot analyticsData={analyticsQuery.data} />
        )}
      </div>
    </>
  );
};

export default page;
