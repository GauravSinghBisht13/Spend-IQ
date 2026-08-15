export const getExpense = async (filters) => {
  console.log("FILTERS RECEIVED BY getExpense:", filters);
  const params = new URLSearchParams();

  if (filters.search) {
    params.set("search", filters.search);
  }

  if (filters.category) {
    params.set("category", filters.category);
  }

  if (filters.dateFilter) {
    params.set("date", filters.dateFilter);
  }

  if (filters.startDate) {
    params.set("from", filters.startDate);
  }

  if (filters.endDate) {
    params.set("to", filters.endDate);
  }

  const response = await fetch(`/api/expense?${params.toString()}`, {
    method: "GET",
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch expenses");
  }

  return response.json();
};

export const createExpense = async (newExpense) => {
  const response = await fetch("/api/expense", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newExpense),
  });
  if (!response.ok) {
    throw new Error("Failed to add expense");
  }

  return response.json();
};

export const deleteExpense = async (id) => {
  const response = await fetch("/api/expense", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ id }),
  });

  if (!response.ok) {
    throw new Error("Failed to delete expense");
  }

  return response.json();
};

export const updateExpense = async (updatedExpense) => {
  const response = await fetch("/api/expense", {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updatedExpense),
  });

  if (!response.ok) {
    throw new Error("Failed to delete expense");
  }

  return response.json();
};
