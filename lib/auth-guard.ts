import { auth } from "../lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";

const getCachedSession = cache(async () => {
  return auth.api.getSession({
    headers: await headers(),
  });
});

export async function requireAuth() {
  const session = await getCachedSession();

  if (!session) {
    redirect("/login");
  }

  return session;
}

export async function unrequireAuth() {
  const session = await getCachedSession();

  if (session) {
    redirect("/");
  }

  return session;
}
