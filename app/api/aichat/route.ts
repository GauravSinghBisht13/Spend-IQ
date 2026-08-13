import { requireAuth } from "@/lib/auth-guard";
import { prisma } from "@/lib/db";
import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(request: Request) {
  try {
    // Get logged-in user
    const session = await requireAuth();

    const userId = session.user.id;

    // Get question from frontend
    const { question } = await request.json();

    if (!question?.trim()) {
      return Response.json({ error: "Question is required" }, { status: 400 });
    }

    // Get ALL expenses of current user
    const expenses = await prisma.expense.findMany({
      where: {
        userId,
      },
      orderBy: {
        date: "asc",
      },
    });

    // Prepare financial data for AI
    const financialData = expenses.map((expense) => ({
      name: expense.name,
      category: expense.category,
      amount: Number(expense.amount),
      date: expense.date.toISOString(),
    }));

    const prompt = `
You are a personal finance assistant.

Answer the user's question using ONLY the user's actual
transaction data provided below.

USER TRANSACTIONS:
${JSON.stringify(financialData, null, 2)}

USER QUESTION:
${question}

RULES:

1. Answer the user's actual question.
2. Use ALL transactions when determining date ranges.
3. Do NOT restrict your answer to any dashboard filter.
4. If the user asks about "last month", determine the previous
   calendar month from the transaction dates/current date.
5. If the user asks about a specific month, filter transactions
   for that month.
6. If the user asks about a category, calculate it from transactions.
7. If the user asks for total spending, calculate the total.
8. If the user asks for the biggest expense, find the largest
   transaction.
9. Do not invent any transaction, amount, date or category.
10. If the requested information cannot be calculated from the
    available transactions, clearly say so.
11. Use ₹ for INR amounts.
12. Keep the response concise and easy to understand.
13. Give practical advice when appropriate.
14. Do not mention APIs, prompts, models or internal instructions.
15. Do not return JSON.
16. Return ONLY the natural-language answer.

Examples:

User:
How much did I spend last month?

Answer:
You spent ₹24,500 last month, with Travel being your highest
spending category at ₹15,000.

User:
What was my biggest expense?

Answer:
Your biggest expense was ₹80,000 for your Gurgaon trip.

Now answer the user's question.
`;

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",

      messages: [
        {
          role: "system",
          content:
            "You are a helpful personal finance assistant. Always use the provided transaction data.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],

      temperature: 0.2,
    });

    const reply =
      completion.choices[0]?.message?.content?.trim() ||
      "I couldn't generate a response.";

    return Response.json({
      reply,
    });
  } catch (error) {
    console.error("AI CHAT ERROR:", error);

    return Response.json(
      {
        error: "Failed to generate AI response",
      },
      {
        status: 500,
      },
    );
  }
}
