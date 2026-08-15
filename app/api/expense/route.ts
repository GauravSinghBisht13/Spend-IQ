import { requireAuth } from "@/lib/auth-guard";
import { prisma } from "../../../lib/db";

console.log("prisma console ", prisma.expense);
console.log(Object.keys(prisma));

export async function POST(request: Request) {
  const session = await requireAuth();
  try {
    // TODO: Get logged-in user from Better Auth
    // const session = await auth.api.getSession({ headers: request.headers });
    // const userId = session?.user.id;

    const userId = session.user.id;

    const { name, category, amount, date } = await request.json();

    const expense = await prisma.expense.create({
      data: {
        name,
        category,
        amount: Number(amount),
        date: new Date(date),
        userId,
      },
    });

    return Response.json(expense, { status: 201 });
  } catch (error) {
    console.error(error);

    return Response.json(
      { message: "Failed to create expense" },
      { status: 500 },
    );
  }
}

export async function GET(request: Request) {
  const session = await requireAuth();

  try {
    const userId = session.user.id;

    const { searchParams } = new URL(request.url);

    const search = searchParams.get("search");
    const category = searchParams.get("category");
    const dateFilter = searchParams.get("date");
    const from = searchParams.get("from");
    const to = searchParams.get("to");

    const where: any = {
      userId,
    };

    // Search
    if (search) {
      where.name = {
        contains: search,
        mode: "insensitive",
      };
    }

    // Category
    if (category) {
      where.category = category;
    }

    // Week
    if (dateFilter === "week") {
      const startOfWeek = new Date();

      startOfWeek.setHours(0, 0, 0, 0);

      const day = startOfWeek.getDay();
      const diff = day === 0 ? 6 : day - 1;

      startOfWeek.setDate(startOfWeek.getDate() - diff);

      where.date = {
        gte: startOfWeek,
      };
    }

    // Month
    if (dateFilter === "month") {
      const now = new Date();

      const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

      startOfMonth.setHours(0, 0, 0, 0);

      where.date = {
        gte: startOfMonth,
      };
    }

    // Year
    if (dateFilter === "year") {
      const now = new Date();

      const startOfYear = new Date(now.getFullYear(), 0, 1);

      startOfYear.setHours(0, 0, 0, 0);

      where.date = {
        gte: startOfYear,
      };
    }

    // Custom date
    if (from && to) {
      const startDate = new Date(from);
      const endDate = new Date(to);

      startDate.setHours(0, 0, 0, 0);
      endDate.setHours(23, 59, 59, 999);

      where.date = {
        gte: startDate,
        lte: endDate,
      };
    }

    console.log("dateFilter:", dateFilter);
    console.log("Applied filters:", where);

    const expenses = await prisma.expense.findMany({
      where,
      orderBy: {
        date: "desc",
      },
    });

    return Response.json({
      data: expenses,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      { message: "Failed to fetch expenses" },
      { status: 500 },
    );
  }
}
export async function PATCH(request: Request) {
  const session = await requireAuth();
  try {
    const { id, name, category, amount, date } = await request.json();

    const expense = await prisma.expense.update({
      where: {
        id,
      },
      data: {
        name,
        category,
        amount: Number(amount),
        date: new Date(date),
      },
    });

    return Response.json({
      success: true,
      expense,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      { message: "Failed to update expense" },
      { status: 500 },
    );
  }
}

export async function DELETE(request: Request) {
  const session = await requireAuth();
  try {
    const { id } = await request.json();

    await prisma.expense.delete({
      where: {
        id,
      },
    });

    return Response.json({
      success: true,
      message: "Expense deleted successfully",
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      { message: "Failed to delete expense" },
      { status: 500 },
    );
  }
}
