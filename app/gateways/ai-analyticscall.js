export async function getAIInsights(payload) {
  console.log("data passing in ai api", payload);

  const response = await fetch("/api/ai", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error("Failed to generate AI insights");
  }

  return response.json();
}
