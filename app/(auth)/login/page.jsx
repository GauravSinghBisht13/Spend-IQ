import { LoginForm } from "@/components/login-form";
import Link from "next/link";
import { Wallet, Brain, ChartPie, ShieldCheck } from "lucide-react";
export default function Page() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-green-50">
      {/* Navbar */}
      <header className="border-b bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-green-600 p-2">
              <Wallet className="h-7 w-7 text-white" />
            </div>

            <h1 className="text-3xl font-bold tracking-tight">
              Spend<span className="text-green-600">IQ</span>
            </h1>
          </div>

          <div className="flex gap-3">
            <Link
              href="/login"
              className="rounded-lg border px-5 py-2 font-medium hover:bg-gray-100 transition"
            >
              Login
            </Link>

            <Link
              href="/signup"
              className="rounded-lg bg-green-600 px-5 py-2 text-white font-medium hover:bg-green-700 transition"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto flex max-w-7xl items-center justify-between px-8 py-20 gap-20">
        {/* Left */}
        <div className="flex-1">
          <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-medium text-green-700">
            Smart Personal Finance Tracker
          </span>

          <h1 className="mt-6 text-6xl font-extrabold leading-tight">
            Take Control of Your
            <br />
            <span className="text-green-600">Expenses Smarter.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg text-gray-600 leading-8">
            Spend IQ helps you manage your daily expenses, monitor spending
            habits, track monthly budgets, analyze your finances, and make
            smarter financial decisions—all in one simple dashboard.
          </p>

          <div className="mt-10 flex gap-4">
            <Link
              href="/signup"
              className="rounded-lg bg-green-600 px-7 py-3 text-white font-semibold shadow hover:bg-green-700 transition"
            >
              Start Tracking
            </Link>

            <Link
              href="/login"
              className="rounded-lg border px-7 py-3 font-semibold hover:bg-gray-100 transition"
            >
              Learn More
            </Link>
          </div>

          {/* Features */}
          <div className="mt-16 grid grid-cols-2 gap-8">
            <div className="flex gap-4">
              <Brain className="text-green-600 mt-1" />

              <div>
                <h3 className="font-semibold">AI Insights</h3>
                <p className="text-sm text-gray-600">
                  Discover spending patterns and smart saving suggestions.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <ChartPie className="text-green-600 mt-1" />

              <div>
                <h3 className="font-semibold">Expense Analytics</h3>
                <p className="text-sm text-gray-600">
                  Visualize monthly and yearly expenses with rich charts.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <Wallet className="text-green-600 mt-1" />

              <div>
                <h3 className="font-semibold">Budget Planning</h3>
                <p className="text-sm text-gray-600">
                  Set monthly budgets and keep your spending under control.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <ShieldCheck className="text-green-600 mt-1" />

              <div>
                <h3 className="font-semibold">Secure & Reliable</h3>
                <p className="text-sm text-gray-600">
                  Your financial data stays safe and accessible anytime.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Card */}
        <div className="w-full max-w-md">
          <div className="rounded-3xl border bg-white p-10 shadow-xl">
            <h2 className="text-2xl font-bold text-center">
              Welcome to Spend <span className="text-green-600">IQ</span>
            </h2>

            <p className="mt-3 text-center text-gray-600">
              Login or create your account to start tracking your expenses.
            </p>

            {/* Replace this later with Login/Signup */}
            <div>
              <div className="w-full max-w-md">
                <LoginForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
