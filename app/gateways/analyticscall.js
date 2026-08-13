// gateways/analyticsCall.js

export async function getAnalyticsInfo({ filter, from, to }) {
  const params = new URLSearchParams();

  if (filter) {
    params.set("filter", filter);
  }

  if (from) {
    params.set("from", from);
  }

  if (to) {
    params.set("to", to);
  }

  const response = await fetch(`/api/analytics?${params.toString()}`);

  if (!response.ok) {
    throw new Error("Failed to fetch analytics");
  }

  return response.json();
}
