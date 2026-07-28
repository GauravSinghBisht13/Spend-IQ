import { requireAuth } from "../../../lib/auth-guard";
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
  try {
    const session = await requireAuth();

    const user = await prisma.user.findUnique({
      where: {
        id: session.user.id,
      },
      select: {
        id: true,
        name: true,
        email: true,
        image: true,
        phone: true,
        profession: true,
        budget: true,
        currency: true,
      },
    });

    return Response.json({
      data: user,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        message: "Failed to fetch profile",
      },
      {
        status: 500,
      },
    );
  }
}

export async function PATCH(request: Request) {
  const session = await requireAuth();
  const userId = session.user.id;
  try {
    const { id, name, email, budget, currency, phone, profession, password } =
      await request.json();

    const expense = await prisma.user.update({
      where: {
        id: userId,
      },
      data: {
        name,
        email,
        budget: Number(budget),
        currency,
        password,
        phone,
        profession,
      },
    });

    return Response.json({
      success: true,
      expense,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      { message: "Failed to update profile" },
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
