import { prisma } from "@/lib/db";
import { requireAuth } from "../../../lib/auth-guard";

export async function GET(request: Request) {
  try {
    const { user } = await requireAuth();
    const userId = user.id;

    const now = new Date();

    const { searchParams } = new URL(request.url);

    const from = searchParams.get("from");
    const to = searchParams.get("to");

    // ============================
    // Current Month Range (Cards)
    // ============================

    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const endOfMonth = now;

    // ============================
    // Filter Range (Charts)
    // ============================

    const startDate = from?.trim() ? new Date(from) : startOfMonth;

    const endDate = to?.trim() ? new Date(to) : endOfMonth;

    const [
      profile,

      // Lifetime Spend
      lifetimeExpense,

      // Current Month Spend
      currentMonthExpense,

      // Highest Current Month Expense
      highestExpense,

      // Pie Chart
      categoryWise,

      // Line Chart
      monthlyExpenses,

      // Recent Expenses
      recentExpenses,
    ] = await Promise.all([
      // User Profile
      prisma.user.findUnique({
        where: {
          id: userId,
        },
        select: {
          name: true,
          image: true,
          profession: true,
          budget: true,
          currency: true,
        },
      }),

      // ============================
      // Lifetime Spend
      // ============================

      prisma.expense.aggregate({
        where: {
          userId,
        },
        _sum: {
          amount: true,
        },
      }),

      // ============================
      // Current Month Spend
      // ============================

      prisma.expense.aggregate({
        where: {
          userId,
          date: {
            gte: startOfMonth,
            lte: endOfMonth,
          },
        },
        _sum: {
          amount: true,
        },
      }),

      // ============================
      // Highest Spend Current Month
      // ============================

      prisma.expense.findFirst({
        where: {
          userId,
          date: {
            gte: startOfMonth,
            lte: endOfMonth,
          },
        },
        orderBy: {
          amount: "desc",
        },
      }),

      // ============================
      // Pie Chart (Filter Based)
      // ============================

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

      // ============================
      // Line Chart (Filter Based)
      // ============================

      prisma.expense.findMany({
        where: {
          userId,
          date: {
            gte: startDate,
            lte: endDate,
          },
        },
        select: {
          amount: true,
          date: true,
        },
        orderBy: {
          date: "asc",
        },
      }),

      // ============================
      // Recent Expenses
      // ============================

      prisma.expense.findMany({
        where: {
          userId,
        },
        take: 5,
        orderBy: {
          date: "desc",
        },
      }),
    ]);

    const budget = profile?.budget ?? 0;

    const lifetimeSpent = lifetimeExpense._sum.amount ?? 0;

    const currentMonthSpent = currentMonthExpense._sum.amount ?? 0;

    // ============================
    // Prepare Line Chart Data
    // ============================

    const trendMap: Record<string, number> = {};

    monthlyExpenses.forEach((expense) => {
      const date = new Date(expense.date).toISOString().split("T")[0];

      trendMap[date] = (trendMap[date] || 0) + expense.amount;
    });

    const expenseTrend = Object.keys(trendMap).map((date) => ({
      date,
      amount: trendMap[date],
    }));

    return Response.json({
      profile,

      stats: {
        // Cards
        lifetimeSpent,

        currentMonthSpent,

        highestExpense,

        budget,

        budgetLeft: budget - currentMonthSpent,

        // Pie Chart
        categoryWise: categoryWise.map((item) => ({
          category: item.category,
          amount: item._sum.amount ?? 0,
        })),
      },

      // Line Chart
      expenseTrend,

      recentExpenses,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        message: "Failed to load dashboard",
      },
      {
        status: 500,
      },
    );
  }
}
