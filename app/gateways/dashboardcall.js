export async function getDashboardInfo({ from, to }) {
  const params = new URLSearchParams();

  params.set("from", from);
  params.set("to", to);

  const response = await fetch(`/api/dashboard?${params.toString()}`);

  if (!response.ok) {
    throw new Error("Failed to fetch dashboard");
  }

  return response.json();
}
