import Link from "next/link";
import { Wallet } from "lucide-react";
// import { SignupForm } from "@/components/signup-form";
import { SignupForm } from "../../../components/signup-form";

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-green-50 flex items-center justify-center px-4">
      <div className="w-full max-w-2xl">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-green-600 p-2">
              <Wallet className="h-7 w-7 text-white" />
            </div>

            <h1 className="text-3xl font-bold tracking-tight">
              Spend<span className="text-green-600">IQ</span>
            </h1>
          </div>
        </div>

        {/* Signup Card */}
        <SignupForm />
      </div>
    </div>
  );
}
