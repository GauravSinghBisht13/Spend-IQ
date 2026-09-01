import { LoginForm } from "@/components/login-form";
import Link from "next/link";
import { Wallet, Brain, ChartPie, ShieldCheck } from "lucide-react";

export default function Page() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-green-50">
      {/* Navbar */}
      <header className="border-b bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 sm:py-5 lg:px-8">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="rounded-xl bg-green-600 p-2">
              <Wallet className="h-6 w-6 sm:h-7 sm:w-7 text-white" />
            </div>

            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Spend<span className="text-green-600">IQ</span>
            </h1>
          </div>

          <div className="flex gap-2 sm:gap-3">
            <Link
              href="/login"
              className="rounded-lg border px-3 py-2 text-sm font-medium transition hover:bg-gray-100 sm:px-5 sm:text-base"
            >
              Login
            </Link>

            <Link
              href="/signup"
              className="rounded-lg bg-green-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-green-700 sm:px-5 sm:text-base"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto flex max-w-7xl flex-col items-center gap-12 px-4 py-12 sm:px-6 sm:py-16 lg:flex-row lg:items-center lg:justify-between lg:gap-16 lg:px-8 lg:py-20">
        {/* Left */}
        <div className="w-full flex-1">
          <span className="inline-block rounded-full bg-green-100 px-3 py-1.5 text-xs font-medium text-green-700 sm:px-4 sm:py-2 sm:text-sm">
            Smart Personal Finance Tracker
          </span>

          <h1 className="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl lg:mt-6 lg:text-6xl">
            Take Control of Your
            <br />
            <span className="text-green-600">Expenses Smarter.</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-7 text-gray-600 sm:mt-6 sm:text-lg sm:leading-8">
            Spend IQ helps you manage your daily expenses, monitor spending
            habits, track monthly budgets, analyze your finances, and make
            smarter financial decisions—all in one simple dashboard.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:gap-4">
            <Link
              href="/signup"
              className="rounded-lg bg-green-600 px-7 py-3 text-center font-semibold text-white shadow transition hover:bg-green-700"
            >
              Start Tracking
            </Link>

            <Link
              href="/login"
              className="rounded-lg border px-7 py-3 text-center font-semibold transition hover:bg-gray-100"
            >
              Learn More
            </Link>
          </div>

          {/* Features */}
          <div className="mt-12 grid grid-cols-1 gap-7 sm:mt-16 sm:grid-cols-2 sm:gap-8">
            <div className="flex gap-4">
              <Brain className="mt-1 shrink-0 text-green-600" />

              <div>
                <h3 className="font-semibold">AI Insights</h3>
                <p className="text-sm leading-6 text-gray-600">
                  Discover spending patterns and smart saving suggestions.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <ChartPie className="mt-1 shrink-0 text-green-600" />

              <div>
                <h3 className="font-semibold">Expense Analytics</h3>
                <p className="text-sm leading-6 text-gray-600">
                  Visualize monthly and yearly expenses with rich charts.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <Wallet className="mt-1 shrink-0 text-green-600" />

              <div>
                <h3 className="font-semibold">Budget Planning</h3>
                <p className="text-sm leading-6 text-gray-600">
                  Set monthly budgets and keep your spending under control.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <ShieldCheck className="mt-1 shrink-0 text-green-600" />

              <div>
                <h3 className="font-semibold">Secure & Reliable</h3>
                <p className="text-sm leading-6 text-gray-600">
                  Your financial data stays safe and accessible anytime.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Card */}
        <div className="w-full max-w-md lg:max-w-lg lg:flex-1">
          <div className="rounded-3xl border bg-white p-6 shadow-xl sm:p-8 lg:p-10">
            <h2 className="text-center text-xl font-bold sm:text-2xl">
              Welcome to Spend <span className="text-green-600">IQ</span>
            </h2>

            <p className="mt-3 text-center text-sm leading-6 text-gray-600 sm:text-base">
              Login or create your account to start tracking your expenses.
            </p>

            {/* Replace this later with Login/Signup */}
            <div className="mt-6">
              <div className="w-full">
                <LoginForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
