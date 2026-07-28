export const getProfile = async () => {
  const response = await fetch("/api/profile");

  if (!response.ok) {
    throw new Error("Failed to fetch profile");
  }

  return response.json();
};

export const updateProfile = async (updateprofile) => {
  const response = await fetch("/api/profile", {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updateprofile),
  });

  if (!response.ok) {
    throw new Error("Failed to update profile");
  }

  return response.json();
};
