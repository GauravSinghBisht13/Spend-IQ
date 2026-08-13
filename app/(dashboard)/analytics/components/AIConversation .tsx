"use client";

import { Brain, Sparkles, UserRound, Rocket, CheckCircle2 } from "lucide-react";

const icons = {
  spendingInsights: Brain,
  futureForecast: Sparkles,
  financialPersonality: UserRound,
  actionPlan: Rocket,
};

const colors = {
  spendingInsights: "from-blue-500 to-cyan-500 bg-blue-50 border-blue-100",
  futureForecast:
    "from-violet-500 to-purple-500 bg-violet-50 border-violet-100",
  financialPersonality:
    "from-green-500 to-emerald-500 bg-green-50 border-green-100",
  actionPlan: "from-orange-500 to-red-500 bg-orange-50 border-orange-100",
};

export default function AIConversation({
  conversation,
}: {
  conversation: any[];
}) {
  if (!conversation?.length) {
    return (
      <div className="rounded-3xl border bg-white p-10 text-center text-gray-500">
        AI insights are not available.
      </div>
    );
  }

  return (
    <section className="mt-10">
      {/* Heading */}
      {/* Conversation */}
      <div className="space-y-8">
        {conversation.map((item, index) => {
          const Icon = icons[item.type] || Brain;

          const theme =
            colors[item.type] ||
            "from-gray-500 to-gray-600 bg-gray-50 border-gray-100";

          return (
            <div key={index} className="flex items-start gap-4">
              {/* Avatar */}

              <div
                className={`rounded-2xl bg-gradient-to-br ${theme.split(" ")[0]} ${theme.split(" ")[1]} p-3 text-white shadow-lg`}
              >
                <Icon size={22} />
              </div>

              {/* Bubble */}

              <div className="flex-1 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
                {/* Header */}

                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold">{item.title}</h3>

                  {item.confidence && (
                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                      {item.confidence} Confidence
                    </span>
                  )}
                </div>

                {/* Message */}

                <p className="mt-4 leading-7 text-gray-600">{item.message}</p>

                {/* Highlights */}

                <div className="mt-6 space-y-3">
                  {item.highlights?.map((point: string, i: number) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 rounded-xl bg-gray-50 p-4"
                    >
                      <CheckCircle2
                        size={18}
                        className="mt-0.5 shrink-0 text-green-600"
                      />

                      <p className="text-sm leading-6 text-gray-700">{point}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {/* Chat Input */}
      {/* <div className="mt-10 rounded-3xl border bg-white p-5 shadow-sm">
        <div className="mb-3 text-sm font-medium text-gray-500">
          Ask AI about your finances
        </div>

        <div className="flex gap-3">
          <input
            placeholder="Why is my financial score low?"
            className="flex-1 rounded-2xl border border-gray-300 px-5 py-3 outline-none focus:border-green-500"
          />

          <button className="rounded-2xl bg-green-600 px-6 font-medium text-white transition hover:bg-green-700">
            Ask AI
          </button>
        </div>
      </div> */}
    </section>
  );
}
