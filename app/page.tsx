import { redirect } from "next/navigation";
import { headers } from "next/headers";

import { auth } from "@/lib/auth";

export default async function Home() {
  console.log("🏠 Home page loaded");

  const session = await auth.api.getSession({
    headers: await headers(),
  });

  console.log("🔐 Session response:", session);

  if (session) {
    console.log("✅ User is logged in");
    console.log("👤 User:", session.user);
    console.log("➡️ Redirecting to dashboard");

    redirect("/dashboard");
  }

  console.log("❌ User is NOT logged in");
  console.log("➡️ Redirecting to login");

  redirect("/login");
}
