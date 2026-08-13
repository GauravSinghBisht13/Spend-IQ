import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth-guard";

export async function GET(request: Request) {
  try {
    const { user } = await requireAuth();
    const userId = user.id;

    const { searchParams } = new URL(request.url);

    const filter = searchParams.get("filter");

    let startDate = new Date();
    let endDate = new Date();

    const now = new Date();

    switch (filter) {
      case "previous-month":
        startDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        endDate = new Date(now.getFullYear(), now.getMonth(), 0);
        break;

      case "last-6-months":
        startDate = new Date(now.getFullYear(), now.getMonth() - 5, 1);
        endDate = now;
        break;

      case "last-year":
        startDate = new Date(now.getFullYear() - 1, 0, 1);
        endDate = new Date(now.getFullYear() - 1, 11, 31);
        break;

      case "custom": {
        const from = searchParams.get("from");
        const to = searchParams.get("to");

        if (from && to) {
          startDate = new Date(from);
          endDate = new Date(to);
        }
        break;
      }

      default:
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        endDate = now;
    }

    //------------------------------------------------

    const [profile, expenses, categoryWise, highestExpense, previousTotal] =
      await Promise.all([
        prisma.user.findUnique({
          where: {
            id: userId,
          },
          select: {
            budget: true,
            currency: true,
            profession: true,
            name: true,
          },
        }),

        prisma.expense.findMany({
          where: {
            userId,
            date: {
              gte: startDate,
              lte: endDate,
            },
          },
          orderBy: {
            date: "asc",
          },
        }),

        prisma.expense.groupBy({
          by: ["category"],

          where: {
            userId,
            date: {
              gte: startDate,
              lte: endDate,
            },
          },

          _sum: {
            amount: true,
          },

          orderBy: {
            _sum: {
              amount: "desc",
            },
          },
        }),

        prisma.expense.findFirst({
          where: {
            userId,
            date: {
              gte: startDate,
              lte: endDate,
            },
          },

          orderBy: {
            amount: "desc",
          },
        }),

        prisma.expense.aggregate({
          where: {
            userId,

            date: {
              gte: new Date(
                startDate.getFullYear(),
                startDate.getMonth() - 1,
                1,
              ),
              lt: startDate,
            },
          },

          _sum: {
            amount: true,
          },
        }),
      ]);

    //------------------------------------------------
    const totalSpent = expenses.reduce((sum, item) => sum + item.amount, 0);

    const budget = profile?.budget ?? 0;

    // Actual amount spent during selected period
    const budgetUsed = totalSpent;

    // Percentage of budget used
    const budgetUsedPercentage = budget > 0 ? (budgetUsed / budget) * 100 : 0;

    // Remaining budget
    const budgetLeft = budget - budgetUsed;
    //------------------------------------------------

    const highestCategory = categoryWise.length > 0 ? categoryWise[0] : null;

    //------------------------------------------------

    const highestExpenseDay = highestExpense?.date
      ? new Intl.DateTimeFormat("en-IN", {
          day: "numeric",
          month: "long",
          year: "numeric",
        }).format(highestExpense.date)
      : null;

    //------------------------------------------------

    const previousSpent = previousTotal._sum.amount ?? 0;

    let comparison = 0;

    if (previousSpent > 0) {
      comparison = ((totalSpent - previousSpent) / previousSpent) * 100;
    }

    //------------------------------------------------

    let score = 100;

    if (budget > 0) {
      const used = budgetUsed;

      if (used > 100) score -= 40;
      else if (used > 90) score -= 25;
      else if (used > 80) score -= 15;
      else if (used > 70) score -= 10;
    }

    if (highestCategory?._sum.amount) {
      const highestShare = (highestCategory._sum.amount / totalSpent) * 100;

      if (highestShare > 60) score -= 10;
    }

    score = Math.max(score, 0);

    //------------------------------------------------

    return Response.json({
      filter,

      startDate,

      endDate,

      profile,

      analytics: {
        totalSpent,

        budget,

        budgetUsed,

        budgetUsedPercentage: Number(budgetUsedPercentage.toFixed(2)),

        budgetLeft,

        highestCategory: {
          category: highestCategory?.category ?? "-",
          amount: highestCategory?._sum.amount ?? 0,
        },

        categoryTotals: categoryWise.map((item) => ({
          category: item.category,
          amount: item._sum.amount ?? 0,
        })),

        highestExpense,

        highestExpenseDay,

        previousSpent,

        comparisonPercentage: Number(comparison.toFixed(2)),

        financialScore: score,
      },

      expenses,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        message: "Failed to load analytics",
      },
      {
        status: 500,
      },
    );
  }
}
