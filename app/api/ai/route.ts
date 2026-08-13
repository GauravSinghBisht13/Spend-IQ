import Groq from "groq-sdk";
import { buildAnalyticsPrompt } from "@/lib/ai/prompt";
const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

// export async function GET() {
//   const prompt = buildAnalyticsPrompt(data);

//   const completion = await groq.chat.completions.create({
//     model: "llama-3.3-70b-versatile",
//     messages: [
//       {
//         role: "user",
//         content: prompt,
//       },
//     ],
//     temperature: 0.4,
//   });

//   const text = completion.choices[0].message.content;
//   return Response.json({
//     message: text,
//   });
// }

// export async function POST(request: Request) {
//   const body = await request.json();
//   const prompt = buildAnalyticsPrompt(body);

//   const response = await ai.models.generateContent({
//     model: "gemini-3.6-flash",
//     contents: prompt,
//   });

//  const text = response.text;

//     if (!text) {
//       throw new Error("Gemini returned an empty response.");
//     }

//     const aiResponse = JSON.parse(text);

//     return Response.json(aiResponse);
//   } catch (error) {
//     console.error(error);

//     return Response.json(
//       { error: "Failed to generate AI insights" },
//       { status: 500 }
//     );
// }

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const prompt = buildAnalyticsPrompt(body);
    console.log("data pasing in ai api ", body);

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.4,
    });

    const text = completion.choices[0].message.content;

    if (!text) {
      throw new Error("Gemini returned an empty response.");
    }

    const cleaned = text
      ?.replace(/```json/gi, "")
      ?.replace(/```/g, "")
      ?.trim();

    console.log(cleaned);

    const aiResponse = JSON.parse(cleaned);

    return Response.json(aiResponse);
  } catch (error) {
    console.error(error);

    return Response.json(
      { error: "Failed to generate AI insights" },
      { status: 500 },
    );
  }
}
