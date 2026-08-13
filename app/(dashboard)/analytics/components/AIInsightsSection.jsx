"use client";

import { Brain, Sparkles, UserRound, Rocket, ChevronRight } from "lucide-react";

export default function AIInsightsSection({ ai }) {
  const spendingInsights = ai?.spendingInsightsCard;
  const futureForecast = ai?.futureForecastCard;
  const personality = ai?.financialPersonalityCard;
  const actionPlan = ai?.actionPlanCard;
  const cards = [
    {
      title: "Spending Insights",
      description:
        "Discover hidden spending patterns and unusual financial behaviour.",
      icon: Brain,
      color: "from-blue-500 to-cyan-500",
      data: spendingInsights,
      component: SpendingInsightsCard,
    },
    {
      title: "Future Forecast",
      description:
        "Predict future spending, financial risks and upcoming trends.",
      icon: Sparkles,
      color: "from-violet-500 to-purple-500",
      data: futureForecast,
      component: FutureForecastCard,
    },
    {
      title: "Financial Personality",
      description: "Understand your money personality and spending habits.",
      icon: UserRound,
      color: "from-emerald-500 to-green-500",
      data: personality,
      component: FinancialPersonalityCard,
    },
    {
      title: "AI Action Plan",
      description:
        "Follow personalized recommendations to improve your finances.",
      icon: Rocket,
      color: "from-orange-500 to-red-500",
      data: actionPlan,
      component: ActionPlanCard,
    },
  ];

  return (
    <section className="mt-14">
      {/* Heading */}

      <div className="mb-10">
        <h2 className="text-3xl font-bold text-gray-900">
          AI Financial Analysis
        </h2>

        <p className="mt-2 text-lg text-gray-500">
          Personalized insights generated from your spending behaviour.
        </p>
      </div>

      {/* AI Cards */}

      <div className="space-y-8">
        {cards.map((card) => {
          const Icon = card.icon;
          const CardComponent = card.component;

          return (
            <div
              key={card.title}
              className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:shadow-xl"
            >
              {/* Header */}

              <div
                className={`flex items-center justify-between bg-gradient-to-r ${card.color} px-8 py-6 text-white`}
              >
                <div className="flex items-center gap-5">
                  <div className="rounded-2xl bg-white/20 p-4 backdrop-blur">
                    <Icon size={30} />
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold">{card.title}</h3>

                    <p className="mt-1 text-sm text-white/90">
                      {card.description}
                    </p>
                  </div>
                </div>

                <ChevronRight size={22} className="opacity-80" />
              </div>

              {/* Body */}

              <div className="p-8">
                <CardComponent data={card.data} />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
