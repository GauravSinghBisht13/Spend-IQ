"use client";

import { Download } from "lucide-react";
import { generateAnalyticsPDF } from "../utils/generateAnalyticsPDF";

interface ExportAnalyticsButtonProps {
  visible: boolean;
  analyticsData?: any;
  aiData?: any;
}

export default function ExportAnalyticsButton({
  visible,
  analyticsData,
  aiData,
}: ExportAnalyticsButtonProps) {
  if (!visible) {
    return null;
  }

  const handleExport = () => {
    if (!analyticsData || !aiData) {
      return;
    }

    generateAnalyticsPDF(analyticsData, aiData);
  };

  return (
    <div className="flex w-[95%] mx-auto justify-end mb-6">
      <button
        onClick={handleExport}
        className="
          group
          flex
          items-center
          gap-2
          rounded-xl
          border
          border-gray-200
          bg-white
          px-5
          py-2.5
          text-sm
          font-semibold
          text-gray-700
          shadow-sm
          transition-all
          duration-200
          hover:-translate-y-0.5
          hover:border-green-300
          hover:bg-green-50
          hover:text-green-700
          hover:shadow-md
        "
      >
        <Download
          size={18}
          className="transition-transform group-hover:-translate-y-0.5"
        />
        Export Report
      </button>
    </div>
  );
}
