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

export async function GET() {
  const session = await requireAuth();
  try {
    // TODO: Get logged-in user from Better Auth
    // const session = await auth.api.getSession({ headers: request.headers });
    // const userId = session?.user.id;

    const userId = session.user.id;

    const expenses = await prisma.expense.findMany({
      where: {
        userId,
      },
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
